// Repository a README came from; relative URLs resolve against it.
interface Source {
  owner: string;
  name: string;
}
interface Readme extends Source {
  markdown: string;
}

// text of a link; escaped characters such as \] are allowed
const linkText = String.raw`(?:[^\\\]]|\\.)*?`;
// optional link title: "title", 'title' or (title)
const linkTitle = String.raw`(?:\s(?:(?<quote>["'])(?:[^\\]|\\.)*?\k<quote>|\((?:[^\\)]|\\.)*?\)))?`;

// [text](https://github.com/owner/name… "title"), but not ![image](…)
const githubLink = (owner: string) =>
  new RegExp(
    String.raw`(?<!!)\[(?<text>${linkText})(?<target>\]\((?<url>(?:(?:https?:)?//)?github\.com/(?<owner>${owner})/(?<name>[^\s/?#)]+)[^\s)]*?)\s*${linkTitle}\))`,
    "gi",
  );
const ownerPattern = String.raw`[^\s/?#)]+?`;
const anyGithubLink = githubLink(ownerPattern);
// The root README also links to github.com/topics/…, which are not repositories.
const repositoryLink = githubLink(`(?!topics)${ownerPattern}`);

const badges =
  "![GitHub Repo Stars](https://img.shields.io/github/stars/$<owner>/$<name>) ![GitHub last commit](https://img.shields.io/github/last-commit/$<owner>/$<name>)";

// Each pattern captures the text around a URL as `before` and `after`, and the URL as `src`.
const imagePatterns = [
  // <img src="src">, best effort matching
  /(?<before><img\s+.*?src\s*=\s*(?<quote>['"])?)(?<src>[^\s>]+|.*?)(?<after>\k<quote>.*?\/?>)/gi,
  // ![alt](src "title")
  new RegExp(
    String.raw`(?<before>!\[${linkText}\]\(\s*)(?<src>[^\s]*?)(?<after>\s*${linkTitle}\))`,
    "gi",
  ),
  // [key]: href "title"
  new RegExp(String.raw`(?<before>\[${linkText}\]:\s)(?<src>[^\s]*)`, "gi"),
];

const toAbsoluteUrl = (src: string, { owner, name }: Source) => {
  // The placeholder base tells relative URLs apart from absolute ones.
  const url = new URL(src, "protocol://hostname");
  if (url.hostname != "hostname") return src;
  return new URL(url.pathname.replace(/^\/*/, `https://github.com/${owner}/${name}/raw/HEAD/`))
    .href;
};

// Jekyll reads a leading --- as front matter; an empty front matter block
// before it keeps the original one as content.
export const escapeFrontMatter = (markdown: string) => markdown.replace(/^---\n/, "---\n---\n");

// Points relative image URLs at the files in the source repository.
export const absolutizeImages = (markdown: string, source: Source) =>
  imagePatterns.reduce(
    (result, pattern) =>
      result.replace(pattern, (...args) => {
        const { before, src, after = "" } = args.at(-1) as Record<string, string>;
        return src ? `${before}${toAbsoluteUrl(src, source)}${after}` : args[0];
      }),
    markdown,
  );

// Appends star and last-commit badges to the text of every GitHub repository link.
export const addGithubBadges = (markdown: string) =>
  markdown.replace(anyGithubLink, `[$<text> ${badges}$<target>`);

// Repositories linked from the root README: the lists to fetch.
export const extractRepositories = (markdown: string) =>
  Array.from(markdown.matchAll(repositoryLink), (match) => ({
    owner: match.groups!.owner,
    name: match.groups!.name,
  }));

// Root README links get badges and point to the local copy of each list;
// the original link stays as *Origin*.
export const linkToLists = (markdown: string, listsDirName: string) =>
  markdown.replace(
    repositoryLink,
    `[$<text> ${badges}](./${listsDirName}/$<owner>-$<name>.md) [*Origin*]($<url>)`,
  );

export const transformRootReadme = (readme: Readme, listsDirName: string) =>
  linkToLists(absolutizeImages(readme.markdown, readme), listsDirName);

export const transformListReadme = (readme: Readme) =>
  addGithubBadges(absolutizeImages(escapeFrontMatter(readme.markdown), readme));

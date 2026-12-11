// Repository a README came from; relative URLs resolve against it.
interface Source {
  owner: string;
  name: string;
}

// <a href="https://github.com/owner/name…">text</a>, but not a link around an image
const githubLink = (owner: string, rest: string) =>
  new RegExp(
    String.raw`(?<open><a\s(?:[^>]*?\s)?href="(?<url>(?:https?:)?//github\.com/(?<owner>${owner})/(?<name>[^\s/?#"]+)${rest})"[^>]*>)(?<text>(?:(?!</a>|<img)[^])*)</a>`,
    "gi",
  );
// github.com/topics/…, github.com/sponsors/… and the like are not repositories.
const ownerPattern = String.raw`(?!(?:topics|sponsors|orgs|users|apps|marketplace|features|collections|blog)/)[^\s/?#"]+`;
const anyGithubLink = githubLink(ownerPattern, String.raw`[^"]*`);
// A list in the root README: a link to the repository itself, not to a file in it
// (…/commits.atom).
const repositoryLink = githubLink(ownerPattern, String.raw`/?(?:[?#][^"]*)?`);

const badges =
  '<img alt="GitHub Repo Stars" src="https://img.shields.io/github/stars/$<owner>/$<name>"> <img alt="GitHub last commit" src="https://img.shields.io/github/last-commit/$<owner>/$<name>">';

// <img src="src">, best effort matching
const image =
  /(?<before><img\s+.*?src\s*=\s*(?<quote>['"])?)(?<src>[^\s>]+|.*?)(?<after>\k<quote>.*?\/?>)/gi;

const toAbsoluteUrl = (src: string, { owner, name }: Source) => {
  // The placeholder base tells relative URLs apart from absolute ones.
  const url = new URL(src, "protocol://hostname");
  if (url.hostname != "hostname") return src;
  return new URL(url.pathname.replace(/^\/*/, `https://github.com/${owner}/${name}/raw/HEAD/`))
    .href;
};

// Points relative image URLs at the files in the source repository.
export const absolutizeImages = (html: string, source: Source) =>
  html.replace(image, (...args) => {
    const { before, src, after } = args.at(-1) as Record<string, string>;
    return src ? `${before}${toAbsoluteUrl(src, source)}${after}` : args[0];
  });

// <a href="href">
const link = /(?<before><a\s(?:[^>]*?\s)?href=")(?<href>[^"]*)(?<after>")/gi;

// Points relative links where GitHub sends them: files in the source repository, resolved
// against the README's directory (data-path="docs/README.md"), "/" meaning the repository root.
// Hrefs starting with `keep` are left as they are.
export const absolutizeLinks = (html: string, { owner, name }: Source, keep?: string) => {
  const root = `https://github.com/${owner}/${name}/blob/HEAD/`;
  const dir = /\sdata-path="([^"]*)"/.exec(html)?.[1].replace(/[^/]*$/, "") ?? "";
  return html.replace(link, (match, before, href, after) => {
    if (!href || href.startsWith("#") || (keep && href.startsWith(keep))) return match;
    // The placeholder base tells relative URLs apart from absolute ones; an unparsable href
    // ("http:", "/http:") is left as it is.
    if (URL.parse(href, "protocol://hostname")?.hostname != "hostname") return match;
    const url = href.startsWith("/")
      ? URL.parse(href.replace(/^\/+/, ""), root)
      : URL.parse(href, root + dir);
    return url ? `${before}${url.href}${after}` : match;
  });
};

// GitHub prefixes every id and anchor name with user-content- and relies on its own script
// to resolve #fragment links to them; without the prefix they work anywhere.
export const unprefixIds = (html: string) =>
  html.replace(/(?<=\s(?:id="|name="|href="#))user-content-/g, "");

// Workaround: github-markdown-css expects the link icon inside the heading, not after it.
export const anchorsIntoHeadings = (html: string) =>
  html.replace(
    /(<h([1-6])\b[^>]*>)((?:(?!<\/h\2>)[^])*<\/h\2>)(<a\b[^>]*\sclass="anchor"[^>]*>(?:(?!<\/a>)[^])*<\/a>)/g,
    "$1$4$3",
  );

// GitHub renders an uploaded attachment as a signed URL that expires after 5 minutes;
// this is the permanent URL it redirects from.
export const unsignAttachments = (html: string) =>
  html.replace(
    /https:\/\/private-user-images\.githubusercontent\.com\/\d+\/\d+-([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})\.\w+\?jwt=[^"\s]*/g,
    "https://github.com/user-attachments/assets/$1",
  );

// Appends star and last-commit badges to the text of every GitHub repository link.
export const addGithubBadges = (html: string) =>
  html.replace(anyGithubLink, `$<open>$<text> ${badges}</a>`);

// Repositories linked from the root README: the lists to fetch.
export const extractRepositories = (html: string) =>
  Array.from(html.matchAll(repositoryLink), (match) => ({
    owner: match.groups!.owner,
    name: match.groups!.name,
  }));

// Root README links get badges and point to the local copy of each list;
// the original link stays as Origin.
export const linkToLists = (html: string, listsDirName: string) =>
  html.replace(
    repositoryLink,
    `<a href="./${listsDirName}/$<owner>-$<name>.html">$<text> ${badges}</a> <a href="$<url>"><em>Origin</em></a>`,
  );

// Loading every badge of a page at once makes shields.io answer 429.
export const lazyImages = (html: string) =>
  html.replace(/<img\s/gi, '<img loading="lazy" referrerpolicy="no-referrer" ');

// <style> is the usage snippet from github-markdown-css's README.
const page = ({ owner, name }: Source, body: string) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${owner}/${name}</title>
<link rel="stylesheet" href="https://sindresorhus.com/github-markdown-css/github-markdown.css">
<style>
	.markdown-body {
		box-sizing: border-box;
		min-width: 200px;
		max-width: 980px;
		margin: 0 auto;
		padding: 45px;
	}

	@media (max-width: 767px) {
		.markdown-body {
			padding: 15px;
		}
	}

	@media (prefers-color-scheme: dark) {
		body {
			background-color: #0d1117;
		}
	}
</style>
</head>
<body>
${body}
</body>
</html>
`;

const clean = (html: string, source: Source) =>
  anchorsIntoHeadings(unsignAttachments(unprefixIds(absolutizeImages(html, source))));

// absolutizeLinks runs after linkToLists, so a relative link resolving to a repository does not
// become a link to a list that index.ts never builds; it keeps the ./lists/ links linkToLists adds.
export const transformRootReadme = (html: string, source: Source, listsDirName: string) =>
  page(
    source,
    lazyImages(
      absolutizeLinks(linkToLists(clean(html, source), listsDirName), source, `./${listsDirName}/`),
    ),
  );

// absolutizeLinks runs after addGithubBadges, so links to the list's own files get no badges.
export const transformListReadme = (html: string, source: Source) =>
  page(source, lazyImages(absolutizeLinks(addGithubBadges(clean(html, source)), source)));

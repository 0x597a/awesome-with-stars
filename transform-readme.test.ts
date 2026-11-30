import { expect, test } from "vitest";
import {
  absolutizeImages,
  addGithubBadges,
  escapeFrontMatter,
  extractRepositories,
  linkToLists,
  transformListReadme,
  transformRootReadme,
} from "./transform-readme.ts";

const source = { owner: "o", name: "n" };

const raw = "https://github.com/o/n/raw/HEAD";
const badges = (repo: string) =>
  `![GitHub Repo Stars](https://img.shields.io/github/stars/${repo}) ![GitHub last commit](https://img.shields.io/github/last-commit/${repo})`;

test("escapeFrontMatter: puts an empty front matter block before a README starting with ---", () => {
  expect(escapeFrontMatter("---\ntitle: x\n---\nbody")).toBe("---\n---\ntitle: x\n---\nbody");
});

test("escapeFrontMatter: leaves --- alone when it is not the first line", () => {
  expect(escapeFrontMatter("a\n---\nb")).toBe("a\n---\nb");
  expect(escapeFrontMatter("---x")).toBe("---x");
});

test("absolutizeImages: points relative <img src> at the repo raw URL", () => {
  const cases = [
    ['<img src="media/logo.svg" width="100">', `<img src="${raw}/media/logo.svg" width="100">`],
    ["<img src='/a.png'/>", `<img src='${raw}/a.png'/>`],
    ["<img src=a.png>", `<img src=${raw}/a.png>`],
    ['<img width="1" src="./a b.png">', `<img width="1" src="${raw}/a%20b.png">`],
    ['<IMG SRC="../a.png">', `<IMG SRC="${raw}/a.png">`],
    ['<img src="a.png"><img src="b.png">', `<img src="${raw}/a.png"><img src="${raw}/b.png">`],
  ];
  for (const [input, expected] of cases) {
    expect(absolutizeImages(input, source)).toBe(expected);
  }
});

test("absolutizeImages: leaves absolute URLs and src-less tags alone", () => {
  const cases = [
    '<img src="https://x.com/a.png">',
    '<img src="//x.com/a.png">',
    '<img src="data:image/png;base64,AA">',
    '<img alt="x">',
  ];
  for (const input of cases) {
    expect(absolutizeImages(input, source)).toBe(input);
  }
});

test("absolutizeImages: points relative ![alt](src) at the repo raw URL, keeps the title", () => {
  const cases = [
    ["![alt](a.png)", `![alt](${raw}/a.png)`],
    ['![alt](docs/a.png "title")', `![alt](${raw}/docs/a.png "title")`],
    ["![alt](a.png 'title')", `![alt](${raw}/a.png 'title')`],
    ["![alt](a.png (title))", `![alt](${raw}/a.png (title))`],
    ["![a\\]b](a.png)", `![a\\]b](${raw}/a.png)`],
    ["[![badge](b.svg)](a.md)", `[![badge](${raw}/b.svg)](a.md)`],
  ];
  for (const [input, expected] of cases) {
    expect(absolutizeImages(input, source)).toBe(expected);
  }
});

test("absolutizeImages: points relative reference definitions at the repo raw URL", () => {
  expect(absolutizeImages("[logo]: media/logo.png", source)).toBe(`[logo]: ${raw}/media/logo.png`);
  // not only images: any reference definition is rewritten
  expect(absolutizeImages("[doc]: docs/guide.md", source)).toBe(`[doc]: ${raw}/docs/guide.md`);
});

test("absolutizeImages: leaves absolute URLs, empty src and plain links alone", () => {
  const cases = [
    "![alt](https://x.com/a.png)",
    '[logo]: https://x.com/l.png "t"',
    "![]()",
    "[text](a.md)",
  ];
  for (const input of cases) {
    expect(absolutizeImages(input, source)).toBe(input);
  }
});

test("addGithubBadges: appends star and last-commit badges to the text of GitHub repo links", () => {
  const cases = [
    ["[foo](https://github.com/a/b)", `[foo ${badges("a/b")}](https://github.com/a/b)`],
    [
      "[foo](https://github.com/a/b#readme)",
      `[foo ${badges("a/b")}](https://github.com/a/b#readme)`,
    ],
    [
      '[foo](http://github.com/a/b/tree/main/x "title")',
      `[foo ${badges("a/b")}](http://github.com/a/b/tree/main/x "title")`,
    ],
    ["[foo](//github.com/a/b)", `[foo ${badges("a/b")}](//github.com/a/b)`],
    // a title may contain its own quote character
    ['[foo](https://github.com/a/b "x"y")', `[foo ${badges("a/b")}](https://github.com/a/b "x"y")`],
    ["[foo](github.com/a/b)", `[foo ${badges("a/b")}](github.com/a/b)`],
    ["[foo](https://github.com/a/b.js)", `[foo ${badges("a/b.js")}](https://github.com/a/b.js)`],
    [
      "- [a](https://github.com/a/b) - [c](https://github.com/c/d)",
      `- [a ${badges("a/b")}](https://github.com/a/b) - [c ${badges("c/d")}](https://github.com/c/d)`,
    ],
  ];
  for (const [input, expected] of cases) {
    expect(addGithubBadges(input)).toBe(expected);
  }
});

test("addGithubBadges: leaves images, non-repo links and image-text links alone", () => {
  const cases = [
    "![img](https://github.com/a/b)",
    "[foo](https://example.com/a/b)",
    "[foo](https://github.com/a)",
    "[foo](https://gist.github.com/a/b)",
    "[![x](y.svg)](https://github.com/a/b)",
  ];
  for (const input of cases) {
    expect(addGithubBadges(input)).toBe(input);
  }
});

const rootReadme = [
  "- [Node.js](https://github.com/sindresorhus/awesome-nodejs#readme)",
  '  - [Cross-Platform](https://github.com/bcoe/awesome-cross-platform-nodejs "title")',
  "- [Topic](https://github.com/topics/awesome)",
  // quirk: any owner starting with "topics" is skipped, not only /topics/
  "- [Bot](https://github.com/topicsbot/x)",
  "- [Site](https://example.com/a/b)",
  "- ![img](https://github.com/a/b)",
].join("\n");

test("extractRepositories: lists owner and name of every GitHub repo link, skipping topics and images", () => {
  expect(extractRepositories(rootReadme)).toEqual([
    { owner: "sindresorhus", name: "awesome-nodejs" },
    { owner: "bcoe", name: "awesome-cross-platform-nodejs" },
  ]);
});

test("linkToLists: adds badges, links to the local list file and keeps the original as *Origin*", () => {
  expect(linkToLists(rootReadme, "catalog")).toBe(
    [
      `- [Node.js ${badges("sindresorhus/awesome-nodejs")}](./catalog/sindresorhus-awesome-nodejs.md) [*Origin*](https://github.com/sindresorhus/awesome-nodejs#readme)`,
      // the link title is dropped
      `  - [Cross-Platform ${badges("bcoe/awesome-cross-platform-nodejs")}](./catalog/bcoe-awesome-cross-platform-nodejs.md) [*Origin*](https://github.com/bcoe/awesome-cross-platform-nodejs)`,
      "- [Topic](https://github.com/topics/awesome)",
      "- [Bot](https://github.com/topicsbot/x)",
      "- [Site](https://example.com/a/b)",
      "- ![img](https://github.com/a/b)",
    ].join("\n"),
  );
});

test("transformListReadme: escapes front matter, absolutizes images and adds badges", () => {
  expect(
    transformListReadme({
      ...source,
      markdown: "---\n![logo](logo.png) [foo](https://github.com/a/b)",
    }),
  ).toBe(`---\n---\n![logo](${raw}/logo.png) [foo ${badges("a/b")}](https://github.com/a/b)`);
});

test("transformRootReadme: absolutizes images and links to the local lists, no front matter escape", () => {
  expect(
    transformRootReadme(
      { ...source, markdown: "---\n![logo](logo.png) [foo](https://github.com/a/b)" },
      "lists",
    ),
  ).toBe(
    `---\n![logo](${raw}/logo.png) [foo ${badges("a/b")}](./lists/a-b.md) [*Origin*](https://github.com/a/b)`,
  );
});

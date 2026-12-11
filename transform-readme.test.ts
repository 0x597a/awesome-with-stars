import { expect, test } from "vitest";
import {
  absolutizeImages,
  absolutizeLinks,
  addGithubBadges,
  anchorsIntoHeadings,
  extractRepositories,
  lazyImages,
  linkToLists,
  transformListReadme,
  transformRootReadme,
  unprefixIds,
  unsignAttachments,
} from "./transform-readme.ts";

const source = { owner: "o", name: "n" };

const raw = "https://github.com/o/n/raw/HEAD";
const badges = (repo: string) =>
  `<img alt="GitHub Repo Stars" src="https://img.shields.io/github/stars/${repo}"> <img alt="GitHub last commit" src="https://img.shields.io/github/last-commit/${repo}">`;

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

test("absolutizeImages: leaves absolute URLs, src-less tags and text alone", () => {
  const cases = [
    '<img src="https://x.com/a.png">',
    '<img src="//x.com/a.png">',
    '<img src="data:image/png;base64,AA">',
    '<img alt="x">',
    "<pre>![alt](a.png)\n[logo]: media/logo.png</pre>",
  ];
  for (const input of cases) {
    expect(absolutizeImages(input, source)).toBe(input);
  }
});

const blob = "https://github.com/o/n/blob/HEAD";

test("absolutizeLinks: points relative <a href> where GitHub sends them", () => {
  const cases = [
    ['<a href="contributing.md">x</a>', `<a href="${blob}/contributing.md">x</a>`],
    [
      '<a target="_blank" href="./img/a b.png"><img></a>',
      `<a target="_blank" href="${blob}/img/a%20b.png"><img></a>`,
    ],
    ['<A HREF="/assets/a.gif">', `<A HREF="${blob}/assets/a.gif">`],
    ['<a href="../../issues">', '<a href="https://github.com/o/n/issues">'],
    ['<a href="docs/x.md#y">', `<a href="${blob}/docs/x.md#y">`],
    [
      '<div data-path="docs/README.md"><a href="x.md"><a href="/x.md">',
      `<div data-path="docs/README.md"><a href="${blob}/docs/x.md"><a href="${blob}/x.md">`,
    ],
  ];
  for (const [input, expected] of cases) {
    expect(absolutizeLinks(input, source)).toBe(expected);
  }
});

test("absolutizeLinks: leaves absolute URLs, fragments and empty hrefs alone", () => {
  const cases = [
    '<a href="https://x.com/a">',
    '<a href="//x.com/a">',
    '<a href="mailto:a@b.c">',
    '<a href="#a">',
    '<a href="">',
    '<a href="http:">',
    '<a href="/http:">',
    '<a href="./lists/a-b.html">',
    '<link href="a.css">',
  ];
  for (const input of cases) {
    expect(absolutizeLinks(input, source, "./lists/")).toBe(input);
  }
});

test("unprefixIds: strips user-content- from ids, anchor names and fragment links, nothing else", () => {
  expect(
    unprefixIds(
      '<a id="user-content-a" href="#a"></a><a name="user-content-b"></a><a href="#user-content-fn-1">1</a><li id="user-content-fn-1">user-content-x</li><a href="https://x/#user-content-y">y</a>',
    ),
  ).toBe(
    '<a id="a" href="#a"></a><a name="b"></a><a href="#fn-1">1</a><li id="fn-1">user-content-x</li><a href="https://x/#user-content-y">y</a>',
  );
});

test("addGithubBadges: appends star and last-commit badges to the text of GitHub repo links", () => {
  const cases = [
    [
      '<a href="https://github.com/a/b">foo</a>',
      `<a href="https://github.com/a/b">foo ${badges("a/b")}</a>`,
    ],
    [
      '<a href="https://github.com/a/b#readme" rel="nofollow">foo</a>',
      `<a href="https://github.com/a/b#readme" rel="nofollow">foo ${badges("a/b")}</a>`,
    ],
    [
      '<a rel="nofollow" href="http://github.com/a/b.js/tree/main/x"><code>foo</code>\nbar</a>',
      `<a rel="nofollow" href="http://github.com/a/b.js/tree/main/x"><code>foo</code>\nbar ${badges("a/b.js")}</a>`,
    ],
    ['<a href="//github.com/a/b">foo</a>', `<a href="//github.com/a/b">foo ${badges("a/b")}</a>`],
    // only the exact route names are reserved
    [
      '<a href="https://github.com/topicsbot/x">foo</a>',
      `<a href="https://github.com/topicsbot/x">foo ${badges("topicsbot/x")}</a>`,
    ],
    [
      '<li><a href="https://github.com/a/b">a</a> - <a href="https://github.com/c/d">c</a></li>',
      `<li><a href="https://github.com/a/b">a ${badges("a/b")}</a> - <a href="https://github.com/c/d">c ${badges("c/d")}</a></li>`,
    ],
  ];
  for (const [input, expected] of cases) {
    expect(addGithubBadges(input)).toBe(expected);
  }
});

test("addGithubBadges: leaves non-repo links and image links alone", () => {
  const cases = [
    '<a href="https://example.com/a/b">foo</a>',
    '<a href="https://github.com/a">foo</a>',
    '<a href="https://gist.github.com/a/b">foo</a>',
    '<a href="https://github.com/topics/awesome">foo</a>',
    '<a href="https://github.com/sponsors/a">foo</a>',
    '<a data-href="https://github.com/a/b">foo</a>',
    '<a href="#a">foo</a>',
    '<a href="https://github.com/a/b"><img src="y.svg"></a>',
  ];
  for (const input of cases) {
    expect(addGithubBadges(input)).toBe(input);
  }
});

test("addGithubBadges: an image link does not swallow the next link", () => {
  expect(
    addGithubBadges(
      '<a href="https://github.com/a/b"><img src="y.svg"></a><a href="https://github.com/c/d">c</a>',
    ),
  ).toBe(
    `<a href="https://github.com/a/b"><img src="y.svg"></a><a href="https://github.com/c/d">c ${badges("c/d")}</a>`,
  );
});

const rootReadme = [
  '<li><a href="https://github.com/sindresorhus/awesome-nodejs#readme">Node.js</a></li>',
  '<li><a href="https://github.com/bcoe/awesome-cross-platform-nodejs" rel="nofollow">Cross-Platform</a></li>',
  '<li><a href="https://github.com/topics/awesome">Topic</a></li>',
  '<li><a href="https://github.com/sponsors/sindresorhus">Sponsor</a></li>',
  '<li><a href="https://github.com/sindresorhus/awesome/commits.atom">Feed</a></li>',
  '<li><a href="https://example.com/a/b">Site</a></li>',
  '<li><a href="https://github.com/a/b"><img src="y.svg"></a></li>',
].join("\n");

test("extractRepositories: lists owner and name of every link to a GitHub repo, skipping topics, sponsors, files and image links", () => {
  expect(extractRepositories(rootReadme)).toEqual([
    { owner: "sindresorhus", name: "awesome-nodejs" },
    { owner: "bcoe", name: "awesome-cross-platform-nodejs" },
  ]);
});

test("linkToLists: adds badges, links to the local list file and keeps the original as Origin", () => {
  expect(linkToLists(rootReadme, "catalog")).toBe(
    [
      `<li><a href="./catalog/sindresorhus-awesome-nodejs.html">Node.js ${badges("sindresorhus/awesome-nodejs")}</a> <a href="https://github.com/sindresorhus/awesome-nodejs#readme"><em>Origin</em></a></li>`,
      // other attributes of the link are dropped
      `<li><a href="./catalog/bcoe-awesome-cross-platform-nodejs.html">Cross-Platform ${badges("bcoe/awesome-cross-platform-nodejs")}</a> <a href="https://github.com/bcoe/awesome-cross-platform-nodejs"><em>Origin</em></a></li>`,
      '<li><a href="https://github.com/topics/awesome">Topic</a></li>',
      '<li><a href="https://github.com/sponsors/sindresorhus">Sponsor</a></li>',
      '<li><a href="https://github.com/sindresorhus/awesome/commits.atom">Feed</a></li>',
      '<li><a href="https://example.com/a/b">Site</a></li>',
      '<li><a href="https://github.com/a/b"><img src="y.svg"></a></li>',
    ].join("\n"),
  );
});

test("unsignAttachments: replaces an expiring attachment URL with its permanent one", () => {
  const signed =
    "https://private-user-images.githubusercontent.com/70103896/363032420-b5897d15-99a5-42e5-a15a-de13687d70f3.png?jwt=eyJ0.eyJp.c2ln";
  const permanent =
    "https://github.com/user-attachments/assets/b5897d15-99a5-42e5-a15a-de13687d70f3";
  expect(unsignAttachments(`<a href="${signed}"><img src="${signed}" alt="x"></a>`)).toBe(
    `<a href="${permanent}"><img src="${permanent}" alt="x"></a>`,
  );
  const other = '<img src="https://user-images.githubusercontent.com/1/2-3.png">';
  expect(unsignAttachments(other)).toBe(other);
});

test("anchorsIntoHeadings: moves the link icon that follows a heading to its start", () => {
  const anchor = '<a id="a" class="anchor" aria-label="Permalink: A" href="#a"><svg></svg></a>';
  expect(
    anchorsIntoHeadings(
      `<div class="markdown-heading" dir="auto"><h2 class="heading-element" dir="auto">A <code>b</code></h2>${anchor}</div><h3>C</h3><a href="#x">x</a>`,
    ),
  ).toBe(
    `<div class="markdown-heading" dir="auto"><h2 class="heading-element" dir="auto">${anchor}A <code>b</code></h2></div><h3>C</h3><a href="#x">x</a>`,
  );
});

const lazy = 'loading="lazy" referrerpolicy="no-referrer"';

test("lazyImages: makes every image lazy and referrer-less", () => {
  expect(lazyImages('<img src="a.png"><p>img</p><IMG\nsrc="b.png">')).toBe(
    `<img ${lazy} src="a.png"><p>img</p><img ${lazy} src="b.png">`,
  );
});

test("transformRootReadme: a relative link resolving to a repository stays a GitHub link", () => {
  expect(transformRootReadme('<a href="../../">self</a>', source, "lists")).toContain(
    '<a href="https://github.com/o/n/">self</a>',
  );
});

const readme =
  '<h1 id="user-content-x"><img src="logo.png"></h1><a href="https://github.com/a/b">foo</a><a href="c.md">c</a>';
const page = (title: string, body: string) =>
  `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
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
`.replaceAll("<img ", `<img ${lazy} `);

test("transformListReadme: a full page titled owner/name with images absolutized and lazy, ids unprefixed, badges added", () => {
  expect(transformListReadme(readme, source)).toBe(
    page(
      "o/n",
      `<h1 id="x"><img src="${raw}/logo.png"></h1><a href="https://github.com/a/b">foo ${badges("a/b")}</a><a href="${blob}/c.md">c</a>`,
    ),
  );
});

test("transformRootReadme: a full page with images absolutized and lazy, ids unprefixed, links to the local lists", () => {
  expect(transformRootReadme(readme, source, "lists")).toBe(
    page(
      "o/n",
      `<h1 id="x"><img src="${raw}/logo.png"></h1><a href="./lists/a-b.html">foo ${badges("a/b")}</a> <a href="https://github.com/a/b"><em>Origin</em></a><a href="${blob}/c.md">c</a>`,
    ),
  );
});

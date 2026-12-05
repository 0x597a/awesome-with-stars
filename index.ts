import path from "node:path";
import fs from "node:fs/promises";
import { renderReadme } from "./render-readme.ts";
import {
  extractRepositories,
  transformListReadme,
  transformRootReadme,
} from "./transform-readme.ts";

if (process.argv.length < 3) {
  console.error("output directory not specified");
  console.error(`Usage: ${process.argv[0]} ${process.argv[1]} <output_directory>`);
  process.exit(1);
}
const outputDir = process.argv[2];
const listsDirName = "lists";
const sourceDir = path.join(outputDir, "source");
const docsDir = path.join(outputDir, "docs");
const lockPath = path.join(outputDir, "readme-lock.json");
type Lock = Record<string, { etag?: string }>;

const rootRepo = {
  owner: "sindresorhus",
  name: "awesome",
} as const;

(async () => {
  try {
    await fs.mkdir(path.join(sourceDir, listsDirName), { recursive: true });
    await fs.mkdir(path.join(docsDir, listsDirName), { recursive: true });
    // stops GitHub Pages from running Jekyll over the site
    await fs.writeFile(`${docsDir}/.nojekyll`, "");

    const rootReadme = await renderReadme(rootRepo);
    if (!rootReadme) throw new Error("root README not rendered");
    const repositories = extractRepositories(rootReadme.html);

    await fs.writeFile(`${sourceDir}/README.html`, rootReadme.html);
    await fs.writeFile(
      `${docsDir}/index.html`,
      transformRootReadme(rootReadme.html, rootRepo, listsDirName),
    );
    console.log("index.html");

    console.log(`${repositories.length} awesome repositories`);

    const oldLock: Lock = await fs
      .readFile(lockPath, "utf8")
      .then(JSON.parse)
      .catch(() => ({}));
    const lock: Lock = {};
    await Promise.all(
      repositories.map(async (repository) => {
        const key = `${repository.owner}/${repository.name}`;
        const file = `${listsDirName}/${repository.owner}-${repository.name}.html`;
        const source = path.join(sourceDir, file);
        const entry = oldLock[key];
        if (entry) lock[key] = entry;
        try {
          // without its source file a list is rendered again
          const etag = await fs.access(source).then(
            () => entry?.etag,
            () => undefined,
          );
          const rendered = await renderReadme(repository, etag);
          if (rendered) {
            await fs.writeFile(source, rendered.html);
            lock[key] = { etag: rendered.etag };
            console.log(file);
          }
        } catch (err) {
          console.error(`failed to get README of ${key}: ${err}`);
        }
        try {
          const html = await fs.readFile(source, "utf8").catch(() => undefined);
          if (html) {
            await fs.writeFile(path.join(docsDir, file), transformListReadme(html, repository));
          }
        } catch (err) {
          console.error(`failed to build ${file}: ${err}`);
        }
      }),
    );
    const sorted = Object.fromEntries(Object.entries(lock).sort(([a], [b]) => (a < b ? -1 : 1)));
    await fs.writeFile(lockPath, `${JSON.stringify(sorted, null, 2)}\n`);
  } catch (err) {
    console.error(err);
    // the workflow empties docs before a run: do not let it publish a half-built site
    process.exitCode = 1;
  }
})();

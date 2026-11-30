import path from "node:path";
import fs from "node:fs/promises";
import { getReadme } from "./fetch-readme.ts";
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
const listsDir = path.join(outputDir, listsDirName);

const rootRepo = {
  owner: "sindresorhus",
  name: "awesome",
} as const;

(async () => {
  try {
    await fs.mkdir(outputDir, { recursive: true });
    const rootReadme = await getReadme(rootRepo);
    const repositories = extractRepositories(rootReadme.markdown);

    await fs.writeFile(`${outputDir}/README.md`, transformRootReadme(rootReadme, listsDirName));
    console.log("README.md");

    console.log(`${repositories.length} awesome repositories`);

    await fs.mkdir(listsDir, { recursive: true });

    await Promise.all(
      repositories.map(async (repository) => {
        try {
          await fs.writeFile(
            `${listsDir}/${repository.owner}-${repository.name}.md`,
            transformListReadme(await getReadme(repository)),
          );
          console.log(`${repository.owner}-${repository.name}.md`);
        } catch (err) {
          return console.error(
            `failed to get README.md of ${repository.owner}/${repository.name}: ${err}`,
          );
        }
      }),
    );
  } catch (err) {
    console.error(err);
  }
})();

interface Repository {
  owner: string;
  name: string;
}
interface Readme extends Repository {
  filename: string;
  markdown: string;
}

// Tried in order, most common first. Hits over the lists linked from
// sindresorhus/awesome: 549, 110, 3, 1, 1.
const readmeFilenames = ["README.md", "readme.md", "Readme.md", "README.MD", "docs/README.md"];

export const getReadme = async ({ owner, name }: Repository): Promise<Readme> => {
  for (const filename of readmeFilenames) {
    // HEAD is the default branch
    const url = `https://raw.githubusercontent.com/${owner}/${name}/HEAD/${filename}`;
    const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(30_000) });
    if (res.status == 200) return { owner, name, filename, markdown: await res.text() };
    // free the connection
    await res.body?.cancel();
    // only a missing file means "try the next name"
    if (res.status != 404) throw new Error(`${url}: HTTP ${res.status}`);
  }
  throw new Error("README.md not found");
};

interface Repository {
  owner: string;
  name: string;
}

// Resolves to undefined when the README still matches `etag`.
export const renderReadme = async ({ owner, name }: Repository, etag?: string) => {
  const url = `https://api.github.com/repos/${owner}/${name}/readme`;
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch(url, {
    headers: {
      Accept: "application/vnd.github.html",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(etag && { "If-None-Match": etag }),
    },
    signal: AbortSignal.timeout(30_000),
  });
  if (res.status == 200) {
    return { etag: res.headers.get("etag") ?? undefined, html: await res.text() };
  }
  await res.body?.cancel();
  if (res.status == 304) return;
  throw new Error(`${url}: HTTP ${res.status}`);
};

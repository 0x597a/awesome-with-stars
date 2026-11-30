import { afterEach, expect, test, vi } from "vitest";
import { getReadme } from "./fetch-readme.ts";

const base = "https://raw.githubusercontent.com/o/n/HEAD";
const filenames = ["README.md", "readme.md", "Readme.md", "README.MD", "docs/README.md"];

// Replaces global fetch; returns the list of requested URLs.
const redirects: unknown[] = [];
const mockFetch = (respond: (url: string) => Response) => {
  const urls: string[] = [];
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
    redirects.push(init?.redirect);
    urls.push(url);
    return respond(url);
  });
  return urls;
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  expect(new Set(redirects.splice(0))).toEqual(new Set(["manual"]));
});

const notFound = () => new Response("404: Not Found", { status: 404 });

test("getReadme: tries README.md on the default branch first", async () => {
  const urls = mockFetch(() => new Response("# hi"));
  expect(await getReadme({ owner: "o", name: "n" })).toEqual({
    owner: "o",
    name: "n",
    filename: "README.md",
    markdown: "# hi",
  });
  expect(urls).toEqual([`${base}/README.md`]);
});

test("getReadme: tries the next filename after a 404, in order", async () => {
  const urls = mockFetch((url) =>
    url.endsWith("/docs/README.md") ? new Response("# hi") : notFound(),
  );
  const readme = await getReadme({ owner: "o", name: "n" });
  expect(readme.filename).toBe("docs/README.md");
  expect(urls).toEqual(filenames.map((filename) => `${base}/${filename}`));
});

test("getReadme: rejects when no filename exists", async () => {
  const urls = mockFetch(notFound);
  await expect(getReadme({ owner: "o", name: "n" })).rejects.toThrow("README.md not found");
  expect(urls).toEqual(filenames.map((filename) => `${base}/${filename}`));
});

test.each([301, 429, 500])(
  "getReadme: rejects on HTTP %i without trying other filenames",
  async (status) => {
    const urls = mockFetch(() => new Response(null, { status }));
    await expect(getReadme({ owner: "o", name: "n" })).rejects.toThrow(
      `${base}/README.md: HTTP ${status}`,
    );
    expect(urls.length).toBe(1);
  },
);

test("getReadme: rejects on a network error without trying other filenames", async () => {
  const urls = mockFetch(() => {
    throw new Error("network down");
  });
  await expect(getReadme({ owner: "o", name: "n" })).rejects.toThrow("network down");
  expect(urls.length).toBe(1);
});

test("getReadme: gives each request a 30 s timeout and rejects with its abort reason", async () => {
  const signal = AbortSignal.abort(new Error("timed out"));
  const timeout = vi.spyOn(AbortSignal, "timeout").mockReturnValue(signal);
  const signals: unknown[] = [];
  vi.stubGlobal("fetch", async (_url: string, init?: RequestInit) => {
    redirects.push(init?.redirect);
    signals.push(init?.signal);
    throw signal.reason;
  });
  await expect(getReadme({ owner: "o", name: "n" })).rejects.toThrow("timed out");
  expect(timeout).toHaveBeenCalledWith(30_000);
  expect(signals).toEqual([signal]);
});

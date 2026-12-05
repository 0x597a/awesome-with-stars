import { afterEach, expect, test, vi } from "vitest";
import { renderReadme } from "./render-readme.ts";

const url = "https://api.github.com/repos/o/n/readme";
const repository = { owner: "o", name: "n" };

// Replaces global fetch; returns the list of requests.
const mockFetch = (respond: () => Response) => {
  const requests: { url: string; headers: unknown }[] = [];
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
    requests.push({ url, headers: init?.headers });
    return respond();
  });
  return requests;
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

test("renderReadme: asks for rendered HTML and returns it with its ETag", async () => {
  vi.stubEnv("GITHUB_TOKEN", "");
  const requests = mockFetch(() => new Response("<p>hi</p>", { headers: { etag: '"abc"' } }));
  expect(await renderReadme(repository)).toEqual({ etag: '"abc"', html: "<p>hi</p>" });
  expect(requests).toEqual([{ url, headers: { Accept: "application/vnd.github.html" } }]);
});

test("renderReadme: sends the token and the known ETag, resolves to undefined on 304", async () => {
  vi.stubEnv("GITHUB_TOKEN", "t");
  const requests = mockFetch(() => new Response(null, { status: 304 }));
  expect(await renderReadme(repository, '"abc"')).toBeUndefined();
  expect(requests[0].headers).toEqual({
    Accept: "application/vnd.github.html",
    Authorization: "Bearer t",
    "If-None-Match": '"abc"',
  });
});

test.each([403, 404, 429, 500])("renderReadme: rejects on HTTP %i", async (status) => {
  mockFetch(() => new Response(null, { status }));
  await expect(renderReadme(repository)).rejects.toThrow(`${url}: HTTP ${status}`);
});

test("renderReadme: rejects on a network error", async () => {
  mockFetch(() => {
    throw new Error("network down");
  });
  await expect(renderReadme(repository)).rejects.toThrow("network down");
});

test("renderReadme: gives the request a 30 s timeout and rejects with its abort reason", async () => {
  const signal = AbortSignal.abort(new Error("timed out"));
  const timeout = vi.spyOn(AbortSignal, "timeout").mockReturnValue(signal);
  const signals: unknown[] = [];
  vi.stubGlobal("fetch", async (_url: string, init?: RequestInit) => {
    signals.push(init?.signal);
    throw signal.reason;
  });
  await expect(renderReadme(repository)).rejects.toThrow("timed out");
  expect(timeout).toHaveBeenCalledWith(30_000);
  expect(signals).toEqual([signal]);
});

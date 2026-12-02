import { fetchRaw, getGithubRepoNames } from "../../../lib/github.ts";

// Serves files from the `.portfolio/` folder of repos tagged for the
// portfolio, so covers work for private repos too. Nothing outside that
// folder, and no repo without the topic, is reachable.

const TYPES: Record<string, string> = {
  webp: "image/webp",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  avif: "image/avif",
  gif: "image/gif",
  mp4: "video/mp4",
  webm: "video/webm",
};

const notFound = () => new Response("Not found", { status: 404 });

export async function GET(
  request: Request,
  { params }: { params: Promise<{ repo: string; path: string[] }> }
) {
  const { repo, path } = await params;
  const file = path.join("/");
  const type = TYPES[file.split(".").pop()?.toLowerCase() ?? ""];
  // Segments arrive URL-decoded, so check them again after joining.
  const escapes = file
    .split(/[\\/]/)
    .some((s) => s === "" || s === "." || s === "..");
  if (!type || escapes) return notFound();
  if (!(await getGithubRepoNames()).includes(repo)) return notFound();

  const range = request.headers.get("range");
  const upstream = await fetchRaw(repo, file, {
    cache: "no-store",
    headers: range ? { range } : {},
  });
  if (!upstream.ok) return notFound();

  const headers = new Headers({
    "content-type": type,
    "accept-ranges": "bytes",
    "x-content-type-options": "nosniff",
    // Cover URLs carry ?v=<last push>, so a given URL never changes content.
    "cache-control": new URL(request.url).searchParams.has("v")
      ? "public, max-age=31536000, s-maxage=31536000, immutable"
      : "public, max-age=300, s-maxage=300",
  });
  for (const h of ["content-length", "content-range"]) {
    const value = upstream.headers.get(h);
    if (value) headers.set(h, value);
  }
  return new Response(upstream.body, { status: upstream.status, headers });
}

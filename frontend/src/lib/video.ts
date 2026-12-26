/**
 * Normalises a YouTube / Vimeo / direct file link into something the browser
 * can actually play. Unknown URLs fall back to an iframe embed.
 */
export type VideoSource = { kind: "iframe" | "file"; src: string };

const FILE_EXTENSIONS = [".mp4", ".webm", ".ogg", ".mov"];

function isVideoFile(path: string): boolean {
  const clean = path.split(/[?#]/)[0].toLowerCase();
  return FILE_EXTENSIONS.some((ext) => clean.endsWith(ext));
}

export function videoSource(url: string): VideoSource | null {
  const value = url.trim();
  if (!value) return null;

  // Local files in public/ (e.g. "/videos/intro.mp4") play natively, no embed needed.
  if (!/^[a-z][a-z0-9+.-]*:/i.test(value)) {
    return isVideoFile(value) ? { kind: "file", src: value } : null;
  }

  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    return null;
  }

  const host = parsed.hostname.startsWith("www.") ? parsed.hostname.slice(4) : parsed.hostname;
  const path = parsed.pathname;

  if (host === "youtu.be") {
    const id = path.slice(1);
    if (id) return { kind: "iframe", src: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0" };
  }

  if (host === "youtube.com" || host === "m.youtube.com") {
    let id = parsed.searchParams.get("v") ?? "";
    if (!id && path.startsWith("/shorts/")) id = path.slice(8);
    if (!id && path.startsWith("/embed/")) id = path.slice(7);
    if (!id && path.startsWith("/live/")) id = path.slice(6);
    if (id) return { kind: "iframe", src: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0" };
  }

  if (host === "vimeo.com") {
    const id = path.split("/").filter(Boolean)[0];
    if (id) return { kind: "iframe", src: "https://player.vimeo.com/video/" + id + "?autoplay=1" };
  }

  if (host === "player.vimeo.com") {
    const id = path.split("/").filter(Boolean)[1];
    if (id) return { kind: "iframe", src: "https://player.vimeo.com/video/" + id + "?autoplay=1" };
  }

  if (isVideoFile(value)) {
    return { kind: "file", src: value };
  }

  return { kind: "iframe", src: value };
}

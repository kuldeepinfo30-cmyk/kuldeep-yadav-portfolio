import { describe, expect, it } from "vitest";
import { videoSource } from "./video";

describe("videoSource", () => {
  it("returns null for an empty value", () => {
    expect(videoSource("   ")).toBeNull();
  });

  it("normalises a youtu.be short link", () => {
    expect(videoSource("https://youtu.be/abc123")).toEqual({
      kind: "iframe",
      src: "https://www.youtube-nocookie.com/embed/abc123?autoplay=1&rel=0",
    });
  });

  it("reads the id from a watch URL", () => {
    expect(videoSource("https://www.youtube.com/watch?v=xyz789")?.src).toContain("/embed/xyz789");
  });

  it("plays a direct .mp4 natively", () => {
    expect(videoSource("https://cdn.example.com/demo.mp4")).toEqual({
      kind: "file",
      src: "https://cdn.example.com/demo.mp4",
    });
  });

  it("plays a local file from public/ natively", () => {
    expect(videoSource("/videos/intro.mp4")).toEqual({
      kind: "file",
      src: "/videos/intro.mp4",
    });
  });

  it("keeps an unknown provider as an embed", () => {
    expect(videoSource("https://example.com/embed/1")).toEqual({
      kind: "iframe",
      src: "https://example.com/embed/1",
    });
  });
});

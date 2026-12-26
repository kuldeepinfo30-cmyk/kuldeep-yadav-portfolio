import { useState } from "react";
import { Play } from "lucide-react";
import { videos, type VideoItem } from "../data/content";
import { videoSource } from "../lib/video";

const placeholderCount = 3;

function VideoCard({ video, index }: { video: VideoItem; index: number }) {
  const [playing, setPlaying] = useState(false);
  const source = videoSource(video.url);

  return (
    <article className="border border-ink/20 bg-chalk/40">
      <div className="relative aspect-video overflow-hidden border-b border-ink/15 bg-coal">
        {playing && source ? (
          source.kind === "iframe" ? (
            <iframe
              src={source.src}
              title={video.title}
              className="h-full w-full"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <video
              src={source.src}
              poster={video.thumbnail || undefined}
              controls
              autoPlay
              playsInline
              className="h-full w-full bg-ink object-contain"
            />
          )
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            disabled={!source}
            aria-label={"Play video: " + video.title}
            className="group absolute inset-0 flex items-center justify-center"
          >
            {video.thumbnail && (
              <img
                src={video.thumbnail}
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-70 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-85"
              />
            )}
            <span className="relative grid h-12 w-12 place-items-center rounded-full border border-chalk/35 bg-ink/60 text-chalk backdrop-blur-sm transition-colors group-hover:border-chalk group-hover:bg-accent group-hover:text-white">
              <Play className="ml-0.5 h-4 w-4" fill="currentColor" strokeWidth={1.6} />
            </span>
          </button>
        )}
        <span className="pointer-events-none absolute left-3 top-3 bg-chalk/85 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-ink/55 backdrop-blur-sm">
          Video 0{index + 1}
        </span>
        {video.duration && (
          <span className="pointer-events-none absolute bottom-3 right-3 bg-ink/75 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-chalk/70 backdrop-blur-sm">
            {video.duration}
          </span>
        )}
      </div>
      <div className="p-4">
        <h4 className="text-[12.5px] font-semibold tracking-[-0.01em] text-ink">{video.title}</h4>
        <p className="mt-1.5 text-[11px] leading-relaxed text-muted">{video.description}</p>
      </div>
    </article>
  );
}

export default function AboutVideos() {
  return (
    <div className="mt-9 sm:mt-10">
      <div className="flex items-baseline justify-between gap-4 border-b border-ink/30 pb-3">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink">Videos</h3>
        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/30">
          {videos.length > 0
            ? String(videos.length).padStart(2, "0") + " short videos"
            : "Short videos · coming soon"}
        </span>
      </div>
      <p className="max-w-[72ch] border-b border-ink/20 py-3 text-[11.5px] leading-relaxed text-muted">
        Short videos where I walk through my work, my stack and the basics of working with me — in a
        minute or less.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {videos.length > 0
          ? videos.map((v, i) => <VideoCard key={v.url + i} video={v} index={i} />)
          : Array.from({ length: placeholderCount }, (_, i) => (
              <article key={i} className="border border-ink/20 bg-chalk/30">
                <div className="relative flex aspect-video items-center justify-center border-b border-ink/15 bg-coal">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-chalk/25 text-chalk/55">
                    <Play className="ml-0.5 h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <span className="absolute left-3 top-3 bg-chalk/85 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-ink/55">
                    Video 0{i + 1}
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="text-[12.5px] font-semibold tracking-[-0.01em] text-ink">Coming soon</h4>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
                    A short video from Kuldeep will appear here.
                  </p>
                </div>
              </article>
            ))}
      </div>
    </div>
  );
}

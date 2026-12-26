import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Github, Linkedin, Play, X } from "lucide-react";
import { projects, type Project } from "../data/content";
import { Reveal } from "../lib/hooks";
import { videoSource } from "../lib/video";
import ProjectArt from "./ProjectArt";

type LinkKind = "live" | "video" | "repo" | "linkedin";

const linkMeta: Record<
  LinkKind,
  { short: string; label: string; request: string; help: string; Icon: typeof ExternalLink }
> = {
  live: {
    short: "Live",
    label: "Live demo",
    request: "Request live",
    help: "The live URL is added here once the build is deployed for public viewing.",
    Icon: ExternalLink,
  },
  video: {
    short: "Demo",
    label: "Video walkthrough",
    request: "Request demo",
    help: "No public video yet. Ask for a short screen-share walkthrough.",
    Icon: Play,
  },
  repo: {
    short: "Code",
    label: "GitHub repo",
    request: "Request code",
    help: "The repository is private. Request read-only access or a walkthrough.",
    Icon: Github,
  },
  linkedin: {
    short: "Post",
    label: "LinkedIn write-up",
    request: "Request write-up",
    help: "A short build write-up is published on LinkedIn for each shipped project.",
    Icon: Linkedin,
  },
};

/** A short, honest label for a link slot that may still be empty. */
function linkStatus(value: string): string {
  if (!value) return "Not published yet";
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return value;
  }
}

function LinkAction({ project, kind }: { project: Project; kind: LinkKind }) {
  const value = project[kind];
  const meta = linkMeta[kind];
  const missing = !value;
  const Icon = meta.Icon;

  return (
    <a
      href={missing ? "#contact" : value}
      {...(missing ? {} : { target: "_blank", rel: "noreferrer noopener" })}
      title={missing ? meta.help : meta.label}
      data-missing={missing ? "true" : undefined}
      className="link-chip group/link justify-center"
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.7} />
      <span className="truncate">{missing ? meta.request : meta.short}</span>
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-50 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
    </a>
  );
}

const linkOrder: LinkKind[] = ["live", "video", "repo", "linkedin"];

function ProjectActions({ project, stacked = false }: { project: Project; stacked?: boolean }) {
  if (stacked) {
    return (
      <div>
        {linkOrder.map((kind) => {
          const value = project[kind];
          const meta = linkMeta[kind];
          const Icon = meta.Icon;
          return (
            <a
              key={kind}
              href={value || "#contact"}
              {...(value ? { target: "_blank", rel: "noreferrer noopener" } : {})}
              className="group/link -mx-1 flex min-h-[60px] items-center justify-between gap-3 border-b border-ink/20 px-1 py-4 transition-colors last:border-b-0 hover:bg-chalk/60"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <Icon className="h-[18px] w-[18px] shrink-0 text-ink/40" strokeWidth={1.7} />
                <span className="min-w-0">
                  <span className="block text-[14px] font-medium text-ink/75 transition-colors group-hover/link:text-ink">
                    {value ? meta.label : meta.request}
                  </span>
                  <span className="mt-1 block truncate font-mono text-[9.5px] uppercase tracking-[0.09em] text-ink/35">
                    {linkStatus(value)}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink/25 transition-all group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-accent" />
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      {linkOrder.map((kind) => (
        <LinkAction key={kind} project={project} kind={kind} />
      ))}
    </div>
  );
}

function ProjectCard({
  project: p,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <Reveal delay={index * 45}>
      <article className="group flex h-full flex-col border-b border-r border-ink/20 bg-chalk/45">
        <button
          type="button"
          onClick={onOpen}
          className="relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
          aria-label={"Open " + p.title + " case study"}
        >
          <span className="absolute left-4 top-4 z-10 bg-ink px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.12em] text-chalk">
            {String(index + 1).padStart(2, "0")} / 04
          </span>
          {p.live && (
            <span className="absolute right-4 top-4 z-10 flex items-center gap-1.5 bg-chalk/90 px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.1em] text-ink/65 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Live
            </span>
          )}
          <div className="p-2 pb-0 transition-transform duration-700 group-hover:scale-[1.012]">
            {p.cover ? (
              <img
                src={p.cover}
                alt={p.title + " interface"}
                loading="lazy"
                className="aspect-[16/10] w-full border border-ink/15 object-cover"
              />
            ) : (
              <ProjectArt kind={p.kind} tint={p.tint} title={p.title} />
            )}
          </div>
          <span className="absolute inset-x-2 bottom-0 flex translate-y-full items-center justify-between bg-ink px-4 py-3 text-chalk opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="font-mono text-[8px] uppercase tracking-[0.12em]">Open case study</span>
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </button>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[7.5px] uppercase tracking-[0.12em] text-ink/40">
            <span>{p.category}</span>
            <span className="h-2.5 w-px bg-ink/20" />
            <span>{p.year}</span>
            <span className="ml-auto hidden text-ink/25 sm:block">{p.role}</span>
          </div>

          <h3 className="mt-2 text-[clamp(1.55rem,2.6vw,2rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
            <button type="button" onClick={onOpen} className="text-left transition-colors hover:text-accent">
              {p.title}
            </button>
          </h3>

          <p className="mt-3 max-w-[48ch] text-[11.5px] leading-[1.8] text-muted">{p.blurb}</p>

          <div className="mt-auto border-t border-ink/20 pt-4 sm:mt-6">
            <div className="mb-2.5 flex items-center justify-between gap-3">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink/45">
                Links
              </span>
              <button
                type="button"
                onClick={onOpen}
                className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.09em] text-ink/60 transition-colors hover:text-accent"
              >
                Case study <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <ProjectActions project={p} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Work() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="work" className="section border-t border-ink/20 pt-0">
      <div className="shell">
        <Reveal>
          <div className="section-head pb-8 pt-10 sm:pb-10 sm:pt-12">
            <h2 className="boxed-title">Projects</h2>
            <p className="mx-auto max-w-[780px] text-[13.5px] leading-[1.85] text-muted sm:text-[15px]">
              Four full-stack applications, documented from the first schema to a deployed release —
              the same way I scope freelance product, commerce, dashboard and repair work. Open a case
              study for the decisions, the stack and the honest build notes.
            </p>
            <a href="#contact" className="explore">
              Explore
            </a>
          </div>
        </Reveal>

        <Reveal>
          <div data-nav-dark className="dark-band flex flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-4 font-mono text-[8px] uppercase tracking-[0.14em] text-chalk/70">
              <span className="text-chalk">All projects</span>
              <span className="h-3 w-px bg-white/20" />
              <span className="text-chalk/35">Full-stack</span>
              <span className="h-3 w-px bg-white/20" />
              <span className="text-chalk/35">2024—26</span>
            </div>
            <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-chalk/35">
              04 projects / demo · code · write-ups
            </span>
          </div>
        </Reveal>

        <div className="grid border-l border-ink/20 sm:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} onOpen={() => setActive(p)} />
          ))}
        </div>

        <Reveal>
          <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-[58ch] text-[12px] leading-relaxed text-muted">
              Want a live walkthrough? I will screen-share the code, the database and the decisions —
              including the parts I would rebuild.
            </p>
            <a href="#contact" className="btn-outline shrink-0 rounded-full">
              Ask for a walkthrough <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>

      {active && <ProjectDialog project={active} onClose={() => setActive(null)} />}
    </section>
  );
}

function ProjectDialog({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const video = videoSource(p.video);

  useEffect(() => {
    const prev = document.body.style.overflow;
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const focusables = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, textarea, select, video, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );

    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[75] flex items-start justify-center overflow-y-auto bg-ink/55 p-3 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="relative my-auto w-full max-w-5xl border border-ink/30 bg-paper shadow-[0_30px_100px_-30px_rgba(0,0,0,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="sticky top-3 z-20 -mb-10 ml-auto mr-3 grid h-10 w-10 place-items-center border border-ink/20 bg-paper/95 text-ink/65 backdrop-blur-sm transition-colors hover:border-ink hover:bg-ink hover:text-chalk"
          aria-label="Close project details"
        >
          <X className="h-4 w-4" />
        </button>

        {video ? (
          <div className="aspect-video w-full border-b border-ink/20 bg-ink">
            {video.kind === "iframe" ? (
              <iframe
                src={video.src}
                title={p.title + " demo video"}
                className="h-full w-full"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <video
                src={video.src}
                controls
                autoPlay
                playsInline
                poster={p.cover || undefined}
                className="h-full w-full bg-ink object-contain"
              />
            )}
          </div>
        ) : p.cover ? (
          <img src={p.cover} alt={p.title + " interface"} className="aspect-video w-full border-b border-ink/20 object-cover" />
        ) : (
          <div className="border-b border-ink/20 bg-[#cfcdc6] p-3 sm:p-4">
            <ProjectArt kind={p.kind} tint={p.tint} title={p.title} />
          </div>
        )}

        <div className="grid lg:grid-cols-12">
          <div className="px-5 pb-8 pt-7 sm:px-8 lg:col-span-7 lg:pb-10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[7.5px] uppercase tracking-[0.12em] text-ink/40">
              <span>{p.category}</span>
              <span className="h-2.5 w-px bg-ink/20" />
              <span>{p.year}</span>
              <span className="h-2.5 w-px bg-ink/20" />
              <span>{p.role}</span>
            </div>

            <h3 id="project-title" className="mt-3 font-display text-4xl leading-none tracking-[-0.05em] text-ink sm:text-5xl">
              {p.title}
            </h3>
            <p className="mt-4 text-[12.5px] leading-[1.8] text-ink/65">{p.description}</p>

            <Block label="What it does">
              <ul>
                {p.features.map((f, i) => (
                  <li key={f} className="flex gap-3 border-b border-ink/15 py-2.5 text-[12px] leading-[1.65] text-ink/65 last:border-b-0">
                    <span className="mt-[3px] font-mono text-[8px] text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </Block>

            {p.learned.length > 0 && (
              <Block label="Build notes">
                <ul className="space-y-2">
                  {p.learned.map((l) => (
                    <li key={l} className="border-l border-accent/60 pl-3 text-[11.5px] leading-relaxed text-muted">
                      {l}
                    </li>
                  ))}
                </ul>
              </Block>
            )}
          </div>

          <aside className="border-t border-ink/20 bg-chalk/60 px-5 pb-8 pt-6 sm:px-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pb-10 lg:pt-7">
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/40">Open this project</p>
            <div className="mt-1 border-t border-ink/20">
              <ProjectActions project={p} stacked />
            </div>

            <div className="mt-6">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/40">Stack</p>
              <p className="mt-2 text-[11.5px] leading-relaxed text-ink/65">{p.stack.join(" / ")}</p>
            </div>

            {!video && (
              <p className="mt-6 border-l border-accent/60 pl-3 text-[11px] leading-relaxed text-muted">
                A recorded walkthrough is available on request. I will show the working build, the data
                model and the parts that were difficult.
              </p>
            )}

            <a href="#contact" onClick={onClose} className="btn-solid mt-7 w-full">
              Discuss a build like this <ArrowUpRight className="h-4 w-4" />
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-6 border-t border-ink/20 pt-4">
      <h4 className="mb-2 font-mono text-[8px] uppercase tracking-[0.14em] text-ink/40">{label}</h4>
      {children}
    </div>
  );
}

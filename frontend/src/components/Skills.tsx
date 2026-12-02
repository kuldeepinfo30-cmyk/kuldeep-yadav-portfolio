import { lazy, Suspense, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { heroSkills, learning, type HeroSkill } from "../data/content";
import { Reveal, useOnScreen, useReducedMotion } from "../lib/hooks";
import SceneBoundary from "./SceneBoundary";
import SkillDossier from "./SkillDossier";

const Scene = lazy(() => import("../three/HeroScene"));

const marks: Record<string, string> = {
  React: "Re",
  TypeScript: "TS",
  "Node.js": "No",
  PostgreSQL: "Pg",
  "Three.js": "3D",
  "Next.js": "Nx",
  Tailwind: "Tw",
  Docker: "Dk",
};

const freelanceStack = ["MongoDB", "Express", "Stripe", "REST APIs", "Prisma"];

const otherSkills = [
  "Git & GitHub",
  "JWT auth",
  "Zod",
  "Vercel",
  "Netlify",
  "Docker basics",
  "Figma",
  "Postman",
  "Vitest",
  "CI / CD",
  "SEO",
  "Accessibility",
  "Cloudflare",
  "Nginx",
];

export default function Skills() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<HeroSkill | null>(null);
  const [sceneFocus, setSceneFocus] = useState(false);
  // Mount the three.js bundle only when the figure is close, then pause its
  // render loop as soon as it leaves the viewport.
  const { ref: sceneRef, visible: sceneVisible, seen: sceneSeen } = useOnScreen<HTMLDivElement>("320px");

  const select = (skill: HeroSkill) => {
    setActive((current) => (current?.name === skill.name ? null : skill));
  };

  return (
    <section id="skills" className="section border-t border-ink/20">
      <div className="shell">
        <Reveal>
          <div className="section-head">
            <h2 className="boxed-title">Skills</h2>
            <p className="mx-auto max-w-[780px] text-[13.5px] leading-[1.85] text-muted sm:text-[15px]">
              The tools I use to take a product from a written scope to a deployed release — plus the
              practical stack that shows up in most freelance briefs. No percentage bars; select a node
              to see where each core tool shipped.
            </p>
            <a href="#work" className="explore">
              Explore
            </a>
          </div>
        </Reveal>

        <div className="mt-9 sm:mt-10">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4 border-b border-ink/30 pb-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink">Using now</h3>
              <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/30">
                {String(heroSkills.length).padStart(2, "0")} core tools
              </span>
            </div>
            <div className="grid grid-cols-2 border-l border-ink/20 sm:grid-cols-4">
              {heroSkills.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => select(s)}
                  aria-pressed={active?.name === s.name}
                  className={
                    "group flex min-h-[132px] flex-col items-start justify-between border-b border-r border-ink/20 p-4 text-left transition-colors sm:min-h-[156px] sm:p-5 " +
                    (active?.name === s.name ? "bg-ink text-chalk" : "hover:bg-chalk/60")
                  }
                >
                  <span className="flex w-full items-start justify-between gap-2">
                    <span
                      className={
                        "font-display text-[30px] font-medium leading-none tracking-[-0.05em] sm:text-[38px] " +
                        (active?.name === s.name ? "text-chalk" : "text-ink")
                      }
                    >
                      {marks[s.name] ?? s.name.slice(0, 2)}
                    </span>
                    <span
                      className={
                        "font-mono text-[7px] uppercase tracking-[0.1em] " +
                        (active?.name === s.name ? "text-chalk/35" : "text-ink/30")
                      }
                    >
                      0{i + 1}
                    </span>
                  </span>
                  <span>
                    <span
                      className={
                        "block text-[12px] font-semibold tracking-[-0.01em] " +
                        (active?.name === s.name ? "text-chalk" : "text-ink")
                      }
                    >
                      {s.name}
                    </span>
                    <span
                      className={
                        "mt-1 block font-mono text-[7px] uppercase tracking-[0.1em] " +
                        (active?.name === s.name ? "text-chalk/40" : "text-ink/35")
                      }
                    >
                      {s.group}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-6 flex flex-col gap-3 border-t border-ink/20 pt-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/40">
                Also in the freelance stack
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">
                The five tools that appear most often in scoped client work.
              </p>
            </div>
            <div className="flex max-w-[520px] flex-wrap gap-2 sm:justify-end">
              {freelanceStack.map((s) => (
                <span
                  key={s}
                  className="border border-ink/20 bg-chalk/50 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.08em] text-ink/60"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <Reveal>
              <div className="border-t border-ink/30 pt-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink">Learning now</h3>
                  <span className="font-mono text-[8px] text-ink/30">
                    {String(learning.length).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-3">
                  {learning.map((l, i) => (
                    <li
                      key={l}
                      className="flex items-baseline gap-3 border-b border-ink/15 py-3 text-[12px] text-ink/70"
                    >
                      <span className="font-mono text-[8px] text-ink/30">0{i + 1}</span>
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={50}>
              <div className="border-t border-ink/30 pt-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink">Other skills</h3>
                  <span className="font-mono text-[8px] text-ink/30">
                    {String(otherSkills.length).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-3 grid grid-cols-2">
                  {otherSkills.map((s) => (
                    <li
                      key={s}
                      className="border-b border-ink/15 py-3 font-mono text-[8.5px] uppercase tracking-[0.08em] text-ink/55"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={60}>
          <div className="mt-9">
            <div className="mb-3 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/40">
                  Fig. 01 / Interactive stack map
                </p>
                <p className="mt-1 text-[11px] text-muted">
                  Select a node to see the project it shipped in.
                </p>
              </div>
              <span className="hidden font-mono text-[8px] uppercase tracking-[0.12em] text-ink/25 sm:block">
                Drag to orbit
              </span>
            </div>

            <div className="grid overflow-hidden border border-ink/30 bg-chalk lg:grid-cols-12">
              <div
                ref={sceneRef}
                className="relative min-h-[400px] border-b border-ink/20 bg-[#cfcdc6] sm:min-h-[500px] lg:col-span-8 lg:min-h-[560px] lg:border-b-0 lg:border-r"
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setSceneFocus(true);
                }}
                onPointerLeave={() => setSceneFocus(false)}
              >
                <div className="absolute inset-0">
                  {sceneSeen ? (
                    <SceneBoundary
                      fallback={
                        <div className="grid h-full place-items-center px-6 text-center">
                          <p className="max-w-[34ch] font-mono text-[8px] uppercase leading-[1.8] tracking-[0.14em] text-ink/40">
                            WebGL is unavailable here. Every tool is listed above and beside this panel.
                          </p>
                        </div>
                      }
                    >
                      <Suspense
                        fallback={
                          <div className="grid h-full place-items-center">
                            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/35">
                              Preparing diagram
                            </span>
                          </div>
                        }
                      >
                        <Scene
                          reduced={reduced}
                          paused={!sceneVisible}
                          skills={heroSkills}
                          activeSkill={active?.name ?? null}
                          onSelect={select}
                          focused={sceneFocus}
                        />
                      </Suspense>
                    </SceneBoundary>
                  ) : (
                    <div className="grid h-full place-items-center">
                      <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/35">
                        Preparing diagram
                      </span>
                    </div>
                  )}
                </div>
                <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4">
                  <span className="bg-chalk/80 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-ink/45 backdrop-blur-sm">
                    Eight tools / twelve links
                  </span>
                  <span className="hidden font-mono text-[7px] uppercase tracking-[0.12em] text-ink/25 sm:block">
                    Graphite / 01
                  </span>
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
                  <span className="bg-chalk/80 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-ink/45 backdrop-blur-sm">
                    {active ? "Selected / " + active.name : "Select a node"}
                  </span>
                </div>
              </div>

              <aside className="flex min-w-0 flex-col justify-center p-5 sm:p-7 lg:col-span-4">
                <SkillDossier skill={active} onClose={() => setActive(null)} />
                {!active && (
                  <a href="#work" className="link-line mt-6 text-[10px] font-semibold text-ink">
                    See all projects <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </aside>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

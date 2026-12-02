import { ArrowUpRight, Check } from "lucide-react";
import { experience } from "../data/content";
import { Reveal } from "../lib/hooks";

export default function Experience() {
  return (
    <section id="experience" className="relative border-t border-white/[0.05] py-24 sm:py-28">
      <div className="shell">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="eyebrow mb-4">02 — Experience</p>
              <h2 className="h2 max-w-[24ch]">
                A short record, <span className="text-white/35">built on real projects.</span>
              </h2>
            </div>
            <p className="max-w-[34ch] text-[13.5px] leading-relaxed text-white/45">
              I&apos;m early in my career and clear about it. Everything here is work I actually built, tested and shipped.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-14">
          <div className="relative">
            <div
              className="absolute bottom-2 left-[6px] top-2 w-px bg-gradient-to-b from-mint/40 via-white/10 to-transparent"
              aria-hidden
            />
            {experience.map((item, i) => (
              <Reveal key={item.role} delay={i * 80}>
                <article className={`relative pl-8 ${i === experience.length - 1 ? "" : "pb-11"}`}>
                  <span className="absolute left-0 top-1 grid h-3.5 w-3.5 place-items-center rounded-full border border-mint/30 bg-ink">
                    <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_8px_rgba(127,233,195,0.7)]" />
                  </span>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-mint/70">
                      {item.period}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-white/20" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
                      {item.place}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-white">{item.role}</h3>
                  <p className="mt-2 max-w-[52ch] text-[13px] leading-relaxed text-white/50">{item.summary}</p>

                  <ul className="mt-3.5 space-y-2">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-[12.5px] leading-relaxed text-white/40">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-mint/50" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/40"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <aside className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 lg:sticky lg:top-28">
              <p className="eyebrow">The honest version</p>
              <p className="mt-4 font-display text-[17px] leading-[1.45] text-white/85">
                Early in my career, serious about the work.
              </p>
              <p className="mt-3 text-[12.5px] leading-relaxed text-white/40">
                I ask questions before I build, keep the scope small, and leave code that is easy to follow. If
                something is outside what I&apos;ve done before, I&apos;ll say so before we start.
              </p>

              <div className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
                {["Clear scope before we start", "Progress updates, no silence", "Code and notes handed over"].map(
                  (line) => (
                    <div key={line} className="flex items-start gap-2.5 text-[12px] text-white/50">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint/70" strokeWidth={2} />
                      {line}
                    </div>
                  ),
                )}
              </div>

              <a
                href="#contact"
                className="group mt-6 flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-[12px] text-white/70 transition hover:border-mint/30 hover:text-white"
              >
                Talk about your project
                <ArrowUpRight className="h-3.5 w-3.5 text-white/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

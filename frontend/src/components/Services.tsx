import { ArrowUpRight } from "lucide-react";
import { services } from "../data/content";
import { Reveal } from "../lib/hooks";

export default function Services() {
  return (
    <section id="services" className="border-y border-line bg-sand/45 py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="kicker">03 / Services</p>
              <h2 className="h2 mt-5 max-w-[16ch] text-ink">Defined engagements, not open-ended retainers.</h2>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="copy max-w-[42ch]">
                Every engagement has a written scope, a fixed timeline and a finish line. No hourly
                drift, no surprise invoices, no work that quietly expands.
              </p>
              <p className="mt-4 font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink/45">
                Project timelines: 1–20 days
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 border-t border-line">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 40}>
              <article className="group grid gap-5 border-b border-line py-7 transition-colors duration-300 hover:bg-paper/50 sm:py-8 lg:grid-cols-12 lg:gap-8">
                <div className="flex items-baseline justify-between gap-4 lg:col-span-1 lg:block">
                  <span className="font-mono text-[9px] tracking-[0.12em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted lg:mt-3 lg:block">
                    {s.timeline}
                  </span>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="h3 text-ink">{s.title}</h3>
                  <ul className="mt-4 space-y-1.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2 text-[11.5px] leading-relaxed text-muted">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-ink/25" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-[13px] leading-[1.8] text-muted">{s.body}</p>
                </div>

                <div className="flex items-end justify-between gap-4 lg:col-span-2 lg:justify-end">
                  <a href="#contact" className="link-line text-[10.5px] font-semibold text-ink">
                    Discuss <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 pt-7 sm:flex-row sm:items-center">
            <p className="max-w-[52ch] text-[12.5px] leading-relaxed text-muted">
              Not sure which one fits? Describe the problem in plain words. I will tell you the smallest
              thing that solves it — even if that means a shorter project.
            </p>
            <a href="#contact" className="btn-outline shrink-0">
              Describe the problem <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

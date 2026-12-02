import { process } from "../data/content";
import { Reveal } from "../lib/hooks";

export default function Process() {
  return (
    <section id="process" className="py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="kicker">04 / Process</p>
              <h2 className="h2 mt-5 max-w-[15ch] text-ink">A build you can follow.</h2>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="copy max-w-[42ch]">
                Four stages, each with something you can hold: a written scope, a staging link, a
                deployed release. You always know what happens next.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 border-t border-line">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 40}>
              <article className="group relative grid gap-4 border-b border-line py-7 sm:py-8 lg:grid-cols-12 lg:gap-8">
                <div className="flex items-center gap-3 lg:col-span-1 lg:block">
                  <span className="font-mono text-[9px] tracking-[0.12em] text-accent">{p.step}</span>
                  <span className="hidden h-px flex-1 bg-line lg:mt-3 lg:block" />
                </div>

                <h3 className="h3 text-ink lg:col-span-3">{p.title}</h3>
                <p className="max-w-[52ch] text-[13px] leading-[1.8] text-muted lg:col-span-5">{p.body}</p>

                <div className="lg:col-span-3">
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/35">You receive</p>
                  <p className="mt-1.5 text-[12px] font-medium leading-snug text-ink">{p.output}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="flex flex-col justify-between gap-4 pt-6 sm:flex-row sm:items-center">
            <p className="max-w-[58ch] font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.1em] text-ink/40">
              Most builds run 10–20 days. The first usable version is usually visible in week one.
            </p>
            <a href="#contact" className="link-line shrink-0 text-[10.5px] font-semibold text-ink">
              Begin with a short brief <span className="text-accent">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

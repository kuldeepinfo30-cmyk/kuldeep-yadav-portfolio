import { Plus } from "lucide-react";
import { faqs, profile } from "../data/content";
import { Reveal } from "../lib/hooks";

export default function Faq() {
  return (
    <section id="faq" className="section border-t border-ink/20">
      <div className="shell">
        <Reveal>
          <div className="section-head">
            <h2 className="boxed-title">FAQ</h2>
            <p className="mx-auto max-w-[780px] text-[13.5px] leading-[1.85] text-muted sm:text-[15px]">
              Straight answers about freelancing: scope, pricing, ownership, timelines and what
              happens after launch. If something is missing, ask it directly.
            </p>
            <a href={"mailto:" + profile.email} className="explore">
              Ask directly
            </a>
          </div>
        </Reveal>

        <div className="mx-auto mt-8 max-w-[1000px] border-t border-ink/30 sm:mt-10">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 20}>
              <details open={i === 0} className="group border-b border-ink/20">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-5 outline-none marker:hidden focus-visible:text-accent sm:py-6 [&::-webkit-details-marker]:hidden">
                  <span className="flex gap-4">
                    <span className="mt-[4px] font-mono text-[8px] tracking-[0.12em] text-ink/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[13.5px] font-medium leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-accent sm:text-[15px]">
                      {f.q}
                    </span>
                  </span>
                  <Plus
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink/35 transition-transform duration-300 group-open:rotate-45 group-hover:text-ink"
                    strokeWidth={1.5}
                  />
                </summary>
                <div className="pb-6 pl-[2.05rem] pr-8">
                  <p className="max-w-[66ch] text-[12px] leading-[1.8] text-muted sm:text-[12.5px]">{f.a}</p>
                </div>
              </details>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mx-auto mt-6 max-w-[560px] text-center font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-ink/35">
            Prefer email? {profile.email} / replies within one business day.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

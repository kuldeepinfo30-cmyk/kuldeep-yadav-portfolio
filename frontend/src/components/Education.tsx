import { ArrowUpRight } from "lucide-react";
import { certifications, education, workExperience } from "../data/content";
import { Reveal } from "../lib/hooks";

export default function Education() {
  return (
    <section id="education" className="section border-t border-ink/20">
      <div className="shell">
        <Reveal>
          <div className="section-head">
            <h2 className="boxed-title">Background</h2>
            <p className="mx-auto max-w-[780px] text-[13.5px] leading-[1.85] text-muted sm:text-[15px]">
              Education, certification and experience in one place — from school in Delhi to the
              full-stack work I have shipped.
            </p>
            <a href="#skills" className="explore">
              Explore
            </a>
          </div>
        </Reveal>

        <div className="mt-9 sm:mt-10">
          <div className="flex items-baseline justify-between gap-4 border-b border-ink/30 pb-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink">Education</h3>
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/30">
              School · degree
            </span>
          </div>

          <div className="grid border-l border-ink/20 md:grid-cols-3">
            {education.map((item, i) => (
              <Reveal key={item.level} delay={i * 60} className="h-full">
                <article className="relative flex h-full flex-col overflow-hidden border-b border-r border-ink/20 bg-chalk/50 p-5 transition-colors hover:bg-chalk sm:p-6">
                  <span className="absolute inset-x-0 top-0 h-[3px] bg-accent" aria-hidden />
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-[26px] font-semibold leading-none tracking-[-0.04em] text-ink sm:text-[30px]">
                      {item.level}
                    </h3>
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/30">
                      0{i + 1}
                    </span>
                  </div>

                  <div className="mt-5 font-display text-[38px] font-semibold leading-none tracking-[-0.05em] text-accent sm:text-[46px]">
                    {item.score}
                  </div>

                  <div className="mt-5 border-t border-ink/15 pt-3">
                    {item.field && (
                      <p className="text-[13px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                        {item.field}
                      </p>
                    )}
                    <p className={"text-[12.5px] leading-relaxed text-ink/65 " + (item.field ? "mt-1.5" : "")}>
                      {item.institution}
                    </p>
                    {item.location && (
                      <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/45">
                        {item.location}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-9 sm:mt-10">
              <div className="flex items-baseline justify-between gap-4 border-b border-ink/30 pb-3">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink">Certification</h3>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/30">
                  {String(certifications.length).padStart(2, "0")} certificate
                </span>
              </div>

              <div className="grid border-l border-ink/20">
                {certifications.map((c) => (
                  <a
                    key={c.title}
                    href={c.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group grid gap-4 border-b border-r border-ink/20 p-5 transition-colors hover:bg-chalk/60 sm:grid-cols-12 sm:items-center sm:gap-5 sm:p-6"
                  >
                    <div className="sm:col-span-5">
                      <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/40">
                        {c.issuer}
                      </p>
                      <h4 className="mt-2 font-display text-[21px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[25px]">
                        {c.title}
                      </h4>
                    </div>
                    <p className="text-[11.5px] leading-relaxed text-muted sm:col-span-4">{c.summary}</p>
                    <div className="flex items-center justify-between gap-4 sm:col-span-3 sm:justify-end">
                      <div className="sm:text-right">
                        <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/45">
                          {c.date}
                        </p>
                        {c.credentialId && (
                          <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/30">
                            ID {c.credentialId}
                          </p>
                        )}
                      </div>
                      <span className="grid h-9 w-9 shrink-0 place-items-center border border-ink/20 text-ink/50 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-chalk">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-9 sm:mt-10">
              <div className="flex items-baseline justify-between gap-4 border-b border-ink/30 pb-3">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink">Experience</h3>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/30">
                  {String(workExperience.length).padStart(2, "0")} role
                </span>
              </div>

              {workExperience.map((item, i) => (
                <article
                  key={item.role}
                  className="grid gap-3 border-b border-ink/20 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-5 sm:px-2"
                >
                  <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/30 sm:col-span-1">
                    0{i + 1}
                  </span>
                  <div className="sm:col-span-4">
                    <h4 className="text-[17px] font-semibold tracking-[-0.025em] text-ink">{item.role}</h4>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-muted">{item.organization}</p>
                  </div>
                  <ul className="space-y-2 sm:col-span-5">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-[11.5px] leading-relaxed text-ink/65">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-ink/35" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-ink/40 sm:col-span-2 sm:text-right">
                    {item.period}
                  </span>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

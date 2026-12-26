import { ArrowUpRight } from "lucide-react";
import { about, process, services } from "../data/content";
import { Reveal } from "../lib/hooks";
import AboutVideos from "./AboutVideos";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="shell">
        <Reveal>
          <div className="section-head">
            <h2 className="boxed-title">About me</h2>
            <p className="mx-auto max-w-[780px] text-[13.5px] leading-[1.85] text-muted sm:text-[15px]">
              {about.intro}
            </p>
            <a href="#skills" className="explore">
              Explore
            </a>
          </div>
        </Reveal>

        <div className="mt-9 grid gap-8 sm:mt-10 sm:grid-cols-2 sm:gap-10">
          <Reveal>
            <div className="border-t border-ink/30 pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink">Development</h3>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/30">01</span>
              </div>
              <p className="mt-4 text-[13px] leading-[1.85] text-muted">
                Complete product builds: interface, API, relational schema, authentication, payments
                and deployment. The scope is written down before the first commit, and the staging link
                is shared from the first week.
              </p>
              <ul className="mt-5 space-y-2">
                {["React and TypeScript", "Node, PostgreSQL and Prisma", "Stripe / UPI checkout"].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-ink/50">
                    <span className="h-1 w-1 rounded-full bg-ink/35" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="border-t border-ink/30 pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink">Maintenance</h3>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/30">02</span>
              </div>
              <p className="mt-4 text-[13px] leading-[1.85] text-muted">
                Performance, responsive fixes, bug triage and taking over code someone else left behind.
                You get a short diagnosis, a clear fix plan and before/after notes — not a vague
                invoice.
              </p>
              <ul className="mt-5 space-y-2">
                {["Core Web Vitals and page speed", "Responsive and accessibility fixes", "Handover documentation"].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-ink/50">
                    <span className="h-1 w-1 rounded-full bg-ink/35" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <AboutVideos />
        </Reveal>

        <Reveal>
          <div className="mt-9 sm:mt-10">
            <div className="flex items-baseline justify-between gap-4 border-b border-ink/30 pb-3">
              <h3 className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-ink/45">
                What I work on
              </h3>
              <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-ink/30">
                1–20 days
              </span>
            </div>
            <p className="max-w-[72ch] border-b border-ink/20 py-3 text-[11.5px] leading-relaxed text-muted">
              Product builds, business sites, commerce, internal tools, API integrations and repairs —
              scoped for founders and small teams who need one accountable builder.
            </p>
            {services.map((s, i) => (
              <a
                key={s.title}
                href="#contact"
                className="group grid gap-3 border-b border-ink/20 py-5 transition-colors hover:bg-chalk/35 sm:grid-cols-12 sm:items-baseline sm:gap-5 sm:px-2"
              >
                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/30 sm:col-span-1">
                  0{i + 1}
                </span>
                <h4 className="text-[17px] font-semibold tracking-[-0.025em] text-ink transition-colors group-hover:text-accent sm:col-span-4">
                  {s.title}
                </h4>
                <p className="hidden max-w-[50ch] text-[11.5px] leading-relaxed text-muted sm:col-span-4 sm:block">
                  {s.body}
                </p>
                <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-ink/40 sm:col-span-2 sm:text-right">
                  {s.timeline}
                </span>
                <ArrowUpRight className="hidden h-4 w-4 text-ink/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:col-span-1 sm:ml-auto sm:block" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div data-nav-dark className="dark-band mt-8 grid gap-7 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4 lg:gap-8">
            {process.map((p) => (
              <div key={p.step} className="border-t border-white/15 pt-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[8px] tracking-[0.14em] text-chalk/35">{p.step}</span>
                  <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-chalk/25">{p.output}</span>
                </div>
                <h4 className="mt-2 text-[14px] font-semibold tracking-[-0.02em] text-chalk">{p.title}</h4>
                <p className="mt-1.5 text-[10.5px] leading-relaxed text-chalk/45">{p.body}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-ink/25 pt-5 text-center sm:flex-row sm:text-left">
            <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/40">
              One developer / Delhi, India / Working worldwide
            </p>
            <a href="#work" className="link-line text-[10px] font-semibold text-ink">
              See the selected work <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

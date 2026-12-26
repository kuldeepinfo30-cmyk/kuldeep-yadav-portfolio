import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import Nav from "./Nav";
import Contact from "./Contact";
import Footer from "./Footer";
import SocialLinks from "./SocialLinks";
import { about, faqs, profile } from "../data/content";

export default function ContactPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = "Contact — Kuldeep Yadav";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-chalk focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>
      <Nav />

      <main id="main">
        <section
          data-nav-dark
          className="relative overflow-hidden border-b border-ink/20 bg-ink pt-[72px] text-chalk"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-8 top-1/2 hidden -translate-y-1/2 select-none opacity-[0.07] lg:block"
          >
            <img src="/logo-mark.png" alt="" width="360" height="360" className="h-[22rem] w-[22rem] object-contain" />
          </div>

          <div className="shell relative py-12 sm:py-16 lg:py-20">
            <a
              href="/"
              className="inline-flex min-h-[36px] items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-chalk/40 transition-colors hover:text-chalk"
            >
              <ArrowLeft className="h-3 w-3" /> Back to home
            </a>

            <div className="mt-7 grid gap-9 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-8">
                <p className="kicker text-chalk/40">Contact / 2026</p>
                <h1 className="mt-5 max-w-[13ch] font-display text-[clamp(2.8rem,7vw,6.2rem)] font-semibold leading-[0.88] tracking-[-0.06em] text-chalk">
                  Let&apos;s build the <span className="text-chalk/40">useful version.</span>
                </h1>
                <p className="mt-6 max-w-[56ch] text-[13px] leading-[1.85] text-chalk/55 sm:text-[14px]">
                  Tell me what you are building, who it is for and when it needs to be live. I reply
                  within one business day with a straight answer, a rough shape for the build, and an
                  honest note if I am not the right fit.
                </p>
              </div>

              <aside className="lg:col-span-4">
                <div className="border-t border-white/20 pt-4">
                  <a
                    href={"mailto:" + profile.email}
                    className="group flex items-center justify-between gap-3 text-[12px] font-medium text-chalk/80 transition-colors hover:text-chalk"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-chalk/35" strokeWidth={1.6} />
                      <span className="truncate">{profile.email}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-chalk/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <div className="mt-4 space-y-2.5 font-mono text-[8px] uppercase tracking-[0.12em] text-chalk/40">
                    <p className="flex items-center gap-2.5">
                      <MapPin className="h-3 w-3 text-chalk/25" strokeWidth={1.6} />
                      {profile.location}
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Clock className="h-3 w-3 text-chalk/25" strokeWidth={1.6} />
                      {profile.timezone} / replies in 1 business day
                    </p>
                    <p className="flex items-center gap-2.5 text-chalk/55">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {profile.availability}
                    </p>
                  </div>
                </div>
              </aside>
            </div>

            <nav
              aria-label="Contact page sections"
              className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-4 font-mono text-[8px] uppercase tracking-[0.12em] text-chalk/40"
            >
              <a href="/" className="inline-flex min-h-[32px] items-center transition-colors hover:text-chalk">
                Home
              </a>
              <a href="/#about" className="inline-flex min-h-[32px] items-center transition-colors hover:text-chalk">
                About
              </a>
              <a href="/#faq" className="inline-flex min-h-[32px] items-center transition-colors hover:text-chalk">
                FAQ
              </a>
              <span className="inline-flex min-h-[32px] items-center text-chalk/25">Contact</span>
            </nav>
          </div>
        </section>

        <section className="section-tight">
          <div className="shell grid gap-9 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-ink/25 pb-3">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.11em] text-ink">Project brief</h2>
                <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-ink/35">
                  Step 01
                </span>
              </div>
              <Contact compact />
            </div>

            <aside className="lg:col-span-5">
              <div className="border border-ink/25 bg-chalk/55 p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/20 pb-3">
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.11em] text-ink">Direct lines</h2>
                  <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-ink/35">
                    06 channels
                  </span>
                </div>
                <p className="mt-3 text-[11.5px] leading-relaxed text-muted">
                  Email is the most reliable route. For anything that needs a same-day reply, put
                  &ldquo;urgent&rdquo; in the subject line.
                </p>
                <SocialLinks className="mt-4" />
                <div className="mt-4 flex items-center gap-2 border-t border-ink/20 pt-3 font-mono text-[7px] uppercase tracking-[0.1em] text-ink/35">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {profile.availability} / {profile.timezone}
                </div>
              </div>

              <div className="mt-6 border border-ink/25 p-5 sm:p-6">
                <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-ink/35">About</p>
                <p className="mt-2 text-[12px] leading-[1.8] text-ink/65">{about.intro}</p>
                <a
                  href="/#about"
                  className="mt-3 inline-flex min-h-[36px] items-center gap-2 text-[10px] font-semibold text-ink transition-colors hover:text-accent"
                >
                  Read the full about <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-6 border border-ink/25 p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-ink/35">FAQ</p>
                  <a href="/#faq" className="text-[9px] text-ink/45 underline underline-offset-4 hover:text-accent">
                    All questions
                  </a>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {faqs.slice(0, 3).map((f) => (
                    <li key={f.q} className="border-t border-ink/10 pt-2.5">
                      <a href="/#faq" className="block text-[11px] leading-snug text-ink/70 hover:text-accent">
                        {f.q}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

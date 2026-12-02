import { ArrowDown, Mail } from "lucide-react";
import { profile } from "../data/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-ink pt-[72px] text-chalk"
      aria-labelledby="hero-title"
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        {/* Two gradients instead of a full-bleed blurred copy of the portrait:
            same depth, one less full-screen blur to paint on every scroll. */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_18%_0%,var(--coal)_0%,var(--ink)_58%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_78%_20%,rgba(198,71,30,0.16),transparent_62%)]" />
        {/* The mask lives on the wrapper so the slow zoom happens inside a
            fixed frame — the soft vignette stays put while the portrait drifts. */}
        <div className="portrait-in absolute right-[-8%] top-[9%] w-[74%] [mask-image:radial-gradient(ellipse_at_center,black_32%,transparent_78%)] sm:right-0 sm:top-0 sm:w-[58%] lg:top-0 lg:w-[54%]">
          <img
            src="/kuldeep-yadav.jpg"
            alt="Portrait of Kuldeep Yadav"
            width="900"
            height="900"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="portrait-zoom block h-auto w-full max-w-none grayscale contrast-[1.04] brightness-[0.92]"
          />
        </div>
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-transparent sm:from-ink/80 sm:via-ink/45 lg:from-ink/85 lg:via-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      </div>

      <div className="shell relative z-10">
        <div className="flex items-center py-12 sm:min-h-[calc(100vh-72px)] sm:min-h-[calc(100svh-72px)] sm:py-16">
          <div className="w-full max-w-[760px] [text-shadow:0_1px_22px_rgba(0,0,0,0.45)]">
            <p className="hero-rise hero-d1 font-display text-[clamp(1.25rem,2vw,1.6rem)] font-normal tracking-[-0.02em] text-chalk/55">
              Hi, I am
            </p>

            <h1
              id="hero-title"
              className="hero-rise hero-d2 mt-2 font-display text-[clamp(3.6rem,7.8vw,7rem)] font-semibold leading-[0.84] tracking-[-0.065em] text-chalk"
            >
              Kuldeep
              <br />
              Yadav<span className="text-accent">.</span>
            </h1>

            <p className="hero-rise hero-d3 mt-6 text-[clamp(1.05rem,2vw,1.5rem)] font-normal tracking-[-0.025em] text-chalk/60">
              Full-stack developer
            </p>

            <p className="hero-rise hero-d4 mt-5 max-w-[52ch] text-[13px] leading-[1.8] text-chalk/65 sm:text-[14px]">
              I build web products end to end — the interface, the API, the database and the
              deployment. I work solo from Delhi, so the person you brief is the person who designs,
              builds and ships it — one developer accountable for the whole build.
            </p>

            <div className="hero-rise hero-d5 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-chalk px-6 py-3 text-[11px] font-medium leading-none text-ink transition-colors hover:bg-accent hover:text-white"
              >
                View selected projects <ArrowDown className="h-3.5 w-3.5" />
              </a>
              <a
                href={"mailto:" + profile.email}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-[11px] font-medium leading-none text-chalk backdrop-blur-sm transition-colors hover:border-chalk hover:bg-chalk hover:text-ink"
              >
                <Mail className="h-3.5 w-3.5" /> Email me
              </a>
            </div>

            <div className="hero-rise hero-d6 mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[8px] uppercase tracking-[0.12em] text-chalk/40">
              <span>One developer</span>
              <span className="h-3 w-px bg-white/15" />
              <span>Delhi, India</span>
              <span className="h-3 w-px bg-white/15" />
              <span>Working worldwide</span>
            </div>
          </div>

        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 bg-ink/40 backdrop-blur-[2px]">
        <div className="shell grid grid-cols-[minmax(0,1fr)_auto] items-center gap-5 py-5 sm:grid-cols-12 sm:items-start sm:gap-6 sm:py-8 lg:gap-10">
          <p className="max-w-[62ch] text-[12.5px] leading-[1.7] text-chalk/55 sm:col-span-7 sm:text-[14px] sm:leading-[1.8]">
            <span className="font-medium text-chalk">Four builds, documented end to end.</span> Interface,
            relational data, authentication, payments and deployment — with the build notes written into
            each case study.
          </p>
          <div className="flex items-center gap-5 sm:items-end sm:justify-end lg:col-span-5">
            <div className="hidden text-right sm:block">
              <p className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-chalk/30">Scroll</p>
              <p className="mt-1 text-[11px] text-chalk/55">About the practice</p>
            </div>
            <a
              href="#about"
              aria-label="Scroll to about"
              className="grid h-10 w-10 shrink-0 place-items-center border border-white/20 text-chalk/60 transition-colors hover:border-chalk hover:text-chalk"
            >
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}

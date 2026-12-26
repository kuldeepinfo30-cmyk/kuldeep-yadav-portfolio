import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      data-nav-dark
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
        <div className="portrait-in absolute right-[-14%] top-[5%] w-[88%] [mask-image:radial-gradient(ellipse_at_center,black_32%,transparent_78%)] sm:right-0 sm:top-0 sm:w-[58%] lg:top-0 lg:w-[54%]">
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
        <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/70 to-ink/20 sm:from-ink/80 sm:via-ink/45 sm:to-transparent lg:from-ink/85 lg:via-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      </div>

      <div className="shell relative z-10">
        <div className="flex items-center py-12 sm:min-h-[calc(100vh-72px)] sm:min-h-[calc(100svh-72px)] sm:py-16">
          <div className="w-full max-w-[860px] [text-shadow:0_1px_22px_rgba(0,0,0,0.45)]">
            <p className="hero-rise hero-d1 font-display text-[clamp(1.4rem,2.3vw,1.9rem)] font-normal tracking-[-0.02em] text-chalk/60">
              Hi, I am
            </p>

            <h1
              id="hero-title"
              className="hero-rise hero-d2 mt-2 font-display text-[clamp(4.2rem,9.8vw,8.6rem)] font-semibold leading-[0.84] tracking-[-0.065em] text-chalk"
            >
              Kuldeep
              <br />
              Yadav<span className="text-accent">.</span>
            </h1>

            <p className="hero-rise hero-d3 mt-6 text-[clamp(1.25rem,2.5vw,1.95rem)] font-normal tracking-[-0.025em] text-chalk/70">
              Full-stack developer
            </p>

            <p className="hero-rise hero-d4 mt-5 max-w-[58ch] text-[14px] leading-[1.85] text-chalk/70 sm:text-[16px]">
              I build web products end to end — the interface, the API, the database and the
              deployment. I work solo from Delhi, so the person you brief is the person who designs,
              builds and ships it — one developer accountable for the whole build.
            </p>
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

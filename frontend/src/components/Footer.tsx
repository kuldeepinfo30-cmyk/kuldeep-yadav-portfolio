import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { profile } from "../data/content";

export default function Footer() {
  const isContactPage = window.location.pathname.replace(/\/+$/, "") === "/contact";
  const home = isContactPage ? "/" : "#top";
  const section = (id: string) => (isContactPage ? "/#" + id : "#" + id);
  const realSocials = profile.socials.filter((s) => s.href && s.kind !== "email");

  return (
    <footer data-nav-dark className={`bg-ink text-chalk ${isContactPage ? "pb-0" : "pb-[68px] sm:pb-0"}`}>
      <div className="shell">
        <div className="flex flex-col gap-8 py-10 sm:flex-row sm:items-end sm:justify-between sm:py-12">
          <div>
            <a href={home} className="flex items-center gap-3" aria-label="Kuldeep Yadav, back to top">
              <img
                src="/logo-mark.png"
                alt=""
                width="44"
                height="44"
                className="h-10 w-10 shrink-0 object-contain"
              />
              <span>
                <span className="block text-[14px] font-semibold leading-tight tracking-[-0.02em] text-chalk">
                  Kuldeep Yadav
                </span>
                <span className="mt-0.5 block font-mono text-[7px] uppercase tracking-[0.14em] text-chalk/35">
                  Full-stack developer
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-[34ch] text-[11.5px] leading-relaxed text-chalk/45">
              Independent builds from Delhi. Interface, API, data and deployment — handed over
              ready to run.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:items-end">
            <a
              href={"mailto:" + profile.email}
              className="group flex items-center gap-2 text-[12px] font-medium text-chalk/75 transition-colors hover:text-chalk sm:text-[13px]"
            >
              <Mail className="h-3.5 w-3.5 text-chalk/35" />
              {profile.email}
              <ArrowUpRight className="h-3.5 w-3.5 text-chalk/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <div className="flex flex-wrap items-center gap-5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-chalk/35">
              <span>{profile.location}</span>
              <span>{profile.timezone}</span>
              {realSocials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors hover:text-chalk"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-5 sm:flex-row">
          <p className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-chalk/30">
            © 2026 Kuldeep Yadav. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href={section("about")} className="inline-flex min-h-[36px] items-center font-mono text-[8.5px] uppercase tracking-[0.12em] text-chalk/35 transition-colors hover:text-chalk sm:min-h-0 sm:text-[7.5px]">
              About
            </a>
            <a href={section("work")} className="inline-flex min-h-[36px] items-center font-mono text-[8.5px] uppercase tracking-[0.12em] text-chalk/35 transition-colors hover:text-chalk sm:min-h-0 sm:text-[7.5px]">
              Projects
            </a>
            <a href="/contact" className="inline-flex min-h-[36px] items-center font-mono text-[8.5px] uppercase tracking-[0.12em] text-chalk/35 transition-colors hover:text-chalk sm:min-h-0 sm:text-[7.5px]">
              Contact
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="grid h-10 w-10 place-items-center border border-white/15 text-chalk/50 transition-colors hover:border-chalk hover:text-chalk"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

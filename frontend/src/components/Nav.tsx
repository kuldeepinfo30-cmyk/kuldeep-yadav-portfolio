import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "../data/content";
import { useScrolled } from "../lib/hooks";

const links = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "faq", label: "FAQ" },
];

export default function Nav() {
  const scrolled = useScrolled(12);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const isContactPage = window.location.pathname.replace(/\/+$/, "") === "/contact";
  const hrefFor = (id: string) => (isContactPage ? (id === "top" ? "/" : "/#" + id) : "#" + id);

  useEffect(() => {
    if (isContactPage) return;
    const ids = ["top", ...links.filter((l) => l.id !== "top").map((l) => l.id), "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "top" ? "" : e.target.id);
        });
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [isContactPage]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 bg-ink text-chalk transition-colors " +
        (scrolled ? "border-b border-white/10" : "border-b border-transparent")
      }
    >
      <div className="shell flex h-[72px] items-center justify-between">
        <a
          href={isContactPage ? "/" : "#top"}
          className="group flex items-center gap-3"
          aria-label="Kuldeep Yadav, home"
        >
          <span className="grid h-8 w-8 place-items-center border border-chalk/35 font-display text-[11px] font-semibold tracking-[-0.02em] text-chalk transition-colors group-hover:border-chalk group-hover:bg-chalk group-hover:text-ink">
            KY
          </span>
          <span className="hidden sm:block">
            <span className="block text-[12px] font-semibold leading-tight tracking-[-0.01em] text-chalk">
              Kuldeep Yadav
            </span>
            <span className="mt-0.5 block font-mono text-[7px] uppercase leading-none tracking-[0.16em] text-chalk/35">
              Full-stack developer
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((l) => {
            const on = active === l.id;
            return (
              <a
                key={l.id}
                href={hrefFor(l.id)}
                aria-current={on ? "true" : undefined}
                className={
                  "relative py-2 text-[12px] leading-none transition-colors " +
                  (on ? "text-chalk" : "text-chalk/55 hover:text-chalk")
                }
              >
                {l.label}
                <span
                  className={
                    "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-chalk transition-transform duration-300 " +
                    (on ? "scale-x-100" : "scale-x-0")
                  }
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={isContactPage ? "mailto:" + profile.email : "/contact"}
            className="hidden rounded-full bg-chalk px-5 py-2.5 text-[11px] font-medium leading-none text-ink transition-colors hover:bg-accent hover:text-white sm:inline-flex"
          >
            {isContactPage ? "Email me" : "Contact me"}
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center border border-white/15 text-chalk md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        className={
          "fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto overscroll-contain bg-ink transition-[opacity,visibility] duration-300 md:hidden " +
          (open ? "visible opacity-100" : "invisible opacity-0")
        }
      >
        <nav className="shell flex min-h-full flex-col justify-between pb-10 pt-8" aria-label="Mobile">
          <div>
            {links.map((l, i) => (
              <a
                key={l.id}
                href={hrefFor(l.id)}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-white/10 py-5"
              >
                <span className="font-display text-[clamp(2rem,8vw,3rem)] font-medium leading-none tracking-[-0.04em] text-chalk">
                  {l.label}
                </span>
                <span className="font-mono text-[8px] tracking-[0.14em] text-chalk/30">
                  0{i + 1}
                </span>
              </a>
            ))}
          </div>
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-chalk/30">
              Available for select projects
            </p>
            <a
              href={isContactPage ? "mailto:" + profile.email : "/contact"}
              onClick={() => setOpen(false)}
              className="mt-3 flex w-full items-center justify-between border border-chalk/30 px-4 py-4 text-[13px] text-chalk"
            >
              {isContactPage ? "Email me" : "Start a project"}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

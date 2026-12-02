import { useEffect, useState } from "react";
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

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 bg-ink text-chalk transition-colors " +
        (scrolled ? "border-b border-white/10" : "border-b border-transparent")
      }
    >
      <div className="shell flex h-[72px] items-center justify-between gap-3">
        <a
          href={isContactPage ? "/" : "#top"}
          className="group flex shrink-0 items-center gap-3"
          aria-label="Kuldeep Yadav, home"
        >
          <img
            src="/logo-mark.png"
            alt=""
            width="40"
            height="40"
            className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
          />
          <span className="hidden sm:block">
            <span className="block text-[12px] font-semibold leading-tight tracking-[-0.01em] text-chalk">
              Kuldeep Yadav
            </span>
            <span className="mt-0.5 block font-mono text-[7px] uppercase leading-none tracking-[0.16em] text-chalk/35">
              Full-stack developer
            </span>
          </span>
        </a>

        <nav
          className="flex items-center gap-3.5 sm:gap-6 md:gap-8"
          aria-label="Main"
        >
          {links.map((l) => {
            const on = active === l.id;
            return (
              <a
                key={l.id}
                href={hrefFor(l.id)}
                aria-current={on ? "true" : undefined}
                className={
                  "relative py-2 text-[10.5px] leading-none transition-colors sm:text-[11.5px] md:text-[12px] " +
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

        <a
          href={isContactPage ? "mailto:" + profile.email : "/contact"}
          className="hidden shrink-0 rounded-full bg-chalk px-5 py-2.5 text-[11px] font-medium leading-none text-ink transition-colors hover:bg-accent hover:text-white sm:inline-flex"
        >
          {isContactPage ? "Email me" : "Contact me"}
        </a>
      </div>
    </header>
  );
}

import { useEffect, useState } from "react";
import { profile } from "../data/content";

const links = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Background" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "faq", label: "FAQ" },
];

export default function Nav() {
  const [active, setActive] = useState("");
  const [onDark, setOnDark] = useState(true);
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

  // The bar itself has no background: it reads light over the dark hero and
  // footer, and switches to ink over the light sections in between.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const hits = document.elementsFromPoint(window.innerWidth / 2, 24);
      setOnDark(hits.some((el) => el.closest("[data-nav-dark]")));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const tone = onDark ? "text-chalk" : "text-ink";
  const logoSub = onDark ? "text-chalk/50" : "text-ink/55";
  const glass = onDark ? "border-white/15 bg-white/[0.07]" : "border-ink/10 bg-ink/[0.05]";

  return (
    <header className={"fixed inset-x-0 top-0 z-50 bg-transparent transition-colors duration-300 " + tone}>
      <div className="shell flex h-[72px] items-center justify-between gap-2 max-[359px]:gap-1 sm:gap-3">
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
            className="h-8 w-8 shrink-0 object-contain max-[359px]:h-7 max-[359px]:w-7 sm:h-10 sm:w-10"
          />
          <span className="hidden md:block">
            <span className={"block text-[12px] font-semibold leading-tight tracking-[-0.01em] " + tone}>
              Kuldeep Yadav
            </span>
            <span
              className={
                "mt-0.5 block font-mono text-[7px] uppercase leading-none tracking-[0.16em] " + logoSub
              }
            >
              Full-stack developer
            </span>
          </span>
        </a>

        <nav
          aria-label="Main"
          className={
            "flex min-w-0 flex-1 items-center justify-between gap-1 rounded-full border px-2 py-1.5 backdrop-blur-[8px] backdrop-saturate-150 max-[359px]:gap-0.5 max-[359px]:px-1.5 sm:flex-none sm:justify-center sm:gap-3 sm:px-4 sm:py-2.5 md:gap-5 lg:gap-7 " +
            glass
          }
        >
          {links.map((l) => {
            const on = active === l.id;
            return (
              <a
                key={l.id}
                href={hrefFor(l.id)}
                aria-current={on ? "true" : undefined}
                className={
                  "relative whitespace-nowrap py-1.5 text-[9px] font-semibold leading-none transition-opacity max-[359px]:text-[8px] min-[400px]:text-[9.5px] sm:text-[10.5px] md:text-[11.5px] lg:text-[12px] " +
                  (on ? "opacity-100" : "opacity-60 hover:opacity-100")
                }
              >
                {l.label}
                <span
                  className={
                    "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-current transition-transform duration-300 " +
                    (on ? "scale-x-100" : "scale-x-0")
                  }
                />
              </a>
            );
          })}
        </nav>

        <a
          href={isContactPage ? "mailto:" + profile.email : "/contact"}
          className={
            "shrink-0 whitespace-nowrap rounded-full px-2 py-2 text-[9.5px] font-semibold leading-none transition-colors hover:bg-accent hover:text-white max-[359px]:px-1.5 max-[359px]:text-[9px] sm:px-5 sm:py-2.5 sm:text-[11px] " +
            (onDark ? "bg-chalk text-ink" : "bg-ink text-chalk")
          }
        >
          {isContactPage ? (
            <>
              <span className="sm:hidden">Email</span>
              <span className="hidden sm:inline">Email me</span>
            </>
          ) : (
            <>
              <span className="sm:hidden">Contact</span>
              <span className="hidden sm:inline">Contact me</span>
            </>
          )}
        </a>
      </div>
    </header>
  );
}

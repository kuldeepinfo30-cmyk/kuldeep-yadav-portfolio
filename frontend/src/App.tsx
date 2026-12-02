import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Work from "./components/Work";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import ContactPage from "./components/ContactPage";
import Footer from "./components/Footer";
import { profile } from "./data/content";

function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const paint = () => {
      frame = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const progress = max > 0 ? Math.min(1, h.scrollTop / max) : 0;
      // Paint through the compositor: no React render on every scroll tick.
      if (bar.current) bar.current.style.transform = "scaleX(" + progress + ")";
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      ref={bar}
      className="fixed left-0 top-0 z-[80] h-[2px] w-full origin-left scale-x-0 bg-accent will-change-transform"
      aria-hidden
    />
  );
}

function MobileCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 680);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div
      className={
        "fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-4 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md transition-transform duration-500 sm:hidden " +
        (show ? "translate-y-0" : "translate-y-full")
      }
    >
      <div className="flex items-center gap-2.5">
        <a
          href={"mailto:" + profile.email}
          className="grid h-10 w-10 shrink-0 place-items-center border border-white/20 text-chalk/65"
          aria-label="Email Kuldeep"
        >
          <Mail className="h-4 w-4" strokeWidth={1.6} />
        </a>
        <a
          href="/contact"
          className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-chalk text-[10px] font-semibold uppercase tracking-[0.1em] text-ink"
        >
          Start a project <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 1000);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={
        "fixed bottom-5 right-4 z-40 hidden h-10 w-10 place-items-center border border-white/20 bg-ink text-chalk/60 transition-all duration-500 hover:border-chalk hover:text-chalk sm:grid " +
        (show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0")
      }
    >
      <ArrowUp className="h-4 w-4" strokeWidth={1.6} />
    </button>
  );
}

export default function App() {
  const isContactPage = window.location.pathname.replace(/\/+$/, "") === "/contact";
  if (isContactPage) return <ContactPage />;

  return (
    <div className="relative min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-chalk focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Work />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
      <BackToTop />
    </div>
  );
}

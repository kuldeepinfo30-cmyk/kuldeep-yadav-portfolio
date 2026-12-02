import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { profile, type SocialLink } from "../data/content";

const iconFor = (kind: SocialLink["kind"]) => {
  if (kind === "github") return Github;
  if (kind === "linkedin") return Linkedin;
  if (kind === "whatsapp") return MessageCircle;
  return Mail;
};

const markFor = (kind: SocialLink["kind"]) => {
  if (kind === "fiverr") return "Fi";
  if (kind === "upwork") return "Up";
  return null;
};

const subjectFor = (label: string) => encodeURIComponent("Share your " + label + " profile");

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={"grid gap-px border border-ink/20 bg-ink/15 " + className}>
      {profile.socials.map((s) => {
        const Icon = iconFor(s.kind);
        const Mark = markFor(s.kind);
        const pending = !s.href;
        const href = pending ? "mailto:" + profile.email + "?subject=" + subjectFor(s.label) : s.href;
        const external = href.startsWith("http");
        const value = s.handle
          ? s.handle
          : pending
            ? s.kind === "whatsapp"
              ? "Number on request"
              : "Profile on request"
            : s.href.replace(/^mailto:|^https?:\/\/(www\.)?/g, "").replace(/\/$/, "");

        return (
          <a
            key={s.label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer noopener" : undefined}
            title={pending ? "Ask for the exact " + s.label + " link by email" : s.label}
            aria-label={pending ? "Request " + s.label + " profile by email" : s.label}
            className={
              "group flex min-h-[68px] items-center justify-between gap-4 px-4 py-3.5 transition-colors " +
              (pending ? "bg-chalk/30 hover:bg-chalk/70" : "bg-chalk/55 hover:bg-chalk")
            }
          >
            <span className="flex min-w-0 items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center border border-ink/15 text-ink/60 transition-colors group-hover:border-ink/35 group-hover:text-ink">
                {Mark ? (
                  <span className="font-display text-[11px] font-semibold tracking-[-0.02em]">{Mark}</span>
                ) : (
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                )}
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[7px] uppercase tracking-[0.14em] text-ink/35">
                  {s.label}
                </span>
                <span
                  className={
                    "mt-1 block truncate text-[11px] font-medium " +
                    (pending ? "text-ink/45" : "text-ink/75")
                  }
                >
                  {value}
                </span>
              </span>
            </span>
            {pending ? (
              <Mail className="h-3.5 w-3.5 shrink-0 text-ink/25 transition-colors group-hover:text-accent" />
            ) : (
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            )}
          </a>
        );
      })}
    </div>
  );
}

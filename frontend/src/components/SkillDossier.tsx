import { ArrowUpRight, X } from "lucide-react";
import type { HeroSkill } from "../data/content";

export default function SkillDossier({
  skill,
  onClose,
}: {
  skill: HeroSkill | null;
  onClose: () => void;
}) {
  if (!skill) {
    return (
      <div className="skill-readout">
        <div className="flex items-start justify-between gap-4">
          <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-accent">
            Fig. 01 / Interactive index
          </p>
          <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-ink/30">Core tools</span>
        </div>
        <h3 className="mt-4 font-display text-[clamp(1.8rem,2.3vw,2.35rem)] leading-[1.02] tracking-[-0.02em] text-ink">
          The stack, as a system.
        </h3>
        <p className="mt-3 text-[12.5px] leading-[1.75] text-muted">
          Every tool here has shipped in a project. Select a node to see where it was used and what
          job it did.
        </p>
        <div className="mt-6 grid grid-cols-2 border-t border-line pt-3">
          <div>
            <p className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-ink/30">Select</p>
            <p className="mt-1 text-[11px] text-ink/65">Tap any node</p>
          </div>
          <div className="border-l border-line pl-4">
            <p className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-ink/30">Orbit</p>
            <p className="mt-1 text-[11px] text-ink/65">Drag on desktop</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div key={skill.name} className="skill-readout min-w-0">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: skill.color }} />
          <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted">
            {skill.group} / Selected
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={"Close " + skill.name + " details"}
          className="grid h-8 w-8 shrink-0 place-items-center border border-line text-ink/45 transition-colors hover:border-ink hover:text-ink sm:h-6 sm:w-6"
        >
          <X className="h-3 w-3" />
        </button>
      </div>

      <h3 className="mt-3 font-display text-[2.1rem] leading-none tracking-[-0.02em] text-ink">
        {skill.name}
      </h3>
      <p className="mt-3 text-[12.5px] leading-[1.75] text-muted">{skill.summary}</p>

      <div className="mt-5 border-t border-line pt-3">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/35">Used in</p>
        <div className="mt-1">
          {skill.usedIn.map((use) => (
            <div
              key={use.name + use.note}
              className="flex items-baseline justify-between gap-3 border-b border-line py-2.5 last:border-b-0"
            >
              <span className="shrink-0 text-[11.5px] font-semibold text-ink">{use.name}</span>
              <span className="text-right text-[10.5px] leading-snug text-muted">{use.note}</span>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#work"
        className="link-line mt-4 text-[10px] font-semibold text-ink"
      >
        See the builds <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

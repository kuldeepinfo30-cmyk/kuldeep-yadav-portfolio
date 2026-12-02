type Kind = "dashboard" | "store" | "console" | "cms" | "restaurant";

const alpha = (tint: string, a: number) => tint + Math.round(a * 255).toString(16).padStart(2, "0");

function Line({ w = "100%", dark = false, h = 3 }: { w?: string; dark?: boolean; h?: number }) {
  return (
    <span
      className="block rounded-[1px]"
      style={{ width: w, height: h, background: dark ? "rgba(23,21,18,0.22)" : "rgba(23,21,18,0.10)" }}
    />
  );
}

function Chrome({ label }: { label: string }) {
  return (
    <div className="flex h-7 shrink-0 items-center justify-between border-b border-ink/10 bg-[#f6f2e9] px-3">
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-ink/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-ink/10" />
      </div>
      <span className="font-mono text-[6.5px] uppercase tracking-[0.14em] text-ink/35">{label}</span>
      <span className="h-1 w-8 bg-ink/10" />
    </div>
  );
}

/**
 * Lightweight interface studies drawn in CSS. They are intentionally quiet:
 * the work should look like software, not like a portfolio template.
 */
export default function ProjectArt({ kind, tint, title }: { kind: Kind; tint: string; title?: string }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-ink/20 bg-[#efe8d9] text-ink">
      <Chrome label={(title || kind) + " / interface study"} />

      <div className="relative h-[calc(100%-1.75rem)] p-2.5 sm:p-3">
        {kind === "dashboard" && (
          <div className="grid h-full grid-cols-[52px_1fr] gap-2.5 sm:grid-cols-[64px_1fr] sm:gap-3">
            <div className="flex flex-col border border-ink/10 bg-[#f4efe5] p-2">
              <span className="grid h-5 w-5 place-items-center rounded-[2px] text-[7px] font-semibold text-paper" style={{ background: tint }}>
                TF
              </span>
              <div className="mt-3 space-y-2">
                <Line w="100%" dark />
                <Line w="78%" />
                <Line w="88%" />
                <Line w="65%" />
              </div>
              <span className="mt-auto h-5 w-5 rounded-full border border-ink/15" />
            </div>

            <div className="flex min-h-0 flex-col">
              <div className="flex items-center justify-between border-b border-ink/10 pb-2">
                <div>
                  <span className="block font-mono text-[6px] uppercase tracking-[0.14em] text-ink/35">Workspace / Q3</span>
                  <span className="mt-1 block text-[10px] font-semibold tracking-tight sm:text-[12px]">Product board</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-4 w-12 border border-ink/10 bg-[#f6f2e9]" />
                  <span className="h-4 w-4 border border-ink/10 bg-[#f6f2e9]" />
                  <span className="grid h-4 w-4 place-items-center rounded-full text-[6px] text-paper" style={{ background: tint }}>
                    KY
                  </span>
                </div>
              </div>

              <div className="mt-2 grid min-h-0 flex-1 grid-cols-3 gap-1.5 sm:gap-2">
                {[
                  { head: "Backlog", n: "04", tone: 0.1 },
                  { head: "In progress", n: "03", tone: 0.2 },
                  { head: "Review", n: "02", tone: 0.12 },
                ].map((col, ci) => (
                  <div key={col.head} className="flex min-w-0 flex-col border border-ink/10 bg-[#f4efe5] p-1.5">
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="font-mono text-[5.5px] uppercase tracking-[0.1em] text-ink/45 sm:text-[6px]">{col.head}</span>
                      <span className="font-mono text-[5.5px] text-ink/30">{col.n}</span>
                    </div>
                    <div className="space-y-1.5">
                      {[0, 1, 2].slice(0, ci === 0 ? 3 : 2).map((i) => (
                        <div key={i} className="border border-ink/10 bg-[#faf7f0] p-1.5">
                          <span
                            className="mb-1 block h-1 w-5 rounded-[1px]"
                            style={{ background: ci === 1 && i === 0 ? tint : alpha(tint, 0.22) }}
                          />
                          <Line w={i === 1 ? "72%" : "92%"} dark h={2} />
                          <div className="mt-1.5 flex items-center justify-between">
                            <Line w="34%" h={2} />
                            <span className="h-2.5 w-2.5 rounded-full border border-ink/10" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {kind === "store" && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-ink/10 pb-2">
              <span className="text-[11px] font-semibold tracking-tight sm:text-[13px]">ShopSphere</span>
              <div className="flex items-center gap-2">
                <span className="hidden font-mono text-[6px] uppercase tracking-[0.12em] text-ink/40 sm:block">Catalogue / New in</span>
                <span className="flex items-center gap-1 border border-ink/10 bg-[#f6f2e9] px-1.5 py-1">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: tint }} />
                  <span className="font-mono text-[5.5px] text-ink/50">CART 02</span>
                </span>
              </div>
            </div>

            <div className="mt-2 grid min-h-0 flex-1 grid-cols-3 gap-1.5 sm:gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex min-w-0 flex-col border border-ink/10 bg-[#f6f2e9] p-1.5">
                  <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#e8e0d2]">
                    <span
                      className="block h-8 w-8 rotate-[-8deg] sm:h-11 sm:w-11"
                      style={{ background: alpha(tint, i === 1 ? 0.55 : 0.24), borderRadius: i === 0 ? "50%" : "2px" }}
                    />
                    <span className="absolute left-1 top-1 font-mono text-[5px] uppercase tracking-[0.1em] text-ink/40">
                      {i === 0 ? "Object" : i === 1 ? "Edition" : "Form"}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between">
                    <Line w="62%" dark h={2} />
                    <span className="font-mono text-[5.5px] text-ink/50">₹{["2,400", "1,850", "3,200"][i]}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-ink/10 pt-1.5">
              <span className="font-mono text-[5.5px] uppercase tracking-[0.12em] text-ink/35">Free delivery over ₹2,000</span>
              <span className="border border-ink/15 px-2 py-1 font-mono text-[5.5px] uppercase tracking-[0.1em] text-ink/60">Checkout</span>
            </div>
          </div>
        )}

        {kind === "console" && (
          <div className="grid h-full grid-cols-[56px_1fr] gap-2.5 sm:grid-cols-[72px_1fr]">
            <div className="border border-ink/10 bg-[#f4efe5] p-1.5">
              <span className="mb-2 block text-[8px] font-semibold tracking-tight">CW</span>
              <div className="space-y-1">
                {["general", "build", "design"].map((room, i) => (
                  <div
                    key={room}
                    className="flex items-center gap-1 px-1 py-1"
                    style={{ background: i === 0 ? alpha(tint, 0.14) : "transparent" }}
                  >
                    <span className="h-1 w-1 rounded-full" style={{ background: i === 0 ? tint : "rgba(23,21,18,0.2)" }} />
                    <span className="font-mono text-[5.5px] text-ink/55">{room}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-1">
                <span className="h-3.5 w-3.5 rounded-full" style={{ background: alpha(tint, 0.4) }} />
                <span className="h-1.5 w-6 bg-ink/10" />
              </div>
            </div>

            <div className="flex min-h-0 flex-col justify-between border border-ink/10 bg-[#f6f2e9]">
              <div className="flex items-center justify-between border-b border-ink/10 px-2 py-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-[8px] font-semibold"># general</span>
                  <span className="h-1 w-1 rounded-full" style={{ background: tint }} />
                </div>
                <span className="font-mono text-[5.5px] uppercase tracking-[0.1em] text-ink/35">4 online</span>
              </div>

              <div className="space-y-2 p-2">
                <div className="flex items-start gap-1.5">
                  <span className="mt-0.5 h-3 w-3 shrink-0 rounded-full" style={{ background: alpha(tint, 0.35) }} />
                  <div>
                    <span className="font-mono text-[5px] uppercase tracking-[0.1em] text-ink/35">Mira · 10:42</span>
                    <div className="mt-1 max-w-[85%] border border-ink/10 bg-[#f1ebdf] px-1.5 py-1">
                      <span className="block text-[6px] leading-[1.6] text-ink/65">The empty state is working now. Can we review the board before lunch?</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-row-reverse items-start gap-1.5">
                  <span className="mt-0.5 grid h-3 w-3 shrink-0 place-items-center rounded-full text-[4px] text-paper" style={{ background: tint }}>
                    KY
                  </span>
                  <div>
                    <span className="block text-right font-mono text-[5px] uppercase tracking-[0.1em] text-ink/35">You · 10:44</span>
                    <div className="mt-1 border border-ink/10 px-1.5 py-1" style={{ background: alpha(tint, 0.13) }}>
                      <span className="block text-[6px] leading-[1.6] text-ink/70">Yes — staging is updated. I fixed the reconnect state as well.</span>
                    </div>
                  </div>
                </div>
                <span className="block font-mono text-[5px] text-ink/30">Mira is typing…</span>
              </div>

              <div className="m-2 flex items-center justify-between border border-ink/10 bg-[#faf7f0] px-1.5 py-1">
                <span className="font-mono text-[5.5px] text-ink/30">Write a message</span>
                <span className="h-1.5 w-3 bg-ink/15" />
              </div>
            </div>
          </div>
        )}

        {kind === "restaurant" && (
        <div className="grid h-full grid-cols-2 gap-2">
          <div className="flex min-h-0 flex-col border border-ink/10 bg-[#f6f2e9]">
            <div className="flex items-center justify-between border-b border-ink/10 px-2 py-1.5">
              <span className="text-[8px] font-semibold tracking-tight">Reservations</span>
              <span className="font-mono text-[5px] uppercase tracking-[0.1em] text-ink/35">Tonight</span>
            </div>
            <div className="divide-y divide-ink/10">
              {[
                ["19:00", "4 guests", "Confirmed"],
                ["19:30", "2 guests", "Seated"],
                ["20:15", "6 guests", "Pending"],
              ].map(([time, size, status], i) => (
                <div key={time} className="flex items-center justify-between gap-1 px-2 py-[5px]">
                  <span className="font-mono text-[6px] text-ink/55">{time}</span>
                  <span className="text-[6px] text-ink/70">{size}</span>
                  <span
                    className="border px-1 py-[1px] font-mono text-[4.5px] uppercase tracking-[0.08em]"
                    style={{
                      borderColor: alpha(tint, i === 2 ? 0.5 : 0.25),
                      color: i === 2 ? tint : undefined,
                      background: i === 0 ? alpha(tint, 0.12) : "transparent",
                    }}
                  >
                    {status}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-auto flex items-center justify-between border-t border-ink/10 px-2 py-1.5">
              <span className="font-mono text-[5px] uppercase tracking-[0.1em] text-ink/35">Table plan</span>
              <span className="h-1.5 w-10" style={{ background: alpha(tint, 0.3) }} />
            </div>
          </div>

          <div className="flex min-h-0 flex-col border border-ink/10 bg-[#f4efe5]">
            <div className="flex items-center justify-between border-b border-ink/10 px-2 py-1.5">
              <span className="text-[8px] font-semibold tracking-tight">Orders</span>
              <span className="flex items-center gap-1 font-mono text-[5px] uppercase tracking-[0.1em] text-ink/35">
                <span className="h-1 w-1 rounded-full" style={{ background: tint }} /> Live
              </span>
            </div>
            <div className="space-y-1.5 p-2">
              {[
                ["#248", "2 × Butter chicken", "Preparing"],
                ["#249", "1 × Dal makhani", "Placed"],
              ].map(([id, item, status], i) => (
                <div key={id} className="border border-ink/10 bg-[#faf7f0] p-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[5.5px] text-ink/45">{id}</span>
                    <span
                      className="font-mono text-[4.5px] uppercase tracking-[0.08em]"
                      style={{ color: i === 0 ? tint : "rgba(23,21,18,0.45)" }}
                    >
                      {status}
                    </span>
                  </div>
                  <span className="mt-1 block text-[6px] text-ink/70">{item}</span>
                  <div className="mt-1.5 flex items-center justify-between">
                    <Line w="40%" h={2} />
                    <span className="font-mono text-[5px] text-ink/40">{i === 0 ? "₹720" : "₹380"}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-auto border-t border-ink/10 px-2 py-1.5 text-right font-mono text-[5px] uppercase tracking-[0.1em] text-ink/40">
              Avg 22 min
            </div>
          </div>
        </div>
      )}

      {kind === "cms" && (
          <div className="grid h-full grid-cols-[1.25fr_1fr] gap-2">
            <div className="flex min-h-0 flex-col border border-ink/10 bg-[#f6f2e9]">
              <div className="flex items-center justify-between border-b border-ink/10 px-2 py-1.5">
                <span className="font-mono text-[5.5px] uppercase tracking-[0.12em] text-ink/40">Draft / Untitled</span>
                <span className="px-1.5 py-0.5 text-[5px] font-medium text-paper" style={{ background: tint }}>
                  Publish
                </span>
              </div>
              <div className="space-y-2 p-2">
                <span className="block font-display text-[10px] leading-tight text-ink/80 sm:text-[12px]">On building small things well</span>
                <Line w="100%" h={2} />
                <Line w="92%" h={2} />
                <div className="border border-ink/10 bg-[#ece5d8] p-2">
                  <span className="block h-6 w-full bg-[#ddd4c4]" />
                  <span className="mt-1 block font-mono text-[4.5px] uppercase tracking-[0.1em] text-ink/35">Figure 01 / workspace</span>
                </div>
                <Line w="96%" h={2} />
                <Line w="74%" h={2} />
                <div className="flex items-center gap-1 border-l-2 pl-1.5" style={{ borderColor: tint }}>
                  <span className="block text-[6px] italic text-ink/55">The constraint is the feature.</span>
                </div>
              </div>
            </div>

            <div className="flex min-h-0 flex-col border border-ink/10 bg-[#faf7f0] p-2">
              <span className="font-mono text-[5px] uppercase tracking-[0.12em] text-ink/35">Preview</span>
              <span className="mt-2 block font-display text-[11px] leading-[1.05] text-ink/80">On building small things well</span>
              <span className="mt-1 block font-mono text-[4.5px] uppercase tracking-[0.1em] text-ink/30">Essay / 6 min read</span>
              <div className="mt-2 space-y-1.5">
                <Line w="100%" h={2} />
                <Line w="94%" h={2} />
                <Line w="97%" h={2} />
                <Line w="66%" h={2} />
              </div>
              <div className="mt-auto border-t border-ink/10 pt-1.5 font-mono text-[4.5px] uppercase tracking-[0.1em] text-ink/30">
                Metadata / Open Graph ready
              </div>
            </div>
          </div>
        )}
      </div>

      <span className="pointer-events-none absolute bottom-1.5 right-2 font-mono text-[5px] uppercase tracking-[0.14em] text-ink/25">
        {title || "Project"} / {kind}
      </span>
    </div>
  );
}

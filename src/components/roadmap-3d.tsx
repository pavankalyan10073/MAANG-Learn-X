type RoadmapStep = {
  label: string;
  desc: string;
  from: string;
  to: string;
  glow: string;
};

type RoadmapProject = {
  title: string;
  desc: string;
  tag: string;
  grad: string;
};

export function Roadmap3D({
  title,
  subtitle,
  steps,
  projects,
  compact = false,
}: {
  title?: string;
  subtitle?: string;
  steps: RoadmapStep[];
  projects?: RoadmapProject[];
  compact?: boolean;
}) {
  const cols = compact ? 5 : steps.length > 20 ? 7 : 5;
  const path = compact
    ? "M 70 90 C 260 30, 420 30, 600 90 C 780 150, 960 150, 1130 90 C 1090 240, 920 280, 600 280 C 280 280, 110 320, 70 400 C 220 480, 420 480, 600 420 C 820 360, 1000 380, 1130 450"
    : "M 70 90 C 240 30, 420 30, 600 90 C 780 150, 960 150, 1130 90 C 1090 220, 920 250, 600 250 C 280 250, 110 280, 70 360 C 110 440, 280 470, 600 470 C 920 470, 1090 440, 1130 360 C 1080 500, 860 540, 600 540 C 340 540, 140 520, 70 560";

  return (
    <section className={compact ? "mb-6" : "mb-14"}>
      {title && (
        <div className={compact ? "mb-4" : "mb-8"}>
          <h2 className={`${compact ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"} font-bold mb-2`}>{title}</h2>
          {subtitle && <p className="text-muted-foreground max-w-3xl text-sm sm:text-base">{subtitle}</p>}
        </div>
      )}

      <div className="relative mx-auto max-w-7xl" style={{ perspective: compact ? "1400px" : "1800px" }}>
        <div
          className={`relative rounded-3xl border border-white/60 bg-gradient-to-br from-white/85 via-violet-50/50 to-sky-50/60 backdrop-blur-xl ${compact ? "px-3 py-5 sm:px-5 sm:py-6" : "px-4 py-8 sm:px-8 sm:py-12"} overflow-visible`}
          style={{
            transform: compact ? "rotateX(5deg) rotateZ(-0.2deg)" : "rotateX(6deg) rotateZ(-0.3deg)",
            transformStyle: "preserve-3d",
            boxShadow:
              "0 60px 120px -40px oklch(0.5 0.22 265 / 0.35), 0 25px 50px -25px oklch(0.62 0.19 55 / 0.25), inset 0 1px 0 oklch(1 0 0 / 0.85)",
          }}
        >
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_at_12%_18%,oklch(0.72_0.18_55/0.2),transparent_38%),radial-gradient(ellipse_at_88%_22%,oklch(0.62_0.22_265/0.2),transparent_40%),radial-gradient(ellipse_at_50%_95%,oklch(0.7_0.16_160/0.16),transparent_45%)]" />
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox={compact ? "0 0 1200 520" : "0 0 1200 640"} preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id={`roadMain-${steps.length}-${compact ? "c" : "f"}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="oklch(0.72 0.18 55)" />
                <stop offset="30%" stopColor="oklch(0.62 0.22 265)" />
                <stop offset="60%" stopColor="oklch(0.68 0.18 160)" />
                <stop offset="100%" stopColor="oklch(0.65 0.23 300)" />
              </linearGradient>
              <filter id={`roadGlow-${steps.length}-${compact ? "c" : "f"}`} x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <path d={path} fill="none" stroke="oklch(0.25 0.04 260 / 0.1)" strokeWidth={compact ? 46 : 56} strokeLinecap="round" />
            <path d={path} fill="none" stroke={`url(#roadMain-${steps.length}-${compact ? "c" : "f"})`} strokeWidth={compact ? 26 : 32} strokeLinecap="round" opacity="0.4" filter={`url(#roadGlow-${steps.length}-${compact ? "c" : "f"})`} />
            <path d={path} fill="none" stroke="white" strokeWidth={compact ? 4 : 5} strokeDasharray="22 18" strokeLinecap="round" opacity="0.95" />
          </svg>

          <div
            className={`relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 ${cols >= 7 ? "lg:grid-cols-5 xl:grid-cols-7" : "lg:grid-cols-5"} ${compact ? "gap-x-2 sm:gap-x-3 gap-y-6 sm:gap-y-8 py-2" : "gap-x-3 sm:gap-x-4 gap-y-10 sm:gap-y-14 py-4 sm:py-6"}`}
          >
            {steps.map((step, i) => {
              const row = Math.floor(i / (cols >= 7 ? 7 : 5));
              const offset = row % 2 === 0 ? "sm:translate-y-0" : compact ? "sm:translate-y-4" : "sm:translate-y-8";
              const nodeSize = compact ? "h-10 w-10 sm:h-11 sm:w-11 text-sm" : "h-14 w-14 sm:h-14 sm:w-14 text-base sm:text-lg";
              return (
                <div key={`${step.label}-${i}`} className={`relative flex justify-center ${offset}`}>
                  <div className="group relative flex flex-col items-center text-center w-full max-w-[9.5rem]">
                    <button
                      type="button"
                      className={`relative z-20 flex ${nodeSize} items-center justify-center rounded-full bg-gradient-to-br ${step.from} ${step.to} text-white font-extrabold transition-all duration-300 hover:scale-110 hover:-translate-y-1.5 focus:outline-none`}
                      style={{
                        transform: compact ? "translateZ(30px)" : "translateZ(50px)",
                        boxShadow: `0 18px 32px -12px ${step.glow}, 0 8px 0 oklch(0 0 0 / 0.12), inset 0 2px 8px oklch(1 0 0 / 0.4), inset 0 -4px 8px oklch(0 0 0 / 0.12)`,
                      }}
                      aria-label={`${step.label}: ${step.desc}`}
                    >
                      <span className="drop-shadow">{i + 1}</span>
                    </button>

                    <div className={`mt-2 h-1.5 ${compact ? "w-7" : "w-9"} rounded-full bg-gradient-to-r ${step.from} ${step.to} opacity-80`} />
                    <div className={`mt-1.5 ${compact ? "text-[9px] sm:text-[10px]" : "text-[10px] sm:text-[11px]"} font-extrabold leading-tight text-slate-800 px-0.5`}>
                      {step.label}
                    </div>

                    {!compact && (
                      <div className="pointer-events-none absolute left-1/2 bottom-[calc(100%+6px)] z-50 w-56 -translate-x-1/2 translate-y-2 rounded-2xl border border-white/70 bg-white/96 backdrop-blur-xl px-4 py-3 text-center opacity-0 scale-95 shadow-[0_25px_50px_-20px_oklch(0.2_0.05_260/0.45)] transition-all duration-200 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:scale-100 group-focus-within:translate-y-0">
                        <div className={`mx-auto mb-2 h-1.5 w-12 rounded-full bg-gradient-to-r ${step.from} ${step.to}`} />
                        <div className="text-sm font-extrabold leading-tight text-slate-800">{step.label}</div>
                        <div className="mt-1 text-[11px] leading-snug text-slate-600">{step.desc}</div>
                        <div className="absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border-b border-r border-white/70 bg-white/96" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {!compact && projects && projects.length > 0 && (
        <div className="mt-12">
          <h3 className="text-xl md:text-2xl font-bold mb-2">Capstone Projects</h3>
          <p className="text-muted-foreground mb-5 max-w-3xl">Industry-grade projects to apply the roadmap end-to-end.</p>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {projects.map((p, idx) => (
              <div
                key={p.title}
                className="group relative overflow-hidden rounded-2xl border border-white/60 bg-white/75 backdrop-blur p-4 shadow-[0_10px_30px_-15px_oklch(0.3_0.05_260/0.3)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_oklch(0.5_0.2_265/0.35)]"
              >
                <div className={`absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r ${p.grad}`} />
                <div className="mt-2 mb-2 flex items-center justify-between">
                  <span className={`inline-flex items-center rounded-full bg-gradient-to-r ${p.grad} px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm`}>{p.tag}</span>
                  <span className="text-xs font-bold text-muted-foreground">#{idx + 1}</span>
                </div>
                <div className="text-sm font-extrabold leading-tight mb-1 text-slate-800">{p.title}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

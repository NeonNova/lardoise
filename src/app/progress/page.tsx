import { PHASES, SESSIONS } from "@/lib/curriculum";

export default function ProgressPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-6 pt-20 pb-12">
        <p className="font-body text-xs tracking-widest uppercase text-muted mb-6">Year 1 · 52 Weekends</p>
        <h1 className="font-display text-7xl md:text-8xl italic font-light text-ink leading-none mb-6">
          Progress
        </h1>
        <p className="font-body text-lg text-muted max-w-2xl leading-relaxed">
          The full arc of the year. Each row is one weekend. By the end, you will have cooked
          every dish on this list.
        </p>
      </div>

      {/* Timeline by phase */}
      <div className="max-w-4xl mx-auto px-6 pb-24">
        {PHASES.slice(0, 3).map((phase) => {
          const phaseSessions = SESSIONS.filter(
            (s) => s.phase === phase.number && s.week <= 36
          );
          return (
            <div key={phase.number} className="mb-16">
              {/* Phase header */}
              <div className="flex items-baseline gap-4 mb-6 border-b border-ink/10 pb-4">
                <span className="font-body text-xs tracking-widest uppercase text-muted">
                  Phase {phase.number}
                </span>
                <h2 className="font-display text-4xl italic font-light text-ink">{phase.name}</h2>
                <span className="font-body text-sm text-muted ml-auto">{phase.months}</span>
              </div>

              {/* Week rows */}
              <div className="space-y-0">
                {phaseSessions.map((session) => {
                  if (session.isChallenge && session.challenge) {
                    return (
                      <div
                        key={session.session}
                        className="flex items-center gap-4 py-3 px-4 bg-ink/5 border-l-2 border-accent"
                      >
                        <span className="font-body text-xs tracking-widest uppercase text-muted w-16 shrink-0">
                          Wk {session.week}
                        </span>
                        <span className="font-body text-xs tracking-widest uppercase text-accent">
                          Challenge
                        </span>
                        <span className="font-display italic text-ink text-lg">
                          {session.challenge.anchor}
                        </span>
                      </div>
                    );
                  }
                  return (
                    <div
                      key={session.session}
                      className="flex items-center gap-4 py-3 border-b border-ink/5 hover:bg-paper/50 transition-colors"
                    >
                      <span className="font-body text-xs tracking-widest uppercase text-muted w-16 shrink-0">
                        Wk {session.week}
                      </span>
                      <span className="font-display italic text-ink text-lg flex-1">
                        {session.main?.title ?? "—"}
                      </span>
                      <span className="font-body text-sm text-muted hidden md:block flex-1">
                        {session.main?.technique ?? ""}
                      </span>
                      <span className="font-display italic text-muted text-base hidden md:block">
                        + {session.dessert?.title ?? "—"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Phase 4 — include weeks 25–36 only */}
        {(() => {
          const phase4 = PHASES[3];
          const phase4Sessions = SESSIONS.filter(
            (s) => s.phase === 4 && s.week <= 36
          );
          return (
            <div className="mb-16">
              <div className="flex items-baseline gap-4 mb-6 border-b border-ink/10 pb-4">
                <span className="font-body text-xs tracking-widest uppercase text-muted">
                  Phase 4
                </span>
                <h2 className="font-display text-4xl italic font-light text-ink">{phase4.name}</h2>
                <span className="font-body text-sm text-muted ml-auto">{phase4.months}</span>
              </div>
              <div className="space-y-0">
                {phase4Sessions.map((session) => {
                  if (session.isChallenge && session.challenge) {
                    return (
                      <div
                        key={session.session}
                        className="flex items-center gap-4 py-3 px-4 bg-ink/5 border-l-2 border-accent"
                      >
                        <span className="font-body text-xs tracking-widest uppercase text-muted w-16 shrink-0">
                          Wk {session.week}
                        </span>
                        <span className="font-body text-xs tracking-widest uppercase text-accent">
                          Challenge
                        </span>
                        <span className="font-display italic text-ink text-lg">
                          {session.challenge.anchor}
                        </span>
                      </div>
                    );
                  }
                  return (
                    <div
                      key={session.session}
                      className="flex items-center gap-4 py-3 border-b border-ink/5 hover:bg-paper/50 transition-colors"
                    >
                      <span className="font-body text-xs tracking-widest uppercase text-muted w-16 shrink-0">
                        Wk {session.week}
                      </span>
                      <span className="font-display italic text-ink text-lg flex-1">
                        {session.main?.title ?? "—"}
                      </span>
                      <span className="font-body text-sm text-muted hidden md:block flex-1">
                        {session.main?.technique ?? ""}
                      </span>
                      <span className="font-display italic text-muted text-base hidden md:block">
                        {session.dessert ? `+ ${session.dessert.title}` : ""}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* Open Calendar block */}
        <div className="border border-ink/20 p-8">
          <div className="flex items-baseline gap-4 mb-4">
            <span className="font-body text-xs tracking-widest uppercase text-muted">Weeks 37–52</span>
            <h2 className="font-display text-3xl italic font-light text-ink">Open Calendar</h2>
          </div>
          <p className="font-body text-muted max-w-xl leading-relaxed mb-6">
            The final 16 weekends of Year 1 are unscheduled. Quarterly masterclass with Aditya&apos;s father.
            Monthly challenges rotate: seasonal ingredients, mystery ingredient, no-recipe night,
            comfort food reimagined.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Seasonal Ingredients", "Mystery Ingredient", "No-Recipe Night", "Comfort Reimagined"].map((theme) => (
              <div key={theme} className="border border-ink/10 p-3">
                <span className="font-handwritten text-lg text-accent block">{theme}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

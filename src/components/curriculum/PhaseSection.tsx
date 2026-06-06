import { PhaseInfo } from "@/lib/types";
import { SESSIONS } from "@/lib/curriculum";
import { WeekRow } from "./WeekRow";
import { ChallengeCard } from "./ChallengeCard";

type Props = { phase: PhaseInfo };

export function PhaseSection({ phase }: Props) {
  const sessions = SESSIONS.filter((s) => s.phase === phase.number);

  return (
    <section className="mb-24">
      <div className="max-w-5xl mx-auto px-6 mb-10">
        <div className="flex items-baseline gap-6 mb-3">
          <span className="font-body text-xs tracking-widest uppercase text-muted">
            Phase {phase.number} · {phase.months}
          </span>
        </div>
        <h2 className="font-display text-5xl md:text-6xl italic font-light text-ink leading-none mb-4">
          {phase.name}
        </h2>
        <p className="font-body text-muted max-w-2xl">{phase.goal}</p>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <div className="border-t border-ink/10">
          {sessions.map((session) => {
            if (session.isChallenge && session.challenge) {
              return <ChallengeCard key={session.session} challenge={session.challenge} />;
            }
            return (
              <WeekRow
                key={session.session}
                weekNumber={session.week}
                main={session.main}
                dessert={session.dessert}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

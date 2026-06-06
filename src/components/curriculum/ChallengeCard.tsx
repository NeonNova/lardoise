import { ChallengeWeek } from "@/lib/types";

type Props = { challenge: ChallengeWeek };

export function ChallengeCard({ challenge }: Props) {
  return (
    <div className="col-span-full bg-ink text-paper p-8 my-2">
      <div className="flex items-start justify-between mb-4">
        <span className="font-body text-xs tracking-widest uppercase text-paper/60">
          Week {challenge.week} · Challenge
        </span>
        <span className="font-handwritten text-2xl text-accent">{challenge.anchor}</span>
      </div>
      <h3 className="font-display text-3xl italic font-light text-paper mb-3">{challenge.title}</h3>
      <p className="font-body text-paper/80 text-sm leading-relaxed max-w-2xl mb-4">{challenge.prompt}</p>
      <div className="flex flex-wrap gap-2">
        {challenge.objectives.map((obj, i) => (
          <span key={i} className="font-body text-xs tracking-wide uppercase border border-paper/20 px-2 py-1 text-paper/60">
            {obj}
          </span>
        ))}
      </div>
    </div>
  );
}

import { PHASES } from "@/lib/curriculum";
import { PhaseSection } from "@/components/curriculum/PhaseSection";

export default function CurriculumPage() {
  return (
    <main className="min-h-screen">
      <div className="max-w-5xl mx-auto px-6 pt-20 pb-12">
        <p className="font-body text-xs tracking-widest uppercase text-muted mb-6">The Full Programme</p>
        <h1 className="font-display text-7xl md:text-8xl italic font-light text-ink leading-none mb-6">
          Curriculum
        </h1>
        <p className="font-body text-lg text-muted max-w-2xl leading-relaxed">
          52 weekends. 4 phases. One dish at a time. This is the full year — foundations built,
          systems understood, precision developed, creativity expressed.
        </p>
      </div>

      {PHASES.map((phase) => (
        <PhaseSection key={phase.number} phase={phase} />
      ))}
    </main>
  );
}

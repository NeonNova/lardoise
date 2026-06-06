import Link from "next/link";

type DishInfo = {
  title: string;
  slug: string;
  technique: string;
  cuisine?: string;
};

type Props = {
  weekNumber: number;
  main?: DishInfo;
  dessert?: DishInfo;
};

export function WeekRow({ weekNumber, main, dessert }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-b border-ink/10">
      <div className="p-6 md:border-r border-ink/10">
        <span className="font-body text-xs tracking-widest uppercase text-muted mb-3 block">
          Week {weekNumber} · Main
        </span>
        {main ? (
          <>
            <Link
              href={`/recipes/${main.slug}`}
              className="font-display text-2xl italic text-ink hover:text-accent transition-colors block leading-tight mb-1"
            >
              {main.title}
            </Link>
            <p className="font-body text-sm text-muted">{main.technique}</p>
            {main.cuisine && (
              <span className="font-body text-xs text-muted/60">{main.cuisine}</span>
            )}
          </>
        ) : (
          <span className="font-display text-xl italic text-muted">Open</span>
        )}
      </div>
      <div className="p-6">
        <span className="font-body text-xs tracking-widest uppercase text-muted mb-3 block">
          Week {weekNumber} · Dessert
        </span>
        {dessert ? (
          <>
            <Link
              href={`/recipes/${dessert.slug}`}
              className="font-display text-2xl italic text-ink hover:text-accent transition-colors block leading-tight mb-1"
            >
              {dessert.title}
            </Link>
            <p className="font-body text-sm text-muted">{dessert.technique}</p>
          </>
        ) : (
          <span className="font-display text-xl italic text-muted">—</span>
        )}
      </div>
    </div>
  );
}

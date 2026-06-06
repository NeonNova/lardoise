type Props = { skills: string[]; techniques: string[] };

export function RecipeSkills({ skills, techniques }: Props) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="font-body text-xs tracking-widest uppercase text-muted mb-4">
            Skills Learned
          </h2>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <li
                key={`${i}-${skill}`}
                className="font-body text-sm px-3 py-1 border border-accent/40 text-accent rounded-sm"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-body text-xs tracking-widest uppercase text-muted mb-4">
            Techniques
          </h2>
          <ul className="flex flex-wrap gap-2">
            {techniques.map((technique, i) => (
              <li
                key={`${i}-${technique}`}
                className="font-body text-sm px-3 py-1 border border-ink/20 text-muted rounded-sm"
              >
                {technique}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="max-w-3xl mx-auto px-6 pt-20 pb-16">
        <p className="font-body text-xs tracking-widest uppercase text-muted mb-6">About</p>
        <h1 className="font-display text-7xl md:text-8xl italic font-light text-ink leading-none mb-10">
          L&apos;Ardoise
        </h1>
        <p className="font-display text-2xl italic font-light text-ink/80 leading-relaxed mb-6">
          We are not making carbonara. We are learning emulsions.
        </p>
        <p className="font-body text-lg text-muted leading-relaxed">
          L&apos;Ardoise — French for &ldquo;the chalkboard&rdquo; — is a private culinary curriculum for two
          people in Bangalore. One session per weekend. One major technique per session. 52
          weekends to go from competent home cook to someone who understands what they are doing.
        </p>
      </div>

      {/* Section 1: The Project */}
      <div className="max-w-3xl mx-auto px-6 pb-20 border-b border-ink/10">
        <h2 className="font-display text-5xl italic font-light text-ink mb-8">The Project</h2>
        <div className="space-y-5 font-body text-ink/80 leading-relaxed">
          <p>
            Most people learn to cook by following recipes. A recipe tells you what to do, not why
            you are doing it. After a hundred recipes, you know a hundred dishes. You still don&apos;t
            know how to cook.
          </p>
          <p>
            This project is built on a different premise: every dish is a vehicle for a technique.
            The carbonara is not the point. The point is learning that egg yolks contain fat, and
            fat can emulsify with starchy pasta water to create a sauce without heat — and if you
            understand that, you understand twenty other dishes.
          </p>
          <p>
            The curriculum runs for twelve months: two months building foundations, two months
            learning systems, two months developing precision, six months expressing creativity.
            By the end, the goal is not to cook like a chef. The goal is to cook with understanding.
          </p>
          <p>
            Both cooks touch every component of every dish. There is no sous chef here. If it is
            on the table, both people made it.
          </p>
        </div>
      </div>

      {/* Section 2: The Rules */}
      <div className="max-w-3xl mx-auto px-6 py-20 border-b border-ink/10">
        <h2 className="font-display text-5xl italic font-light text-ink mb-12">The Rules</h2>
        <div className="space-y-10">
          {[
            {
              number: "01",
              rule: "Both people touch every component.",
              explanation:
                "There is no division of labour. If the dish has three components, both cooks work on all three — alternating, swapping, learning side by side. One cook owns the omelette, and the other takes over halfway. This is not efficient. It is the point.",
            },
            {
              number: "02",
              rule: "One major technique per session.",
              explanation:
                "Each session has one thing it is really teaching. The rest is context. Identify the technique before you start cooking, and measure the session by how well you learned it — not by whether the dish was perfect.",
            },
            {
              number: "03",
              rule: "Failure is acceptable. Repeating failure is not.",
              explanation:
                "The soufflé will fall. The carbonara will scramble. The omelette will tear. These are not disasters — they are data. After the session, you write down what happened. Next time, you do something different. That is the entire method.",
            },
            {
              number: "04",
              rule: "Do not optimise for the final dish.",
              explanation:
                "The goal is not a perfect plate. The goal is understanding. If you nail the technique but the dish looks rough, that is a good session. If the dish looks beautiful but you cannot explain why it worked, you have learned nothing.",
            },
          ].map((item) => (
            <div key={item.number} className="flex gap-8">
              <span className="font-handwritten text-4xl text-accent shrink-0 w-12">
                {item.number}
              </span>
              <div>
                <h3 className="font-display text-2xl italic font-light text-ink mb-3">
                  {item.rule}
                </h3>
                <p className="font-body text-muted leading-relaxed">{item.explanation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: The Books */}
      <div className="max-w-3xl mx-auto px-6 py-20 border-b border-ink/10">
        <h2 className="font-display text-5xl italic font-light text-ink mb-12">The Books</h2>
        <div className="space-y-8">
          {[
            {
              title: "Salt, Fat, Acid, Heat",
              author: "Samin Nosrat",
              role: "Essential",
              description:
                "The best single book about how cooking actually works. Not a recipe collection — an explanation of the four elements that govern every savoury dish. Read it before you start. Return to it often.",
            },
            {
              title: "The Food Lab",
              author: "J. Kenji López-Alt",
              role: "Essential",
              description:
                "Every claim tested. Every technique explained from first principles. The roast chicken chapter alone is worth the price. This is the science textbook for the curriculum.",
            },
            {
              title: "On Food and Cooking",
              author: "Harold McGee",
              role: "Reference",
              description:
                "Dense, scientific, extraordinary. When you want to understand why gelatin sets, why fat emulsifies, why browning makes flavour — this is the book you open. Not for bedtime reading. For when you need to know.",
            },
          ].map((book) => (
            <div key={book.title} className="flex gap-6 p-6 bg-paper border border-ink/10">
              <div className="shrink-0 w-1 bg-accent" />
              <div>
                <div className="flex items-baseline gap-3 mb-2">
                  <h3 className="font-display text-2xl italic font-light text-ink">{book.title}</h3>
                  <span className="font-body text-sm text-muted">by {book.author}</span>
                  <span className="font-body text-xs tracking-widest uppercase text-accent ml-auto">
                    {book.role}
                  </span>
                </div>
                <p className="font-body text-muted text-sm leading-relaxed">{book.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 4: The Arc */}
      <div className="max-w-3xl mx-auto px-6 py-20 border-b border-ink/10">
        <h2 className="font-display text-5xl italic font-light text-ink mb-12">The Arc</h2>
        <div className="space-y-8">
          {[
            {
              phase: "Phase 1",
              name: "Foundations",
              months: "Months 1–2",
              description:
                "The basics that underpin everything. Knife skills that create uniformity. Heat control that prevents burning. The Maillard reaction that creates flavour. Emulsions that make sauces. Deep frying. Egg mastery. Eight sessions, eight techniques.",
            },
            {
              phase: "Phase 2",
              name: "Systems",
              months: "Months 3–4",
              description:
                "How techniques combine into systems. Stock as an extraction system. Risotto as a starch management system. Curry as a flavour-balancing system. Dough as a gluten-development system. The focus shifts from individual skills to how they connect.",
            },
            {
              phase: "Phase 3",
              name: "Precision",
              months: "Months 5–6",
              description:
                "Refinement. Delicate proteins that punish inattention. Fermented doughs that require planning. Compound broths built over hours. These are the dishes where technique becomes instinct. They require everything from Phase 1 and Phase 2, applied with control.",
            },
            {
              phase: "Phase 4",
              name: "Creativity",
              months: "Months 7–12",
              description:
                "The open phase. Indian cuisine in depth. A month of global cooking. And then: your own dishes. The curriculum has given you a vocabulary. Now you write your own sentences.",
            },
          ].map((item) => (
            <div key={item.phase} className="grid grid-cols-[auto_1fr] gap-6">
              <div className="text-right">
                <span className="font-body text-xs tracking-widest uppercase text-muted block mb-1">
                  {item.phase}
                </span>
                <span className="font-body text-xs text-muted/60">{item.months}</span>
              </div>
              <div>
                <h3 className="font-display text-2xl italic font-light text-ink mb-2">
                  {item.name}
                </h3>
                <p className="font-body text-muted text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 5: The Kitchen */}
      <div className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="font-display text-5xl italic font-light text-ink mb-8">The Kitchen</h2>
        <p className="font-body text-muted leading-relaxed mb-8">
          We cook in Bangalore. The oven lives at one house, the pressure cooker at another.
          The budget is ₹1,200–1,400 per session — two people, one meal, one dessert, leftovers
          for the next day.
        </p>
        <div className="grid grid-cols-2 gap-4">
          {[
            "Chef's knife",
            "Utility knife",
            "Chopping board",
            "Non-stick pan",
            "Stainless pan",
            "Kadhai",
            "Tava",
            "Pressure cooker",
            "Mixer grinder",
            "Convection oven",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 py-2 border-b border-ink/5">
              <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
              <span className="font-body text-sm text-ink/80">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

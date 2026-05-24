const cards = [
  {
    title: "Graduates & Diploma Holders",
    desc: "Any graduate or diploma holder from West Bengal.",
  },
  {
    title: "Family Income",
    desc: "Annual income should be under ₹8 lakhs.",
  },
  {
    title: "Unemployed Status",
    desc: "Must be unemployed for 180+ days.",
  },
];

export default function Eligibility() {
  return (
    <section className="py-20 text-[var(--text-primary)]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-[var(--accent)] text-sm font-semibold tracking-widest mb-2">
          WHO CAN APPLY?
        </p>

        <h2 className="text-5xl font-black text-[var(--heading)] mb-14">
          Eligibility at a glance
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <div
              key={i}
              className="bg-[var(--card-bg)] rounded-3xl p-8 border border-[var(--card-border)] shadow-sm"
            >
              <h3 className="text-2xl font-bold text-[var(--heading)]">
                {card.title}
              </h3>

              <p className="text-[var(--text-secondary)] mt-4 leading-7">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

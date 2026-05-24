import Button from "../common/Button";

export default function Hero() {
  return (
    <section className="py-20 text-[var(--text-primary)]">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="bg-[var(--accent-soft)] text-[var(--accent)] text-sm px-4 py-2 rounded-full">
            West Bengal State Scheme • 2026
          </span>

          <h1 className="text-6xl font-black text-[var(--heading)] leading-tight mt-6">
            Empowering West Bengal's Youth
          </h1>

          <p className="text-[var(--text-secondary)] text-lg leading-8 mt-6">
            YuvaShakti provides ₹3,000 monthly assistance to unemployed
            graduates and diploma holders.
          </p>

          <div className="flex gap-4 mt-8">
            <Button to="/apply">Apply Now</Button>

            <Button to="/track" primary={false}>
              Track Application
            </Button>
          </div>

          <div className="flex gap-14 mt-10">
            <div>
              <h2 className="text-4xl font-black text-[var(--heading)]">
                ₹3,000
              </h2>

              <p className="text-[var(--text-secondary)]">Monthly</p>
            </div>

            <div>
              <h2 className="text-4xl font-black text-[var(--heading)]">24</h2>

              <p className="text-[var(--text-secondary)]">Months</p>
            </div>

            <div>
              <h2 className="text-4xl font-black text-[var(--heading)]">5L+</h2>

              <p className="text-[var(--text-secondary)]">Beneficiaries</p>
            </div>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}

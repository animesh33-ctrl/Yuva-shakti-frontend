const steps = [
  {
    number: "01",
    title: "Register",
    desc: "Create your account using email or Google in seconds.",
  },
  {
    number: "02",
    title: "Apply",
    desc: "Fill the multi-step form and upload required documents.",
  },
  {
    number: "03",
    title: "Track",
    desc: "Get real-time status updates on your application.",
  },
  {
    number: "04",
    title: "Receive",
    desc: "Get monthly disbursement directly to your bank account.",
  },
];

export default function Process() {
  return (
    <section className="py-20 bg-[var(--section-alt)] text-[var(--text-primary)]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-[var(--accent)] text-sm font-semibold tracking-widest mb-2">
          SIMPLE 4-STEP PROCESS
        </p>

        <h2 className="text-5xl font-black text-[var(--heading)] mb-14">
          How YuvaShakti works
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="text-center">
              <div className="w-20 h-20 rounded-2xl bg-[var(--accent)] text-[var(--accent-text)] flex items-center justify-center font-black text-3xl mb-6 mx-auto">
                {step.number}
              </div>

              <h3 className="text-2xl font-bold text-[var(--heading)] mb-3">
                {step.title}
              </h3>

              <p className="text-[var(--text-secondary)] leading-7">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

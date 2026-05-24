import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const cards = [
  {
    title: "Applications",
    value: "0",
    color: "bg-[var(--accent)]",
  },
  {
    title: "Documents Uploaded",
    value: "0",
    color: "bg-[var(--semantic-danger)]",
  },
  {
    title: "Current Status",
    value: "-",
    color: "bg-[var(--semantic-success)]",
  },
];

export default function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[var(--page-bg)] py-14 text-[var(--text-primary)]">
        <div className="max-w-7xl mx-auto px-6">
          <div>
            <p className="text-[var(--semantic-danger)] uppercase tracking-widest text-sm font-semibold">
              Welcome Back
            </p>

            <h1 className="text-5xl font-black text-[var(--heading)] mt-3">
              Hi, Animesh
            </h1>

            <p className="text-[var(--text-secondary)] mt-4 text-lg">
              Manage your YuvaShakti application and track updates.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {cards.map((card, i) => (
              <div
                key={i}
                className="bg-[var(--card-bg)] rounded-3xl p-8 border border-[var(--card-border)] shadow-sm"
              >
                <div className={`w-14 h-14 rounded-2xl ${card.color}`} />

                <p className="uppercase text-sm tracking-widest text-[var(--text-muted)] mt-6">
                  {card.title}
                </p>

                <h2 className="text-5xl font-black text-[var(--heading)] mt-3">
                  {card.value}
                </h2>
              </div>
            ))}
          </div>

          <div className="bg-[var(--card-bg)] rounded-3xl p-10 mt-10 border border-[var(--card-border)] flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl font-black text-[var(--heading)]">
                No application yet
              </h2>

              <p className="text-[var(--text-secondary)] mt-3">
                Start your YuvaShakti application in minutes.
              </p>
            </div>

            <Link
              to="/apply"
              className="bg-[var(--accent)] text-[var(--accent-text)] px-8 py-4 rounded-2xl font-semibold inline-flex items-center justify-center"
            >
              Start Application
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

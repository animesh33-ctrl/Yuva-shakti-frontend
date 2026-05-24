import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function Track() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[var(--page-bg)] flex items-center justify-center px-6 text-[var(--text-primary)]">
        <div className="bg-[var(--card-bg)] rounded-3xl p-14 text-center max-w-2xl w-full shadow-sm border border-[var(--card-border)]">
          <div className="w-20 h-20 bg-[var(--semantic-warning)] rounded-3xl mx-auto mb-8" />

          <h1 className="text-5xl font-black text-[var(--heading)]">
            No application to track
          </h1>

          <p className="text-[var(--text-secondary)] text-lg mt-6 leading-8">
            You haven't submitted any application yet. Start your YuvaShakti
            journey today.
          </p>

          <button className="mt-10 bg-[var(--accent)] text-[var(--accent-text)] px-8 py-4 rounded-2xl font-semibold">
            Apply Now
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}

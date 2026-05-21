import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function Track() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center px-6">
        <div className="bg-white rounded-3xl p-14 text-center max-w-2xl w-full shadow-sm border border-gray-100">
          <div className="w-20 h-20 bg-yellow-100 rounded-3xl mx-auto mb-8" />

          <h1 className="text-5xl font-black text-[#0F2345]">
            No application to track
          </h1>

          <p className="text-gray-500 text-lg mt-6 leading-8">
            You haven't submitted any application yet. Start your YuvaShakti
            journey today.
          </p>

          <button className="mt-10 bg-[#0F2345] text-white px-8 py-4 rounded-2xl font-semibold">
            Apply Now
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}

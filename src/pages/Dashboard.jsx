import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const cards = [
  {
    title: "Applications",
    value: "0",
    color: "bg-[#0F2345]",
  },
  {
    title: "Documents Uploaded",
    value: "0",
    color: "bg-red-400",
  },
  {
    title: "Current Status",
    value: "-",
    color: "bg-green-400",
  },
];

export default function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F5F7FA] py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div>
            <p className="text-red-400 uppercase tracking-widest text-sm font-semibold">
              Welcome Back
            </p>

            <h1 className="text-5xl font-black text-[#0F2345] mt-3">
              Hi, Animesh
            </h1>

            <p className="text-gray-500 mt-4 text-lg">
              Manage your YuvaShakti application and track updates.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {cards.map((card, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm"
              >
                <div className={`w-14 h-14 rounded-2xl ${card.color}`} />

                <p className="uppercase text-sm tracking-widest text-gray-400 mt-6">
                  {card.title}
                </p>

                <h2 className="text-5xl font-black text-[#0F2345] mt-3">
                  {card.value}
                </h2>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-10 mt-10 border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl font-black text-[#0F2345]">
                No application yet
              </h2>

              <p className="text-gray-500 mt-3">
                Start your YuvaShakti application in minutes.
              </p>
            </div>

            <Link
              to="/apply"
              className="bg-[#0F2345] text-white px-8 py-4 rounded-2xl font-semibold inline-flex items-center justify-center"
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

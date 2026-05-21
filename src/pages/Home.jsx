import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/home/Hero";
import Eligibility from "../components/home/Eligibility";
import Process from "../components/home/Process";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Eligibility />

      <Process />

      <Footer />
    </>
  );
}

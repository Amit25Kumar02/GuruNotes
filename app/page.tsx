import Hero from "./components/Hero/Hero";
import TrustStrip from "./components/TrustStrip/TrustStrip";
import Features from "./components/Features/Features";
import HowItWorks from "./components/HowItWorks/HowItWorks";
import AppShowcase from "./components/AppShowcase/AppShowcase";
import ExamsGrid from "./components/ExamsGrid/ExamsGrid";
import Testimonials from "./components/Testimonials/Testimonials";
import Pricing from "./components/Pricing/Pricing";
import FAQ from "./components/FAQ/FilledCheck";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Navbar />
      <section id="hero"><Hero /></section>
      <section id="trust"><TrustStrip /></section>
      <section id="exams"><ExamsGrid /></section>
      <section id="howItWorks"><HowItWorks /></section>
      <section id="features"><Features /></section>
      <section id="appShowcase"><AppShowcase /></section>
      <section id="testimonials"><Testimonials /></section>
      <section id="pricing"><Pricing /></section>
      <section id="faqs"><FAQ /></section>
      <section id="contact"><Footer /></section>
    </main>
  );
}

import Navbar from "@/components/Navbar";
import TrustedBy from "@/components/TrustedBy";
import About from "@/components/About";
import Services from "@/components/Services";
import Fleet from "@/components/Fleet";
import Process from "@/components/Process";
import WhyChooseUs from "@/components/WhyChooseUs";
import Stats from "@/components/Stats";
import Coverage from "@/components/Coverage";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import WhatsAppButton from "@/components/WhatsAppButton";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustedBy />
      <About />
      <Services />
      <Fleet />
      <Process />
      <WhyChooseUs />
      <Stats />
      <Coverage />
      <Testimonials />
      <FAQ />
      <Contact />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
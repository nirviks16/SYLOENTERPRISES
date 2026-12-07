import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Work from "@/components/Work";
import About from "@/components/About";
import Founder from "@/components/Founder";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Background } from "@/components/motion";

export default function Home() {
  return (
    <>
      <Background />
      <div className="relative z-10">
        <Hero />
        <Products />
        <Work />
        <About />
        <Founder />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

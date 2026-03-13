import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LiquidBackground from "@/components/LiquidBackground";

export const metadata = {
  title: "Hari Krishnan | Full Stack Developer & AI Enthusiast",
  description: "Portfolio of Hari Krishnan, building intelligent web applications, AI-powered systems, and scalable full-stack platforms.",
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full mx-auto relative">
      <LiquidBackground />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}

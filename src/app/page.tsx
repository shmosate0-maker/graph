import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import GraphicDesignIntro from "@/components/GraphicDesignIntro";
import WorkSections from "@/components/WorkSections";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <AboutMe />
      <GraphicDesignIntro />
      <WorkSections />
      <Contact />
    </main>
  );
}


import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";
import { Navigation } from "@/components/Navigation";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#082233] text-white">
      <Navigation />
      <Hero />
      <Services />
      <Projects />
      <Pricing />
      <FAQ />
      <Contact />
    </div>
  );
};

export default Index;

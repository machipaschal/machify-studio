import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

const staticText = (
       <>
          <div> <span className="text-gray-200">We Build </span> 
          Extraordinary</div>
        </>
);
const cyclableTexts = [
  "Web Applications",
  "Websites",
  "User Experiences",
  "MVP In Weeks!"
];

const trustedLogos = [
  { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" },
  { name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
  { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
  { name: "Meta", logo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" },
  { name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
  { name: "Spotify", logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg" },
  { name: "Adobe", logo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Adobe_Systems_logo_and_wordmark.svg" }
];

export const Hero = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedCyclableText, setDisplayedCyclableText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [charIndex, setCharIndex] = useState(0);
  const currentMonth = new Date().toLocaleString('en-US', {month: 'long'});
  useEffect(() => {
    const currentText = cyclableTexts[currentTextIndex];
    
    if (isTyping) {
      if (charIndex < currentText.length) {
        const timeout = setTimeout(() => {
          setDisplayedCyclableText(prev => prev + currentText[charIndex]);
          setCharIndex(prev => prev + 1);
        }, 100);
        return () => clearTimeout(timeout);
      } else {
        // Finished typing, wait before starting to delete
        const timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      // Deleting
      if (displayedCyclableText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayedCyclableText(prev => prev.slice(0, -1));
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        // Finished deleting, move to next text
        setCurrentTextIndex(prev => (prev + 1) % cyclableTexts.length);
        setIsTyping(true);
        setCharIndex(0);
      }
    }
  }, [currentTextIndex, displayedCyclableText, isTyping, charIndex]);

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 sm:px-8 relative overflow-hidden pt-20">
      {/* Noisy background tex
          ture */}
      <div className="absolute inset-0 bg-[#082233]" />
      <div 
        className="absolute inset-0 opacity-20" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px'
        }}
      />
      
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#8AD30B]/20 via-[#082233] to-[#8AD30B]/10" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10 flex-1 flex items-center">
        <div className="w-full">
          <div className="inline-flex items-center gap-2 px-4 py-2 mt-5 rounded-full border border-[#8AD30B]/30 bg-[#8AD30B]/10 backdrop-blur-sm mb-8">
            <div className="w-2 h-2 bg-[#8AD30B] rounded-full animate-[advancedPulse_1.5s_ease-in-out_infinite]" />
            <span className="text-sm font-poppins text-gray-300">
              Still taking orders in {currentMonth}
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-3xl lg:text-7xl font-bold font-poppins mb-3 leading-tight min-h-[200px] flex items-center justify-center">
            <span className="bg-gradient-to-r from-[#8AD30B] to-[#8AD30B]/70 bg-clip-text text-transparent">
              {staticText} 
              <span className="text-gray-200">
              {displayedCyclableText}</span>
              <span className="animate-pulse">|</span>
            </span>
          </h1>
          <p className="text-base font-geist text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            We help small businesses and startups launch stunning, scalable websites that win trust and drive results—without the tech headache.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-[#8AD30B] text-[#082233] hover:bg-[#8AD30B]/90 group">
              Start Your Project
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="border-[#8AD30B] text-[#8AD30B] bg-transparent hover:bg-[#8AD30B] hover:text-[#082233]">
              View Our Work
            </Button>
          </div>
        </div>
      </div>
      
      {/* Trusted Brands Scrolling Section */}
      <div className="relative z-10 mt-16 mb-8">
        <p className="text-center text-gray-400 text-sm mb-6">Trusted by leading companies</p>
        <div className="overflow-hidden">
          <div className="flex animate-scroll-rtl whitespace-nowrap">
            {[...trustedLogos, ...trustedLogos].map((brand, index) => (
              <div
                key={index}
                className="inline-flex items-center justify-center mx-8 min-w-max"
              >
                <img 
                  src={brand.logo} 
                  alt={brand.name}
                  className="h-8 w-auto filter brightness-0 invert opacity-60 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-1/4 left-10 w-2 h-2 bg-[#8AD30B] rounded-full animate-pulse" />
      <div className="absolute top-1/3 right-20 w-1 h-1 bg-[#8AD30B]/70 rounded-full animate-pulse delay-300" />
      <div className="absolute bottom-1/4 left-1/4 w-1.5 h-1.5 bg-[#8AD30B]/50 rounded-full animate-pulse delay-700" />
    </section>
  );
};

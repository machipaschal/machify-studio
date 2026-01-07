
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowBigRight, ArrowUpRight, ArrowDown01Icon, Menu, X } from "lucide-react";

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] max-w-6xl">
      <div className="bg-[#082233]/80 backdrop-blur-md border border-white/10 rounded-full px-6 sm:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="w-24">
            <img
              src="/machify logo nn.svg"
              className="img-fluid rounded-top"
              alt=""
            />
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="hover:text-[#8AD30B] transition-colors">Services</a>
            <a href="#work" className="hover:text-[#8AD30B] transition-colors">Work</a>
            <a href="#pricing" className="hover:text-[#8AD30B] transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-[#8AD30B] transition-colors">FAQ</a>
            <Button variant="outline" className="border-none rounded-full bg-[#8AD30B] text-[#082233] hover:bg-[#fff] hover:text-[#082233]">
              Let's talk <ArrowUpRight></ArrowUpRight>
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-white/10 rounded-b-2xl">
           <div className="bg-[#082233]/80 backdrop-blur-md border border-white/10  px-6 sm:px-8">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#services" className="block px-3 py-2 hover:text-[#8AD30B]">Services</a>
              <a href="#work" className="block px-3 py-2 hover:text-[#8AD30B]">Work</a>
              <a href="#pricing" className="block px-3 py-2 hover:text-[#8AD30B]">Pricing</a>
              <a href="#faq" className="block px-3 py-2 hover:text-[#8AD30B]">FAQ</a>
              <Button variant="outline" className="w-full mt-4 border-[#8AD30B] text-[#082233] bg-[#8AD30B] hover:bg-[#fff] hover:text-[#082233]">
                Let's talk <ArrowUpRight></ArrowUpRight>
              </Button>
            </div>
            </div>
          </div>
        )}
      
    </nav>
  );
};

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Calendar } from "lucide-react";
import logoPath from "@assets/IMG-20250628-WA0000_1752293463690.png";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigationItems = [
    { href: "#home", label: "Home" },
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#testimonials", label: "Reviews" },
    { href: "#contact", label: "Contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToContact = () => {
    scrollToSection("#contact");
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? "bg-white/95 backdrop-blur-sm shadow-md" : "bg-white"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 flex items-center justify-center">
              <img 
                src={logoPath} 
                alt="Dental Care by Dr. Pradeep Logo" 
                className="w-12 h-12 object-contain"
                onError={(e) => {
                  // Fallback to emoji if logo fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const fallback = target.parentElement;
                  if (fallback) {
                    fallback.innerHTML = '<div class="w-12 h-12 bg-medical-blue rounded-full flex items-center justify-center"><span class="text-white text-xl">🦷</span></div>';
                  }
                }}
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Dental Care by Dr. Pradeep</h1>
              <p className="text-sm text-slate-600">Your Smile, Our Priority</p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-slate-700 hover:text-medical-blue font-medium transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>
          
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-slate-600">Call Now</p>
              <p className="font-semibold text-medical-blue">076 71 41 696</p>
            </div>
            <Button onClick={scrollToContact} className="bg-medical-blue text-white hover:bg-blue-700">
              <Calendar className="w-4 h-4 mr-2" />
              Book Appointment
            </Button>
          </div>
          
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col space-y-4 mt-8">
                {navigationItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className="text-left text-slate-700 hover:text-medical-blue font-medium transition-colors py-2"
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-4 border-t">
                  <div className="text-center mb-4">
                    <p className="text-sm text-slate-600">Call Now</p>
                    <p className="font-semibold text-medical-blue">076 71 41 696</p>
                  </div>
                  <Button onClick={scrollToContact} className="w-full bg-medical-blue text-white hover:bg-blue-700">
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Appointment
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

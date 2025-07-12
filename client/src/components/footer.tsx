import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Linkedin, Youtube, Phone, Mail, MapPin } from "lucide-react";
import logoPath from "@assets/IMG-20250628-WA0000_1752293463690.png";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" }
];

const contactInfo = [
  {
    icon: Phone,
    text: "076 71 41 696"
  },
  {
    icon: MapPin,
    text: "97A, Kandy Road, Matale\n(In front of District General Hospital, Matale)"
  }
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" }
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-slate-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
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
                <h3 className="text-xl font-bold">Dental Care by Dr. Pradeep</h3>
                <p className="text-slate-300">Your Smile, Our Priority</p>
              </div>
            </div>
            <p className="text-slate-300 leading-relaxed mb-6">
              Providing comprehensive dental care with advanced technology and compassionate service. 
              We're committed to helping you achieve optimal oral health and a beautiful smile.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="icon"
                  className="w-10 h-10 bg-medical-blue rounded-full hover:bg-blue-700 transition-colors"
                  asChild
                >
                  <a href={social.href} aria-label={social.label}>
                    <social.icon className="w-5 h-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-slate-300 hover:text-white transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <ul className="space-y-3">
              {contactInfo.map((info, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <info.icon className="w-5 h-5 text-medical-blue mt-1 flex-shrink-0" />
                  <span className="text-slate-300 whitespace-pre-line">{info.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-700 mt-12 pt-8 text-center">
          <p className="text-slate-400">
            © 2024 Dental Care by Dr. Pradeep. All rights reserved. | 
            <button className="hover:text-white transition-colors ml-1">Privacy Policy</button> | 
            <button className="hover:text-white transition-colors ml-1">Terms of Service</button>
          </p>
        </div>
      </div>
    </footer>
  );
}

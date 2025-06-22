import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Smile, 
  Wrench, 
  Heart, 
  Users, 
  Baby,
  Torus
} from "lucide-react";

const services = [
  {
    id: 1,
    name: "General Dentistry",
    description: "Complete oral health care including cleanings, fillings, and preventive treatments to maintain your dental health.",
    icon: Torus,
    color: "bg-medical-blue"
  },
  {
    id: 2,
    name: "Cosmetic Dentistry",
    description: "Transform your smile with veneers, whitening, and aesthetic treatments for a confident, beautiful appearance.",
    icon: Smile,
    color: "bg-medical-teal"
  },
  {
    id: 3,
    name: "Dental Implants",
    description: "Permanent tooth replacement solutions using advanced implant technology for natural-looking results.",
    icon: Wrench,
    color: "bg-medical-blue"
  },
  {
    id: 4,
    name: "Orthodontics",
    description: "Straighten your teeth with traditional braces or clear aligners for improved function and aesthetics.",
    icon: Heart,
    color: "bg-medical-teal"
  },
  {
    id: 5,
    name: "Oral Surgery",
    description: "Advanced surgical procedures including extractions and corrective treatments performed with precision.",
    icon: Users,
    color: "bg-medical-blue"
  },
  {
    id: 6,
    name: "Pediatric Dentistry",
    description: "Specialized dental care for children in a comfortable, child-friendly environment with gentle techniques.",
    icon: Baby,
    color: "bg-medical-teal"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Comprehensive Dental Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            From routine cleanings to advanced procedures, we provide complete dental care using the latest technology and techniques.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.id} className="bg-medical-light hover:shadow-lg transition-shadow group cursor-pointer">
              <CardContent className="p-8">
                <div className={`w-16 h-16 ${service.color} rounded-full flex items-center justify-center mb-6`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4">{service.name}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <Button 
                  variant="ghost" 
                  className="text-medical-blue hover:text-blue-700 p-0 h-auto font-medium group-hover:translate-x-1 transition-transform"
                >
                  Learn More 
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

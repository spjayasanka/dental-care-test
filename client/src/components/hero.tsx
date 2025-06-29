import { Button } from "@/components/ui/button";
import { Calendar, Eye, Shield, Star } from "lucide-react";

export default function Hero() {
  const scrollToServices = () => {
    const element = document.querySelector("#services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="relative bg-gradient-to-br from-medical-light to-white py-20 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 leading-tight">
                Your Smile Deserves <span className="text-medical-blue">Expert Care</span>
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed">
                Experience comprehensive dental care with Dr. Pradeep's advanced techniques and compassionate approach. We're committed to your oral health and beautiful smile.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToContact} 
                className="bg-medical-blue text-white px-8 py-4 text-lg hover:bg-blue-700 h-auto"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Appointment
              </Button>
              <Button 
                onClick={scrollToServices}
                variant="outline" 
                className="border-2 border-medical-blue text-medical-blue px-8 py-4 text-lg hover:bg-medical-blue hover:text-white h-auto"
              >
                <Eye className="w-5 h-5 mr-2" />
                View Services
              </Button>
            </div>
            
            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-medical-blue">10+</p>
                <p className="text-sm text-slate-600">Years Experience</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-medical-blue">5000+</p>
                <p className="text-sm text-slate-600">Happy Patients</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-medical-blue">4.9★</p>
                <p className="text-sm text-slate-600">Patient Rating</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern dental clinic interior" 
              className="rounded-2xl shadow-2xl w-full h-auto" 
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800">Safe & Sterile</p>
                  <p className="text-sm text-slate-600">Advanced Sterilization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

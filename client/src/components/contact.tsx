import { Card, CardContent } from "@/components/ui/card";
import AppointmentForm from "@/components/appointment-form";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Map
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: "123 Medical Plaza, Near City Hospital\nMumbai, Maharashtra 400001",
    color: "bg-medical-blue"
  },
  {
    icon: Phone,
    title: "Phone",
    content: "+91 98765 43210\n+91 22 1234 5678",
    color: "bg-medical-teal"
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@drpradeepdentalcare.com\nappointments@drpradeepdentalcare.com",
    color: "bg-medical-blue"
  },
  {
    icon: Clock,
    title: "Working Hours",
    content: "Monday - Friday: 9:00 AM - 7:00 PM\nSaturday: 9:00 AM - 5:00 PM\nSunday: Closed",
    color: "bg-medical-teal"
  }
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Schedule Your Appointment
          </h2>
          <p className="text-xl text-slate-600">
            Ready to improve your smile? Get in touch with us today!
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          <AppointmentForm />
          
          <div className="space-y-8">
            <Card className="bg-slate-50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-slate-800 mb-6">Clinic Information</h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className={`w-12 h-12 ${info.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-1">{info.title}</h4>
                        <p className="text-slate-600 whitespace-pre-line">{info.content}</p>
                        {info.title === "Working Hours" && (
                          <p className="text-sm text-medical-blue mt-2">Emergency services available 24/7</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Equipment showcase */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                  alt="Advanced dental X-ray equipment" 
                  className="rounded-lg shadow-lg w-full h-24 object-cover mb-2" 
                />
                <h4 className="text-sm font-semibold text-slate-800">Digital X-Ray</h4>
              </div>
              
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                  alt="Modern dental chair with equipment" 
                  className="rounded-lg shadow-lg w-full h-24 object-cover mb-2" 
                />
                <h4 className="text-sm font-semibold text-slate-800">Laser Dentistry</h4>
              </div>
              
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                  alt="Professional dental instruments" 
                  className="rounded-lg shadow-lg w-full h-24 object-cover mb-2" 
                />
                <h4 className="text-sm font-semibold text-slate-800">3D Imaging</h4>
              </div>
            </div>
            
            {/* Map placeholder */}
            <Card className="bg-slate-200">
              <CardContent className="h-64 flex items-center justify-center">
                <div className="text-center">
                  <Map className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600 font-medium">Interactive Map</p>
                  <p className="text-sm text-slate-500">123 Medical Plaza, Mumbai</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Card, CardContent } from "@/components/ui/card";
import { 
  GraduationCap, 
  Award, 
  Users, 
  Clock, 
  Shield, 
  Heart, 
  Star, 
  IdCard 
} from "lucide-react";

const qualifications = [
  {
    icon: GraduationCap,
    text: "BDS from Prestigious Dental College"
  },
  {
    icon: IdCard,
    text: "MDS in Oral & Maxillofacial Surgery"
  },
  {
    icon: Award,
    text: "Advanced Implantology Certification"
  },
  {
    icon: Users,
    text: "Member of Indian Dental Association"
  }
];

const features = [
  {
    icon: Clock,
    title: "Flexible Hours",
    color: "bg-medical-blue/10"
  },
  {
    icon: Shield,
    title: "Safe Procedures",
    color: "bg-medical-blue/10"
  },
  {
    icon: Heart,
    title: "Gentle Care",
    color: "bg-medical-blue/10"
  },
  {
    icon: Star,
    title: "Top Rated",
    color: "bg-medical-blue/10"
  }
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-medical-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">
                Meet Dr. Pradeep
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                With over 15 years of experience in comprehensive dental care, Dr. Pradeep is committed to providing exceptional treatment using the latest advances in dentistry. His gentle approach and attention to detail ensure every patient receives personalized, comfortable care.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Dr. Pradeep believes in preventive care and patient education, working closely with each individual to achieve optimal oral health and beautiful smiles that last a lifetime.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-800">Qualifications & Certifications</h3>
              <div className="space-y-3">
                {qualifications.map((qualification, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <qualification.icon className="w-5 h-5 text-medical-blue" />
                    <span className="text-slate-700">{qualification.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=750" 
              alt="Dr. Pradeep - Professional Dentist" 
              className="rounded-2xl shadow-xl w-full h-auto" 
            />
            
            <Card className="bg-white shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-slate-800 mb-4">Why Choose Dr. Pradeep's Dental Care?</h3>
                <div className="grid grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <div key={index} className="text-center">
                      <div className={`w-12 h-12 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                        <feature.icon className="w-6 h-6 text-medical-blue" />
                      </div>
                      <p className="text-sm font-medium text-slate-800">{feature.title}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

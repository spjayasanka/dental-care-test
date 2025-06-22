import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Shweta Mehta",
    location: "Mumbai",
    initials: "SM",
    rating: 5,
    review: "Dr. Pradeep and his team provided excellent care during my dental implant procedure. The entire process was comfortable and the results exceeded my expectations. Highly recommended!"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    location: "Delhi",
    initials: "RK",
    rating: 5,
    review: "Amazing experience! The clinic is very clean and modern. Dr. Pradeep explained everything clearly and made me feel comfortable throughout my treatment. Best dentist in the area!"
  },
  {
    id: 3,
    name: "Anita Patel",
    location: "Pune",
    initials: "AP",
    rating: 5,
    review: "Professional service and caring staff. My daughter was nervous about her first dental visit, but Dr. Pradeep was so gentle and patient. We'll definitely be coming back!"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-medical-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            What Our Patients Say
          </h2>
          <p className="text-xl text-slate-600">
            Real experiences from satisfied patients who trust us with their dental care.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-white shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <span className="ml-2 text-slate-600 text-sm">5.0</span>
                </div>
                <p className="text-slate-700 mb-6 italic leading-relaxed">
                  "{testimonial.review}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-medical-blue rounded-full flex items-center justify-center text-white font-semibold">
                    <span>{testimonial.initials}</span>
                  </div>
                  <div className="ml-4">
                    <p className="font-semibold text-slate-800">{testimonial.name}</p>
                    <p className="text-slate-600 text-sm">{testimonial.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

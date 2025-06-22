import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Lakshan Mihindukulasooriya",
    location: "Patient",
    initials: "LM",
    rating: 5,
    review: "I recently visited Dental Care by Dr. Pradeep for my dental treatment, and I couldn't be more pleased with the service I received. Dr. Pradeep is truly a remarkable professional—his expertise, attention to detail, and calm, reassuring demeanor made the entire experience comfortable and stress-free."
  },
  {
    id: 2,
    name: "Sankalpani Wijayarathne",
    location: "Patient",
    initials: "SW",
    rating: 5,
    review: "Dr. Pradeep was professional, gentle, and took the time to explain everything clearly. What really stood out was the aftercare — they followed up with me to ensure I was healing well and answered all my questions. It's clear they genuinely care about their patients."
  },
  {
    id: 3,
    name: "Lakshani Rajapaksha",
    location: "Patient",
    initials: "LR",
    rating: 5,
    review: "I highly recommend Dr. Pradeep. From the moment I walked into the office, I was greeted with warmth and professionalism. Dr. Pradeep took the time to thoroughly explain my treatment options and made sure I was comfortable throughout the entire process."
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

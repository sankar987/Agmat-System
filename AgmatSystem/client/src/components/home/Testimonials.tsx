import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Priya Lakshmi",
    role: "Anganwadi Worker, Chennai",
    quote: "AGMAT has completely transformed how we track children's growth and attendance. The digital system saves time and helps us identify children who need special attention much faster.",
    initials: "PL"
  },
  {
    name: "Dr. Rajesh Kumar",
    role: "Health Officer, Coimbatore",
    quote: "The medical tracking module has significantly improved our ability to ensure all children receive timely vaccinations. The analytics help us identify health trends across different regions.",
    initials: "RK"
  },
  {
    name: "Lakshmi Narayanan",
    role: "District Program Officer, Madurai",
    quote: "The real-time analytics have revolutionized our decision-making process. We can now allocate resources more effectively and provide targeted support where it's needed most.",
    initials: "LN"
  }
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-neutral-800 mb-4">Impact Stories</h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
            Hear from the people who are using AGMAT to transform early childhood care.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-neutral-100">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Avatar className="h-12 w-12 mr-4">
                    <AvatarFallback className="bg-primary text-white">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-neutral-800">{testimonial.name}</h4>
                    <p className="text-neutral-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-neutral-700 italic">{testimonial.quote}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

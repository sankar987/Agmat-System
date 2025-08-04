import {
  Users,
  Stethoscope,
  Utensils,
  ClipboardCheck,
  UserCheck,
  BarChart,
  ChevronRight
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "Child Growth Monitoring",
    description: "Track height, weight, and overall development of each child with detailed analytics and growth charts.",
    icon: Users,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Health & Medical Tracking",
    description: "Record vaccinations, health check-ups, and medical interventions for comprehensive healthcare management.",
    icon: Stethoscope,
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    title: "Nutrition Management",
    description: "Plan and monitor nutritional programs, track food stock inventory, and manage government supplies efficiently.",
    icon: Utensils,
    color: "bg-amber-50 text-amber-600"
  },
  {
    title: "Attendance Tracking",
    description: "Record daily attendance digitally and generate reports to monitor participation and engagement.",
    icon: ClipboardCheck,
    color: "bg-indigo-50 text-indigo-600"
  },
  {
    title: "Staff Management",
    description: "Manage Anganwadi workers, their schedules, responsibilities, and performance metrics in one place.",
    icon: UserCheck,
    color: "bg-purple-50 text-purple-600"
  },
  {
    title: "Real-time Analytics",
    description: "Visualize data with Power BI integration for actionable insights and better decision making.",
    icon: BarChart,
    color: "bg-rose-50 text-rose-600"
  }
];

export default function Features() {
  return (
    <section id="about" className="py-20 bg-white relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-br from-blue-50 to-transparent rounded-bl-full opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-blue-50 to-transparent rounded-tr-full opacity-60"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="px-3 py-1 text-sm font-semibold rounded-full bg-blue-100 text-blue-700 inline-block mb-4">
            FEATURES
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-primary">
              Empowering Child Development
            </span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
            Our comprehensive monitoring system ensures every child receives the care, nutrition, and attention they deserve
            through a data-driven approach.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-white border border-neutral-200 hover:shadow-xl transition-all duration-300 hover:translate-y-[-5px] overflow-hidden group"
            >
              <CardContent className="p-6">
                <div className={`${feature.color} rounded-lg p-3 inline-block mb-5`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-800 mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 mb-5">
                  {feature.description}
                </p>
                <Button 
                  variant="ghost" 
                  className="text-primary hover:text-primary-dark hover:bg-primary-50 p-0 h-auto font-medium group-hover:translate-x-1 transition-transform"
                >
                  Learn more <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-neutral-600 mb-6 max-w-2xl mx-auto">
            Join thousands of Anganwadi centers across Tamil Nadu that are already using AGMAT to transform early childhood education.
          </p>
          <Button className="bg-primary hover:bg-primary-dark text-white font-medium px-8 py-6 h-auto rounded-lg shadow-lg hover:shadow-xl transition-all">
            Request a Demo
          </Button>
        </div>
      </div>
    </section>
  );
}

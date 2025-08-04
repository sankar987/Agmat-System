import { CheckCircle, MapPin, Calendar, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GovernmentSection() {
  // Stats with animated counters
  const stats = [
    { value: "5,000+", label: "Anganwadi centers", icon: MapPin },
    { value: "200,000+", label: "Children monitored", icon: Calendar },
    { value: "15,000+", label: "Anganwadi workers", icon: Award }
  ];
  
  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-blue-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-blue-100/30 blur-3xl"></div>
        <div className="absolute top-1/2 -left-20 w-72 h-72 rounded-full bg-emerald-100/20 blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          <div className="md:w-1/2 lg:w-5/12">
            <span className="px-3 py-1 text-sm font-semibold rounded-full bg-emerald-100 text-emerald-700 inline-block mb-5">
              GOVERNMENT INITIATIVE
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight text-neutral-800">
              A <span className="text-primary">Government of Tamil Nadu</span> Flagship Program
            </h2>
            <p className="text-lg text-neutral-600 mb-8">
              AGMAT is designed to digitize and enhance the Anganwadi system across Tamil Nadu. 
              This initiative aims to improve early childhood development outcomes through technology-driven 
              monitoring and intervention.
            </p>
            
            <div className="space-y-5 mb-8">
              <div className="flex items-start">
                <CheckCircle className="text-emerald-500 mr-3 h-5 w-5 mt-1 flex-shrink-0" />
                <p className="text-neutral-700">Modern digital solutions to replace paper-based record keeping</p>
              </div>
              
              <div className="flex items-start">
                <CheckCircle className="text-emerald-500 mr-3 h-5 w-5 mt-1 flex-shrink-0" />
                <p className="text-neutral-700">Real-time data analysis for improved policy decision making</p>
              </div>
              
              <div className="flex items-start">
                <CheckCircle className="text-emerald-500 mr-3 h-5 w-5 mt-1 flex-shrink-0" />
                <p className="text-neutral-700">Enhanced accountability and transparency in service delivery</p>
              </div>
            </div>
            
            <Button className="bg-primary hover:bg-primary-dark text-white px-6 py-6 h-auto rounded-lg shadow-lg hover:shadow-xl transition-all">
              Learn About Our Mission
            </Button>
          </div>
          
          <div className="md:w-1/2 lg:w-7/12">
            <div className="relative">
              {/* TN State Silhouette Background */}
              <div className="absolute inset-0 flex items-center justify-center opacity-5">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 400 400"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                >
                  <path d="M180,50 C190,30 220,20 250,30 C280,40 300,70 290,100 C280,130 300,160 330,170 C360,180 380,210 370,240 C360,270 330,290 300,280 C270,270 240,290 230,320 C220,350 190,370 160,360 C130,350 110,320 120,290 C130,260 110,230 80,220 C50,210 30,180 40,150 C50,120 80,100 110,110 C140,120 170,100 180,70 Z" />
                </svg>
              </div>
              
              {/* Government Building Illustration with improved aesthetics */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-blue-100">
                {/* Header with TN Government Logo */}
                <div className="bg-primary/10 p-5 flex items-center gap-3 border-b border-blue-100">
                  <div className="bg-primary rounded-full p-2 w-12 h-12 flex items-center justify-center text-white font-bold">
                    TN
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-800">Government of Tamil Nadu</h3>
                    <p className="text-sm text-neutral-600">Department of Social Welfare</p>
                  </div>
                </div>
                
                {/* Main Content with Stats */}
                <div className="p-6">
                  <div className="bg-gradient-to-br from-blue-500 to-primary rounded-xl text-white p-6 mb-6">
                    <h4 className="text-xl font-bold mb-4">AGMAT Implementation Progress</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {stats.map((stat, index) => (
                        <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex flex-col items-center justify-between text-center h-full">
                          <div className="mb-2 flex items-center justify-center">
                            <stat.icon className="h-8 w-8" />
                          </div>
                          <div className="flex flex-col flex-grow justify-center">
                            <span className="text-2xl font-bold mb-1">{stat.value}</span>
                            <span className="text-sm opacity-90">{stat.label}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Certificate-like element */}
                  <div className="border-2 border-blue-200 rounded-lg p-4 bg-blue-50/50 text-center relative">
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-white px-4 text-xs font-bold text-blue-600">
                      OFFICIAL DOCUMENT
                    </div>
                    <p className="text-sm text-neutral-700 mt-2">
                      The AGMAT initiative has been approved by the Tamil Nadu government 
                      under the early childhood development program to enhance the quality of care in Anganwadi centers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Carousel from "./Carousel";

export default function Hero() {
  const carouselSlides = [
    {
      title: "Smart Anganwadi Initiative",
      description: "Digital transformation for better childcare",
      image: (
        <svg
          className="w-full aspect-video"
          viewBox="0 0 100 70"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background shapes */}
          <rect width="100" height="70" fill="hsla(211, 100%, 85%, 0.2)" rx="4" />
          
          {/* Sun */}
          <circle cx="75" cy="15" r="8" fill="#fff" />
          <circle cx="75" cy="15" r="12" fill="none" stroke="#fff" strokeWidth="0.5" strokeDasharray="2,1" />
          
          {/* Stylized illustration of children */}
          <circle cx="30" cy="25" r="8" fill="#fff" />
          <circle cx="55" cy="25" r="8" fill="#fff" />
          <path
            d="M30 35 Q42.5 50 55 35"
            stroke="#fff"
            strokeWidth="2"
            fill="none"
          />
          
          {/* Colorful elements */}
          <circle cx="20" cy="55" r="12" fill="#fbbc04" opacity="0.9">
            <animate attributeName="r" values="12;13;12" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="42" cy="55" r="12" fill="#34a853" opacity="0.9">
            <animate attributeName="r" values="12;13;12" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="64" cy="55" r="12" fill="#4285f4" opacity="0.9">
            <animate attributeName="r" values="12;13;12" dur="3.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="86" cy="55" r="12" fill="#ea4335" opacity="0.9">
            <animate attributeName="r" values="12;13;12" dur="2.5s" repeatCount="indefinite" />
          </circle>
          
          {/* Tamil Nadu state silhouette outline */}
          <path 
            d="M15 10 Q25 8 30 15 Q35 5 45 10 Q55 5 60 15 Q65 10 75 15 Q80 25 75 35 Q85 45 75 55 Q65 65 50 60 Q35 65 25 55 Q15 60 20 45 Q10 35 15 10" 
            fill="none" 
            stroke="#fff" 
            strokeWidth="0.5" 
            opacity="0.6"
          />
          
          <text
            x="50"
            y="65"
            fontSize="4"
            textAnchor="middle"
            fill="#fff"
            fontWeight="bold"
            letterSpacing="0.5"
          >
            SMART ANGANWADI INITIATIVE
          </text>
        </svg>
      )
    },
    {
      title: "Child Development Tracking",
      description: "Monitor growth and nutrition with precision",
      image: (
        <svg
          className="w-full aspect-video"
          viewBox="0 0 100 70"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background */}
          <rect width="100" height="70" fill="hsla(211, 100%, 85%, 0.2)" rx="4" />
          
          {/* Growth chart */}
          <line x1="20" y1="55" x2="80" y2="55" stroke="#fff" strokeWidth="1" />
          <line x1="20" y1="15" x2="20" y2="55" stroke="#fff" strokeWidth="1" />
          
          {/* Graph points and lines */}
          <circle cx="30" cy="45" r="2" fill="#fff" />
          <circle cx="40" cy="40" r="2" fill="#fff" />
          <circle cx="50" cy="30" r="2" fill="#fff" />
          <circle cx="60" cy="25" r="2" fill="#fff" />
          <circle cx="70" cy="20" r="2" fill="#fff" />
          
          <line x1="30" y1="45" x2="40" y2="40" stroke="#fff" strokeWidth="1.5" />
          <line x1="40" y1="40" x2="50" y2="30" stroke="#fff" strokeWidth="1.5" />
          <line x1="50" y1="30" x2="60" y2="25" stroke="#fff" strokeWidth="1.5" />
          <line x1="60" y1="25" x2="70" y2="20" stroke="#fff" strokeWidth="1.5" />
          
          {/* Child silhouette */}
          <circle cx="50" cy="15" r="5" fill="#fff" />
          <rect x="47" y="20" width="6" height="15" rx="2" fill="#fff" />
          
          <text
            x="50"
            y="65"
            fontSize="4"
            textAnchor="middle"
            fill="#fff"
            fontWeight="bold"
            letterSpacing="0.5"
          >
            GROWTH MONITORING
          </text>
        </svg>
      )
    },
    {
      title: "Digital Attendance System",
      description: "Accurate tracking of child attendance",
      image: (
        <svg
          className="w-full aspect-video"
          viewBox="0 0 100 70"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background */}
          <rect width="100" height="70" fill="hsla(211, 100%, 85%, 0.2)" rx="4" />
          
          {/* Calendar */}
          <rect x="25" y="15" width="50" height="40" rx="2" fill="none" stroke="#fff" strokeWidth="1" />
          
          {/* Calendar grid */}
          <line x1="25" y1="25" x2="75" y2="25" stroke="#fff" strokeWidth="0.5" />
          <line x1="39" y1="15" x2="39" y2="55" stroke="#fff" strokeWidth="0.5" />
          <line x1="53" y1="15" x2="53" y2="55" stroke="#fff" strokeWidth="0.5" />
          <line x1="67" y1="15" x2="67" y2="55" stroke="#fff" strokeWidth="0.5" />
          <line x1="25" y1="35" x2="75" y2="35" stroke="#fff" strokeWidth="0.5" />
          <line x1="25" y1="45" x2="75" y2="45" stroke="#fff" strokeWidth="0.5" />
          
          {/* Check marks */}
          <path d="M32 32 l2 2 l4 -4" stroke="#4285f4" strokeWidth="1.5" fill="none" />
          <path d="M46 32 l2 2 l4 -4" stroke="#4285f4" strokeWidth="1.5" fill="none" />
          <path d="M60 32 l2 2 l4 -4" stroke="#4285f4" strokeWidth="1.5" fill="none" />
          <path d="M32 42 l2 2 l4 -4" stroke="#4285f4" strokeWidth="1.5" fill="none" />
          <path d="M46 42 l2 2 l4 -4" stroke="#4285f4" strokeWidth="1.5" fill="none" />
          
          <text
            x="50"
            y="65"
            fontSize="4"
            textAnchor="middle"
            fill="#fff"
            fontWeight="bold"
            letterSpacing="0.5"
          >
            DIGITAL ATTENDANCE
          </text>
        </svg>
      )
    }
  ];

  return (
    <section className="bg-gradient-to-br from-blue-500 to-primary py-20 md:py-28 text-white relative overflow-hidden">
      {/* Background decorative circles */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-blue-400/20 blur-xl"></div>
        <div className="absolute top-1/4 -right-24 w-96 h-96 rounded-full bg-blue-300/15 blur-xl"></div>
        <div className="absolute -bottom-32 left-1/4 w-80 h-80 rounded-full bg-white/10 blur-xl"></div>
      </div>
      
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center relative z-10">
        <div className="md:w-1/2 mb-12 md:mb-0">
          <div className="animate-fade-in-slow">
            <span className="px-3 py-1 text-sm font-semibold rounded-full bg-white/20 inline-block mb-5">
              Government of Tamil Nadu Initiative
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                Smart Anganwadi for Children Development
              </span>
            </h2>
            <p className="text-lg md:text-xl mb-8 text-blue-50 max-w-lg">
              Enhancing early childhood care and education through technology for a brighter future for every child in Tamil Nadu.
            </p>
            <div className="space-x-4">
              <Link href="#login">
                <Button className="bg-white text-primary hover:bg-blue-100 font-medium px-8 py-7 h-auto text-lg rounded-xl shadow-lg transition-all hover:shadow-xl">
                  Get Started
                </Button>
              </Link>
              <Link href="#about">
                <Button variant="outline" className="border-blue-300 bg-blue-800/30 text-blue-100 hover:bg-blue-700 hover:text-white font-medium px-6 py-7 h-auto text-lg rounded-xl">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        <div className="md:w-1/2 md:pl-12">
          <Carousel slides={carouselSlides} />
        </div>
      </div>
    </section>
  );
}

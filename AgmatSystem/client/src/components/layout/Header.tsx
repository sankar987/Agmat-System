import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, User, LogOut, ChevronDown } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// Safe auth hook that won't crash if auth context isn't available
function useSafeAuth() {
  try {
    // Dynamically import to avoid the error at initial render
    const { useAuth } = require("@/components/auth/AuthContext");
    return useAuth();
  } catch (error) {
    // Return default values if auth context isn't available
    return {
      user: null,
      isAuthenticated: false,
      logout: () => {},
    };
  }
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useSafeAuth();
  const [location] = useLocation();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const getInitials = (name: string) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12 mr-3 text-primary"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <line x1="9" y1="9" x2="9.01" y2="9" />
            <line x1="15" y1="9" x2="15.01" y2="9" />
          </svg>
          <div>
            <h1 className="text-lg md:text-xl font-bold text-neutral-800">AGMAT</h1>
            <p className="text-xs md:text-sm text-neutral-600">Anganwadi Growth Monitoring and Attendance Tracking System</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className={`text-neutral-700 hover:text-primary transition-colors ${location === "/" ? "text-primary font-medium" : ""}`}>
            Home
          </Link>
          <Link href="/#about" className="text-neutral-700 hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/#contact" className="text-neutral-700 hover:text-primary transition-colors">
            Contact
          </Link>

          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors">
              Dashboard Demo
            </Link>
          </div>
        </nav>

        <button className="md:hidden text-neutral-700" onClick={toggleMobileMenu}>
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white py-2 px-4 shadow-md">
          <nav className="flex flex-col space-y-3">
            <Link href="/" className={`text-neutral-700 py-2 border-b border-neutral-200 ${location === "/" ? "text-primary font-medium" : ""}`}>
              Home
            </Link>
            <Link href="/#about" className="text-neutral-700 py-2 border-b border-neutral-200">
              About
            </Link>
            <Link href="/#contact" className="text-neutral-700 py-2 border-b border-neutral-200">
              Contact
            </Link>

            <Link href="/dashboard" className="bg-black text-white py-2 px-4 rounded-md text-center mt-2">
              Dashboard Demo
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

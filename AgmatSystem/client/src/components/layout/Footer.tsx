import { Mail, Globe, Facebook, Twitter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-neutral-800 text-white py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-medium text-lg mb-4">AGMAT</h4>
            <p className="text-neutral-300 text-sm">
              A Smart Anganwadi initiative by the Government of Tamil Nadu for enhancing early childhood development.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="text-neutral-300 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/#about" className="text-neutral-300 hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/#contact" className="text-neutral-300 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="/#login" className="text-neutral-300 hover:text-white transition-colors">
                  Sign In
                </a>
              </li>
              <li>
                <a href="/#register" className="text-neutral-300 hover:text-white transition-colors">
                  Sign Up
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-lg mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                  User Manual
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-lg mb-4">Connect With Us</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="text-neutral-300 text-sm">Subscribe to our newsletter:</p>
            <div className="flex mt-2">
              <Input 
                type="email" 
                placeholder="Your email" 
                className="rounded-r-none bg-white text-black h-9"
              />
              <Button type="submit" className="rounded-l-none h-9 px-3">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-neutral-700 mt-8 pt-8 text-center text-neutral-400 text-sm">
          <p>&copy; {new Date().getFullYear()} AGMAT - Anganwadi Growth Monitoring and Attendance Tracking System. All rights reserved.</p>
          <p className="mt-2">A Government of Tamil Nadu Initiative</p>
        </div>
      </div>
    </footer>
  );
}

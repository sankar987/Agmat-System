import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

function SimpleAuthForm() {
  const [activeTab, setActiveTab] = useState<string>("login");
  const { toast } = useToast();
  
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Login Demo",
      description: "This is a simplified form for demonstration. Authentication is not fully implemented yet."
    });
  };
  
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Registration Demo",
      description: "This is a simplified form for demonstration. Registration is not fully implemented yet."
    });
    setActiveTab("login");
  };
  
  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid grid-cols-2 w-full bg-blue-50 p-1 rounded-lg">
        <TabsTrigger value="login" className="rounded-md data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm">Sign In</TabsTrigger>
        <TabsTrigger value="register" className="rounded-md data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm">Sign Up</TabsTrigger>
      </TabsList>
      
      <TabsContent value="login" className="mt-4">
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input id="username" placeholder="Enter your username" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="Enter your password" />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Checkbox id="remember-me" />
              <label htmlFor="remember-me" className="text-sm font-medium leading-none">
                Remember me
              </label>
            </div>
            
            <a href="#" className="text-sm text-primary hover:text-primary-dark">
              Forgot password?
            </a>
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-black hover:bg-gray-800 text-white py-6 h-auto rounded-lg text-lg shadow-md hover:shadow-lg transition-all"
          >
            Sign In
          </Button>
        </form>
      </TabsContent>
      
      <TabsContent value="register" className="mt-4">
        <form onSubmit={handleRegisterSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input id="fullName" placeholder="Enter your full name" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" placeholder="Enter your email" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="newUsername">Username</Label>
            <Input id="newUsername" placeholder="Choose a username" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="newPassword">Password</Label>
            <Input id="newPassword" type="password" placeholder="Create a password" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input id="confirmPassword" type="password" placeholder="Confirm your password" />
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox id="terms" />
            <label htmlFor="terms" className="text-sm font-medium leading-none">
              I agree to the{" "}
              <a href="#" className="text-primary hover:text-primary-dark">
                Terms and Conditions
              </a>
            </label>
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-black hover:bg-gray-800 text-white py-6 h-auto rounded-lg text-lg shadow-md hover:shadow-lg transition-all" 
          >
            Create Account
          </Button>
        </form>
      </TabsContent>
    </Tabs>
  );
}

export default function LoginSection() {
  return (
    <section id="login" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-blue-100/20 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-md mx-auto text-center mb-10">
          <span className="px-3 py-1 text-sm font-semibold rounded-full bg-blue-100 text-blue-700 inline-block mb-4">
            GET STARTED
          </span>
          <h2 className="text-3xl font-bold text-neutral-800 mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
              Access the AGMAT Platform
            </span>
          </h2>
          <p className="text-neutral-600">
            Sign in to your account or register as a new Anganwadi administrator to access the complete suite of tools and features.
          </p>
        </div>
        
        <div className="max-w-lg mx-auto">
          <Card className="bg-white border border-blue-100 shadow-xl">
            <CardContent className="p-8">
              <div className="flex justify-center mb-6">
                <div className="bg-primary/10 rounded-full p-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-10 w-10 text-primary"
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
                </div>
              </div>
              <SimpleAuthForm />
              <div className="mt-6 pt-6 border-t border-neutral-100 text-center text-sm text-neutral-500">
                <p>Demo credentials for testing:</p>
                <p className="font-medium text-primary">Username: admin, Password: admin123</p>
              </div>
            </CardContent>
          </Card>
          
          <div className="mt-8 text-center text-sm text-neutral-500">
            <p>Need assistance? Contact <a href="#" className="text-primary hover:underline">support@agmat.gov.in</a></p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/components/auth/AuthContext";

import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";
import ChildrenPage from "@/pages/ChildrenPage";
import AttendancePage from "@/pages/AttendancePage";
import MedicalPage from "@/pages/MedicalPage";
import NutritionPage from "@/pages/NutritionPage";
import FoodStockPage from "@/pages/FoodStockPage";
import InvoicePage from "@/pages/InvoicePage";
import HelpersPage from "@/pages/HelpersPage";
import AnalyticsPage from "@/pages/AnalyticsPage";
import NotFound from "@/pages/not-found";

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <AppRouter />
        </TooltipProvider>
      </QueryClientProvider>
    </AuthProvider>
  );
}

// Simplified router that doesn't require auth for the homepage
function AppRouter() {
  // We'll use a try-catch to handle the case where auth context isn't available
  let isAuthenticated = false;
  try {
    const auth = useAuth();
    isAuthenticated = auth.isAuthenticated;
  } catch (error) {
    console.log("Auth context not available, continuing with public routes only");
  }

  return (
    <Switch>
      <Route path="/" component={Home} />
      
      {/* Make all dashboard pages accessible without authentication for demo purposes */}
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/children" component={ChildrenPage} />
      <Route path="/attendance" component={AttendancePage} />
      <Route path="/medical" component={MedicalPage} />
      <Route path="/nutrition" component={NutritionPage} />
      <Route path="/food-stock" component={FoodStockPage} />
      <Route path="/invoices" component={InvoicePage} />
      <Route path="/helpers" component={HelpersPage} />
      <Route path="/analytics" component={AnalyticsPage} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

export default App;

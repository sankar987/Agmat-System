import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/components/auth/AuthContext";
import DashboardLayout from "@/components/layout/DashboardLayout";
import FoodStock from "@/components/dashboard/FoodStock";

export default function FoodStockPage() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/");
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Food Stock Management</h1>
        <p className="text-muted-foreground">
          Track and manage food inventory for the Anganwadi center.
        </p>
        <FoodStock />
      </div>
    </DashboardLayout>
  );
}
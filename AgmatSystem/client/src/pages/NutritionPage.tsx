import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/components/auth/AuthContext";
import DashboardLayout from "@/components/layout/DashboardLayout";
import NutritionMenu from "@/components/dashboard/NutritionMenu";

export default function NutritionPage() {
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
        <h1 className="text-3xl font-bold tracking-tight">Nutrition Planning</h1>
        <p className="text-muted-foreground">
          Create and manage weekly nutrition menus for children in the Anganwadi center.
        </p>
        <NutritionMenu />
      </div>
    </DashboardLayout>
  );
}
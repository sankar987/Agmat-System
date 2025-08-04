import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/components/auth/AuthContext";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ChildRegistration from "@/components/dashboard/ChildRegistration";

export default function ChildrenPage() {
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
        <h1 className="text-3xl font-bold tracking-tight">Child Registration</h1>
        <p className="text-muted-foreground">
          Register and manage children's records in the Anganwadi center. Track their growth and development.
        </p>
        <ChildRegistration />
      </div>
    </DashboardLayout>
  );
}

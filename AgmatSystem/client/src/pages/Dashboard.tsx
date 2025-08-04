import { useLocation } from "wouter";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import {
  BarChart3,
  Users,
  ClipboardCheck,
  Stethoscope,
  UtensilsCrossed,
  PackageOpen,
  Receipt,
  Briefcase,
  Calendar,
  ChevronRight,
} from "lucide-react";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  
  // Calculate today's date
  const today = new Date();
  const formattedToday = formatDate(today);

  // Demo data for the dashboard
  const demoStats = {
    attendance: {
      present: 42,
      absent: 8,
      percentage: 84
    },
    children: {
      total: 50,
      male: 26,
      female: 24
    },
    medicalRecords: {
      total: 38,
      recent: [
        { id: 1, childName: "Arjun Kumar", date: "2025-04-20", type: "Vaccination: Polio" },
        { id: 2, childName: "Priya Singh", date: "2025-04-21", type: "Illness: Common Cold" }
      ]
    },
    helpers: {
      total: 12
    }
  };

  // Navigation cards data
  const navigationCards = [
    {
      title: "Children Registration",
      description: "Manage child records and details",
      icon: Users,
      path: "/children",
      count: demoStats.children.total,
    },
    {
      title: "Attendance",
      description: "Track daily attendance",
      icon: ClipboardCheck,
      path: "/attendance",
      count: demoStats.attendance.present + demoStats.attendance.absent,
    },
    {
      title: "Medical Records",
      description: "Health and vaccination tracking",
      icon: Stethoscope,
      path: "/medical",
      count: demoStats.medicalRecords.total,
    },
    {
      title: "Nutrition Menu",
      description: "Weekly nutrition planning",
      icon: UtensilsCrossed,
      path: "/nutrition",
    },
    {
      title: "Food Stock",
      description: "Inventory management",
      icon: PackageOpen,
      path: "/food-stock",
    },
    {
      title: "Invoices",
      description: "Billing and payments",
      icon: Receipt,
      path: "/invoices",
    },
    {
      title: "Helpers",
      description: "Staff management",
      icon: Briefcase,
      path: "/helpers",
      count: demoStats.helpers.total,
    },
    {
      title: "Analytics",
      description: "Reports and insights",
      icon: BarChart3,
      path: "/analytics",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <div className="flex items-center">
            <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{formattedToday}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Today's Attendance</CardTitle>
              <CardDescription>{demoStats.attendance.present} present, {demoStats.attendance.absent} absent</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{demoStats.attendance.percentage}%</div>
              <div className="h-4 w-full bg-neutral-200 rounded-full mt-2">
                <div
                  className="h-4 bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${demoStats.attendance.percentage}%` }}
                />
              </div>
              <div className="flex justify-end mt-2">
                <Button variant="link" size="sm" className="h-5 px-0 text-primary" onClick={() => setLocation("/attendance")}>
                  <span className="text-xs">View Details</span>
                  <ChevronRight className="h-3 w-3 ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Children Demographics</CardTitle>
              <CardDescription>Gender distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-32 flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <div className="text-2xl font-bold">{demoStats.children.total}</div>
                  <div className="flex gap-4 mt-2">
                    <div className="flex flex-col items-center">
                      <span className="text-xs text-muted-foreground">Male</span>
                      <span className="text-sm font-medium">{demoStats.children.male}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-xs text-muted-foreground">Female</span>
                      <span className="text-sm font-medium">{demoStats.children.female}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-end mt-2">
                <Button variant="link" size="sm" className="h-5 px-0 text-primary" onClick={() => setLocation("/analytics")}>
                  <span className="text-xs">View Analytics</span>
                  <ChevronRight className="h-3 w-3 ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Recent Medical Activity</CardTitle>
              <CardDescription>Latest health updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {demoStats.medicalRecords.recent.map((record) => (
                  <div key={record.id} className="flex items-start gap-2">
                    <div className={`w-2 h-2 rounded-full mt-1.5 ${record.type.includes("Vaccination") ? "bg-blue-500" : "bg-orange-500"}`}></div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <span className="text-xs font-medium">{record.childName}</span>
                        <span className="text-xs text-muted-foreground">{formatDate(record.date)}</span>
                      </div>
                      <p className="text-xs truncate">{record.type}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-end mt-3">
                <Button variant="link" size="sm" className="h-5 px-0 text-primary" onClick={() => setLocation("/medical")}>
                  <span className="text-xs">View All Records</span>
                  <ChevronRight className="h-3 w-3 ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {navigationCards.map((card, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setLocation(card.path)}>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                  <card.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <CardDescription>{card.description}</CardDescription>
              </CardHeader>
              <CardContent>
                {card.count !== undefined && (
                  <div className="text-2xl font-bold">{card.count}</div>
                )}
                <Button
                  variant="ghost"
                  className="p-0 h-8 text-primary hover:bg-transparent hover:text-primary-dark"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLocation(card.path);
                  }}
                >
                  <span className="text-sm">Access Module</span>
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

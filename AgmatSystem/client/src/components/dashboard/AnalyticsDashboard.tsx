import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { Child, Attendance, MedicalRecord, FoodStock, Helper } from "@/lib/types";
import { formatDate, calculateAge } from "@/lib/utils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  TrendingUp, 
  Calendar, 
  FileText, 
  ShoppingBag, 
  Clock,
  UserCheck
} from "lucide-react";

// Chart colors
const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"];
const GENDER_COLORS = {
  Male: "hsl(var(--chart-1))",
  Female: "hsl(var(--chart-2))",
  Other: "hsl(var(--chart-3))",
};

export default function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("month");
  const [selectedTab, setSelectedTab] = useState("overview");

  // Fetch data
  const { data: children = [] } = useQuery({
    queryKey: ["/api/children"],
  });

  const { data: attendanceData = [] } = useQuery({
    queryKey: ["/api/attendance"],
  });

  const { data: medicalRecords = [] } = useQuery({
    queryKey: ["/api/medical-records"],
  });

  const { data: foodStocks = [] } = useQuery({
    queryKey: ["/api/food-stocks"],
  });

  const { data: helpers = [] } = useQuery({
    queryKey: ["/api/helpers"],
  });

  // Prepare statistics
  const totalChildren = children.length;
  const totalHelpers = helpers.length;
  
  // Calculate attendance percentage for the current month
  const getCurrentMonthAttendance = () => {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    
    const thisMonthAttendance = attendanceData.filter((record: Attendance) => {
      const recordDate = new Date(record.date);
      return recordDate >= monthStart && recordDate <= now;
    });
    
    if (thisMonthAttendance.length === 0) return 0;
    
    const presentCount = thisMonthAttendance.filter((record: Attendance) => record.present).length;
    return Math.round((presentCount / thisMonthAttendance.length) * 100);
  };

  const attendancePercentage = getCurrentMonthAttendance();

  // Count medical records by type
  const vaccinationCount = medicalRecords.filter((record: MedicalRecord) => record.vaccinationName).length;
  const illnessCount = medicalRecords.filter((record: MedicalRecord) => record.illness).length;
  
  // Gender distribution
  const genderDistribution = children.reduce((acc: any, child: Child) => {
    acc[child.gender] = (acc[child.gender] || 0) + 1;
    return acc;
  }, {});

  const genderData = Object.keys(genderDistribution).map(gender => ({
    name: gender,
    value: genderDistribution[gender]
  }));

  // Age distribution
  const ageGroups = {
    "0-1": 0,
    "1-2": 0,
    "2-3": 0,
    "3-4": 0,
    "4-5": 0,
    "5+": 0,
  };

  children.forEach((child: Child) => {
    const age = calculateAge(new Date(child.dateOfBirth));
    if (age < 1) ageGroups["0-1"]++;
    else if (age < 2) ageGroups["1-2"]++;
    else if (age < 3) ageGroups["2-3"]++;
    else if (age < 4) ageGroups["3-4"]++;
    else if (age < 5) ageGroups["4-5"]++;
    else ageGroups["5+"]++;
  });

  const ageDistributionData = Object.keys(ageGroups).map(ageGroup => ({
    name: ageGroup,
    count: ageGroups[ageGroup as keyof typeof ageGroups]
  }));

  // Monthly attendance data
  const getMonthlyAttendanceData = () => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const data = Array(12).fill(0).map((_, i) => ({
      month: months[i],
      present: 0,
      absent: 0,
      total: 0
    }));

    attendanceData.forEach((record: Attendance) => {
      const recordDate = new Date(record.date);
      const monthIndex = recordDate.getMonth();
      data[monthIndex].total++;
      
      if (record.present) {
        data[monthIndex].present++;
      } else {
        data[monthIndex].absent++;
      }
    });

    // Calculate attendance percentage
    data.forEach(item => {
      if (item.total > 0) {
        item.percentage = Math.round((item.present / item.total) * 100);
      } else {
        item.percentage = 0;
      }
    });

    return data;
  };

  const monthlyAttendanceData = getMonthlyAttendanceData();

  // Height and weight metrics
  const heightWeightData = children.map((child: Child) => ({
    name: child.name,
    height: child.height,
    weight: child.weight,
    age: calculateAge(new Date(child.dateOfBirth))
  }));

  // Food stock status
  const foodStocksByType = foodStocks.reduce((acc: any, stock: FoodStock) => {
    // Simplify item names to categories
    let category = stock.itemName.toLowerCase();
    if (category.includes("rice")) category = "Rice";
    else if (category.includes("dal") || category.includes("pulse")) category = "Pulses";
    else if (category.includes("wheat") || category.includes("flour")) category = "Flour";
    else if (category.includes("oil")) category = "Oil";
    else if (category.includes("milk")) category = "Milk";
    else if (category.includes("egg")) category = "Eggs";
    else if (category.includes("fruit")) category = "Fruits";
    else if (category.includes("vegetable")) category = "Vegetables";
    else category = "Other";
    
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});

  const foodStockData = Object.keys(foodStocksByType).map(type => ({
    name: type,
    count: foodStocksByType[type]
  }));

  // Helper roles distribution
  const helperRolesDistribution = helpers.reduce((acc: any, helper: Helper) => {
    acc[helper.role] = (acc[helper.role] || 0) + 1;
    return acc;
  }, {});

  const helperRolesData = Object.keys(helperRolesDistribution).map(role => ({
    name: role.charAt(0).toUpperCase() + role.slice(1),
    count: helperRolesDistribution[role]
  }));

  // Recent medical records
  const recentMedicalRecords = [...medicalRecords]
    .sort((a: MedicalRecord, b: MedicalRecord) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    })
    .slice(0, 5);

  // Get child name by ID
  const getChildName = (childId: number) => {
    const child = children.find((c: Child) => c.id === childId);
    return child ? child.name : "Unknown";
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
        <div className="flex gap-4">
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="children">Children</TabsTrigger>
              <TabsTrigger value="attendance">Attendance</TabsTrigger>
              <TabsTrigger value="inventory">Inventory</TabsTrigger>
            </TabsList>
          </Tabs>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
              <SelectItem value="all">All Time</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedTab === "overview" && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Children</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalChildren}</div>
                <p className="text-xs text-muted-foreground">
                  {genderDistribution.Male || 0} boys, {genderDistribution.Female || 0} girls
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{attendancePercentage}%</div>
                <p className="text-xs text-muted-foreground">
                  Monthly average
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Medical Records</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{medicalRecords.length}</div>
                <p className="text-xs text-muted-foreground">
                  {vaccinationCount} vaccinations, {illnessCount} illnesses
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Helpers</CardTitle>
                <UserCheck className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalHelpers}</div>
                <p className="text-xs text-muted-foreground">
                  Support staff
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Attendance Trends</CardTitle>
                <CardDescription>Monthly attendance percentages</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyAttendanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis unit="%" />
                      <Tooltip formatter={(value) => [`${value}%`, 'Attendance']} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="percentage"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Demographics</CardTitle>
                <CardDescription>Gender & age distribution</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={genderData}
                        cx="50%"
                        cy="50%"
                        innerRadius={0}
                        outerRadius={70}
                        fill="#8884d8"
                        dataKey="value"
                        nameKey="name"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        labelLine={false}
                      >
                        {genderData.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={GENDER_COLORS[entry.name as keyof typeof GENDER_COLORS] || COLORS[index % COLORS.length]} 
                          />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [value, 'Children']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ageDistributionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value) => [value, 'Children']} />
                      <Bar dataKey="count" fill="hsl(var(--chart-2))">
                        {ageDistributionData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle>Helper Distribution</CardTitle>
                <CardDescription>Staff by roles</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={helperRolesData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="count"
                        nameKey="name"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        labelLine={false}
                      >
                        {helperRolesData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [value, 'Helpers']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-2">
              <CardHeader>
                <CardTitle>Recent Medical Activities</CardTitle>
                <CardDescription>Last 5 medical records</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentMedicalRecords.length > 0 ? (
                    recentMedicalRecords.map((record: MedicalRecord) => (
                      <div key={record.id} className="flex items-start gap-2 border-b pb-2">
                        <div className={`w-2 h-2 rounded-full mt-1.5 ${record.vaccinationName ? "bg-blue-500" : "bg-orange-500"}`}></div>
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <span className="font-medium">{getChildName(record.childId)}</span>
                            <span className="text-xs text-muted-foreground">{formatDate(record.date)}</span>
                          </div>
                          <p className="text-sm">
                            {record.vaccinationName 
                              ? `Vaccination: ${record.vaccinationName}` 
                              : record.illness 
                                ? `Illness: ${record.illness}` 
                                : "General checkup"}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground">No recent medical records found.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {selectedTab === "children" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Age Distribution</CardTitle>
              <CardDescription>Children by age groups</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ageDistributionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => [value, 'Children']} />
                    <Legend />
                    <Bar dataKey="count" name="Children" fill="hsl(var(--chart-1))">
                      {ageDistributionData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Gender Distribution</CardTitle>
              <CardDescription>Children by gender</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={genderData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      nameKey="name"
                      label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                    >
                      {genderData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={GENDER_COLORS[entry.name as keyof typeof GENDER_COLORS] || COLORS[index % COLORS.length]} 
                        />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [value, 'Children']} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-1 md:col-span-2">
            <CardHeader>
              <CardTitle>Height & Weight Measurements</CardTitle>
              <CardDescription>Growth metrics by child</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={heightWeightData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                    layout="vertical"
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis 
                      type="category" 
                      dataKey="name" 
                      width={100}
                      tick={{
                        fontSize: 12,
                        width: 100,
                        wordWrap: 'break-word',
                      }}
                    />
                    <Tooltip 
                      formatter={(value, name, props) => {
                        if (name === "height") return [`${value} cm`, "Height"];
                        if (name === "weight") return [`${value} kg`, "Weight"];
                        return [value, name];
                      }}
                      labelFormatter={(label) => `${label} (Age: ${heightWeightData.find(item => item.name === label)?.age} years)`}
                    />
                    <Legend />
                    <Bar dataKey="height" name="Height (cm)" fill="hsl(var(--chart-1))" />
                    <Bar dataKey="weight" name="Weight (kg)" fill="hsl(var(--chart-2))" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {selectedTab === "attendance" && (
        <div className="grid grid-cols-1 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Attendance Breakdown</CardTitle>
              <CardDescription>Present vs. absent counts by month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyAttendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="present" name="Present" stackId="a" fill="hsl(var(--chart-2))" />
                    <Bar dataKey="absent" name="Absent" stackId="a" fill="hsl(var(--chart-4))" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attendance Rates Trend</CardTitle>
              <CardDescription>Monthly attendance percentages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyAttendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis unit="%" />
                    <Tooltip formatter={(value) => [`${value}%`, 'Attendance']} />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="percentage"
                      stroke="hsl(var(--chart-1))"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {selectedTab === "inventory" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Food Stock Distribution</CardTitle>
              <CardDescription>Stocks by category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={foodStockData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="count"
                      nameKey="name"
                      label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                    >
                      {foodStockData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [value, 'Items']} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Helper Roles</CardTitle>
              <CardDescription>Staff by responsibility</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={helperRolesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => [value, 'Staff']} />
                    <Legend />
                    <Bar dataKey="count" name="Staff Count" fill="hsl(var(--chart-3))">
                      {helperRolesData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

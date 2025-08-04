import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { format } from "date-fns";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { formatDate } from "@/lib/utils";
import { Child, Attendance, AttendanceWithChildInfo } from "@/lib/types";

import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { CalendarDays, Search, Edit, Trash2, Check, X, AlignJustify } from "lucide-react";

export default function AttendanceModule() {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [searchTerm, setSearchTerm] = useState("");
  const [showRemarks, setShowRemarks] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedAttendance, setSelectedAttendance] = useState<Attendance | null>(null);
  const [remarks, setRemarks] = useState("");

  // Fetch children data
  const { data: children = [] } = useQuery({
    queryKey: ["/api/children"],
  });

  // Fetch attendance data for the selected date
  const { data: attendanceData = [], isLoading: isLoadingAttendance } = useQuery({
    queryKey: ["/api/attendance/date", format(selectedDate, "yyyy-MM-dd")],
    enabled: !!selectedDate,
  });

  // Create attendance record
  const createAttendance = useMutation({
    mutationFn: async (data: { childId: number; date: Date; present: boolean; remarks?: string }) => {
      const response = await apiRequest("POST", "/api/attendance", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/attendance/date", format(selectedDate, "yyyy-MM-dd")] });
      toast({
        title: "Success",
        description: "Attendance record created",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create attendance record",
        variant: "destructive",
      });
    },
  });

  // Update attendance record
  const updateAttendance = useMutation({
    mutationFn: async ({ id, present, remarks }: { id: number; present: boolean; remarks?: string }) => {
      const response = await apiRequest("PUT", `/api/attendance/${id}`, { present, remarks });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/attendance/date", format(selectedDate, "yyyy-MM-dd")] });
      toast({
        title: "Success",
        description: "Attendance record updated",
      });
      setIsEditDialogOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update attendance record",
        variant: "destructive",
      });
    },
  });

  // Delete attendance record
  const deleteAttendance = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest("DELETE", `/api/attendance/${id}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/attendance/date", format(selectedDate, "yyyy-MM-dd")] });
      toast({
        title: "Success",
        description: "Attendance record deleted",
      });
      setIsDeleteDialogOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete attendance record",
        variant: "destructive",
      });
    },
  });

  // Get child name by ID
  const getChildName = (childId: number) => {
    const child = children.find((c: Child) => c.id === childId);
    return child ? child.name : "Unknown";
  };

  // Filter children based on search term
  const filteredChildren = children.filter((child: Child) =>
    child.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    child.parentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get attendance data with child info
  const getAttendanceWithChildInfo = (): AttendanceWithChildInfo[] => {
    return attendanceData.map((attendance: Attendance) => ({
      ...attendance,
      childName: getChildName(attendance.childId),
    }));
  };

  const attendanceWithChildInfo = getAttendanceWithChildInfo();

  // Check if a child already has attendance for the selected date
  const hasAttendance = (childId: number) => {
    return attendanceData.some((a: Attendance) => a.childId === childId);
  };

  // Filter out children who already have attendance records for the selected date
  const childrenWithoutAttendance = filteredChildren.filter(
    (child: Child) => !hasAttendance(child.id)
  );

  // Toggle attendance for a child
  const toggleAttendance = (child: Child, present: boolean) => {
    createAttendance.mutate({
      childId: child.id,
      date: selectedDate,
      present,
      remarks: "",
    });
  };

  // Handle edit attendance
  const handleEditAttendance = (attendance: Attendance) => {
    setSelectedAttendance(attendance);
    setRemarks(attendance.remarks || "");
    setIsEditDialogOpen(true);
  };

  // Handle delete attendance
  const handleDeleteAttendance = (attendance: Attendance) => {
    setSelectedAttendance(attendance);
    setIsDeleteDialogOpen(true);
  };

  // Handle updating attendance
  const handleUpdateAttendance = () => {
    if (selectedAttendance) {
      updateAttendance.mutate({
        id: selectedAttendance.id,
        present: selectedAttendance.present,
        remarks,
      });
    }
  };

  // Handle confirming delete
  const handleDeleteConfirm = () => {
    if (selectedAttendance) {
      deleteAttendance.mutate(selectedAttendance.id);
    }
  };

  // Toggle presence for an existing attendance record
  const togglePresence = (attendance: Attendance) => {
    updateAttendance.mutate({
      id: attendance.id,
      present: !attendance.present,
      remarks: attendance.remarks,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-6">
        <Card className="md:w-1/3">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Select Date</span>
              <CalendarDays className="h-5 w-5 text-muted-foreground" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => setSelectedDate(date || new Date())}
              className="rounded-md border"
            />
            <p className="mt-2 text-center text-sm text-muted-foreground">
              Attendance for: <span className="font-medium">{formatDate(selectedDate)}</span>
            </p>
          </CardContent>
        </Card>

        <Card className="md:w-2/3">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Attendance Records</CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowRemarks(!showRemarks)}
              >
                <AlignJustify className="h-4 w-4 mr-2" />
                {showRemarks ? "Hide" : "Show"} Remarks
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {isLoadingAttendance ? (
              <div className="flex justify-center items-center h-60">
                <p>Loading attendance records...</p>
              </div>
            ) : attendanceWithChildInfo.length === 0 ? (
              <div className="flex justify-center items-center h-60">
                <p className="text-muted-foreground">
                  No attendance records for this date. Mark attendance for children below.
                </p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Child Name</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                    {showRemarks && <TableHead>Remarks</TableHead>}
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendanceWithChildInfo.map((attendance) => (
                    <TableRow key={attendance.id}>
                      <TableCell className="font-medium">{attendance.childName}</TableCell>
                      <TableCell className="text-center">
                        <div className="flex justify-center">
                          {attendance.present ? (
                            <Badge className="bg-secondary hover:bg-secondary/80">Present</Badge>
                          ) : (
                            <Badge variant="destructive">Absent</Badge>
                          )}
                        </div>
                      </TableCell>
                      {showRemarks && (
                        <TableCell className="max-w-xs truncate">
                          {attendance.remarks || "No remarks"}
                        </TableCell>
                      )}
                      <TableCell className="text-right space-x-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => togglePresence(attendance)}
                          title={attendance.present ? "Mark as absent" : "Mark as present"}
                        >
                          {attendance.present ? <X className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditAttendance(attendance)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteAttendance(attendance)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Mark Attendance</span>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search children..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {childrenWithoutAttendance.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                {searchTerm
                  ? "No matching children found or all children already have attendance records for this date."
                  : "All children have been marked for attendance on this date."}
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Child Name</TableHead>
                  <TableHead>Parent/Guardian</TableHead>
                  <TableHead className="text-right">Mark Attendance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {childrenWithoutAttendance.map((child: Child) => (
                  <TableRow key={child.id}>
                    <TableCell className="font-medium">{child.name}</TableCell>
                    <TableCell>{child.parentName}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-green-600 border-green-600 hover:bg-green-50"
                          onClick={() => toggleAttendance(child, true)}
                        >
                          <Check className="h-4 w-4 mr-2" />
                          Present
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 border-red-600 hover:bg-red-50"
                          onClick={() => toggleAttendance(child, false)}
                        >
                          <X className="h-4 w-4 mr-2" />
                          Absent
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Attendance Record</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Child:</h4>
              <p>{selectedAttendance && getChildName(selectedAttendance.childId)}</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Date:</h4>
              <p>{selectedAttendance && formatDate(selectedAttendance.date)}</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Status:</h4>
              <div className="flex space-x-4">
                <Button
                  variant={selectedAttendance?.present ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    if (selectedAttendance) {
                      setSelectedAttendance({ ...selectedAttendance, present: true });
                    }
                  }}
                >
                  <Check className="h-4 w-4 mr-2" />
                  Present
                </Button>
                <Button
                  variant={!selectedAttendance?.present ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    if (selectedAttendance) {
                      setSelectedAttendance({ ...selectedAttendance, present: false });
                    }
                  }}
                >
                  <X className="h-4 w-4 mr-2" />
                  Absent
                </Button>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-2">Remarks:</h4>
              <Input
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Add remarks (optional)"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateAttendance} disabled={updateAttendance.isPending}>
              {updateAttendance.isPending ? "Updating..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Attendance Record</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this attendance record? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deleteAttendance.isPending}
            >
              {deleteAttendance.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

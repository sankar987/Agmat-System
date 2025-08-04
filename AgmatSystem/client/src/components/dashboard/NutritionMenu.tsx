import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format, startOfWeek, endOfWeek, addDays } from "date-fns";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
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
import { useToast } from "@/hooks/use-toast";
import { cn, formatDate } from "@/lib/utils";
import { NutritionMenu as NutritionMenuType } from "@/lib/types";
import { CalendarIcon, Plus, Edit, Trash2 } from "lucide-react";
import { useAuth } from "@/components/auth/AuthContext";

const formSchema = z.object({
  weekStartDate: z.date({ required_error: "Start date is required" }),
  monday: z.string().min(1, "Monday menu is required"),
  tuesday: z.string().min(1, "Tuesday menu is required"),
  wednesday: z.string().min(1, "Wednesday menu is required"),
  thursday: z.string().min(1, "Thursday menu is required"),
  friday: z.string().min(1, "Friday menu is required"),
  saturday: z.string().min(1, "Saturday menu is required"),
  sunday: z.string().min(1, "Sunday menu is required"),
});

type FormValues = z.infer<typeof formSchema>;

export default function NutritionMenu() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState<NutritionMenuType | null>(null);

  // Fetch all nutrition menus
  const { data: nutritionMenus = [], isLoading } = useQuery({
    queryKey: ["/api/nutrition-menus"],
  });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      weekStartDate: startOfWeek(new Date(), { weekStartsOn: 1 }),
      monday: "",
      tuesday: "",
      wednesday: "",
      thursday: "",
      friday: "",
      saturday: "",
      sunday: "",
    },
  });

  const createNutritionMenu = useMutation({
    mutationFn: async (data: FormValues) => {
      // Calculate week end date as 6 days after start date
      const weekEndDate = endOfWeek(data.weekStartDate, { weekStartsOn: 1 });
      
      const response = await apiRequest("POST", "/api/nutrition-menus", {
        ...data,
        weekEndDate,
        createdBy: user?.id,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/nutrition-menus"] });
      toast({
        title: "Success",
        description: "Nutrition menu created successfully",
      });
      setIsAddDialogOpen(false);
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create nutrition menu",
        variant: "destructive",
      });
    },
  });

  const updateNutritionMenu = useMutation({
    mutationFn: async (data: FormValues & { id: number }) => {
      const { id, ...rest } = data;
      
      // Calculate week end date as 6 days after start date
      const weekEndDate = endOfWeek(rest.weekStartDate, { weekStartsOn: 1 });
      
      const response = await apiRequest("PUT", `/api/nutrition-menus/${id}`, {
        ...rest,
        weekEndDate,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/nutrition-menus"] });
      toast({
        title: "Success",
        description: "Nutrition menu updated successfully",
      });
      setIsEditDialogOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update nutrition menu",
        variant: "destructive",
      });
    },
  });

  const deleteNutritionMenu = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest("DELETE", `/api/nutrition-menus/${id}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/nutrition-menus"] });
      toast({
        title: "Success",
        description: "Nutrition menu deleted successfully",
      });
      setIsDeleteDialogOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete nutrition menu",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormValues) => {
    createNutritionMenu.mutate(data);
  };

  const onEdit = (menu: NutritionMenuType) => {
    setSelectedMenu(menu);
    form.reset({
      weekStartDate: new Date(menu.weekStartDate),
      monday: menu.monday,
      tuesday: menu.tuesday,
      wednesday: menu.wednesday,
      thursday: menu.thursday,
      friday: menu.friday,
      saturday: menu.saturday,
      sunday: menu.sunday,
    });
    setIsEditDialogOpen(true);
  };

  const onUpdate = (data: FormValues) => {
    if (selectedMenu) {
      updateNutritionMenu.mutate({ id: selectedMenu.id, ...data });
    }
  };

  const onDelete = (menu: NutritionMenuType) => {
    setSelectedMenu(menu);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedMenu) {
      deleteNutritionMenu.mutate(selectedMenu.id);
    }
  };

  // Get day names for the week view
  const getDayNamesForWeek = (startDate: Date) => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      days.push(format(addDays(startDate, i), "EEE, MMM d"));
    }
    return days;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Nutrition Menu</h2>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Weekly Menu
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[700px]">
            <DialogHeader>
              <DialogTitle>Create Weekly Nutrition Menu</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="weekStartDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Week Starting From (Monday)</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {form.watch("weekStartDate") && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="monday"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Monday Menu</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Enter menu for Monday"
                              className="min-h-[80px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="tuesday"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tuesday Menu</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Enter menu for Tuesday"
                              className="min-h-[80px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="wednesday"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Wednesday Menu</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Enter menu for Wednesday"
                              className="min-h-[80px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="thursday"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Thursday Menu</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Enter menu for Thursday"
                              className="min-h-[80px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="friday"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Friday Menu</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Enter menu for Friday"
                              className="min-h-[80px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="saturday"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Saturday Menu</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Enter menu for Saturday"
                              className="min-h-[80px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="sunday"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sunday Menu</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Enter menu for Sunday"
                              className="min-h-[80px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsAddDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createNutritionMenu.isPending}>
                    {createNutritionMenu.isPending ? "Saving..." : "Save Menu"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-60">
          <p>Loading nutrition menus...</p>
        </div>
      ) : nutritionMenus.length === 0 ? (
        <Card className="w-full">
          <CardContent className="flex flex-col items-center justify-center h-60">
            <p className="text-muted-foreground mb-4">No nutrition menus found.</p>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Weekly Menu
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          {nutritionMenus.map((menu: NutritionMenuType) => (
            <Card key={menu.id} className="overflow-hidden">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex justify-between items-center">
                  <span>
                    Week of {formatDate(menu.weekStartDate)} to{" "}
                    {formatDate(menu.weekEndDate)}
                  </span>
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="icon" onClick={() => onEdit(menu)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => onDelete(menu)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-1/4">Day</TableHead>
                      <TableHead>Menu</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { day: "Monday", menu: menu.monday },
                      { day: "Tuesday", menu: menu.tuesday },
                      { day: "Wednesday", menu: menu.wednesday },
                      { day: "Thursday", menu: menu.thursday },
                      { day: "Friday", menu: menu.friday },
                      { day: "Saturday", menu: menu.saturday },
                      { day: "Sunday", menu: menu.sunday },
                    ].map((day, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          {day.day} ({getDayNamesForWeek(new Date(menu.weekStartDate))[index]})
                        </TableCell>
                        <TableCell className="whitespace-pre-line">{day.menu}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle>Edit Weekly Nutrition Menu</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onUpdate)} className="space-y-4">
              <FormField
                control={form.control}
                name="weekStartDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Week Starting From (Monday)</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {form.watch("weekStartDate") && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="monday"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Monday Menu</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Enter menu for Monday"
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="tuesday"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tuesday Menu</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Enter menu for Tuesday"
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="wednesday"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Wednesday Menu</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Enter menu for Wednesday"
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="thursday"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Thursday Menu</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Enter menu for Thursday"
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="friday"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Friday Menu</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Enter menu for Friday"
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="saturday"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Saturday Menu</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Enter menu for Saturday"
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="sunday"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sunday Menu</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Enter menu for Sunday"
                            className="min-h-[80px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={updateNutritionMenu.isPending}>
                  {updateNutritionMenu.isPending ? "Updating..." : "Update Menu"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Nutrition Menu</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this nutrition menu? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deleteNutritionMenu.isPending}
            >
              {deleteNutritionMenu.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

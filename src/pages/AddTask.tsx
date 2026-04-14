import { useState } from "react";
import { Pencil, Trash2, Zap } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const AddTask = () => {
  // Initial list data based on your screenshot
  const [tasks, setTasks] = useState([
    {
      id: 1,
      staffName: "DATTA DEVALE",
      details: "REGULAR CUSTOMER DATA",
      startDate: "01/03/2026",
      endDate: "25/03/2026",
      time: "2:18 PM",
      status: "Pending",
      priority: "High",
      department: "2_SALESMAN",
      category: "15 DAY WORK"
    }
  ]);

  // Form state tracking all fields in the "Add Task" UI
  const [formData, setFormData] = useState({
    staffNames: [] as string[],
    department: "",
    details: "",
    startDate: "",
    endDate: "",
    time: "",
    category: "",
    priority: "",
    every: ""
  });

  const handleStaffChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
    setFormData({ ...formData, staffNames: selectedOptions });
  };

  const handleSubmit = () => {
    if (formData.staffNames.length === 0 || !formData.details) {
      toast.error("Please select staff and enter task details");
      return;
    }

    // Map through each selected staff to create individual table entries
    const newEntries = formData.staffNames.map((name) => ({
      id: Date.now() + Math.random(),
      staffName: name,
      details: formData.details,
      startDate: formData.startDate || "dd/mm/yyyy",
      endDate: formData.endDate || "dd/mm/yyyy",
      time: formData.time || "--:-- --",
      status: "Pending",
      priority: formData.priority || "Medium",
      department: formData.department || "Select Department",
      category: formData.category || "Select Category"
    }));

    // Add new tasks to the beginning of the list
    setTasks((prev) => [...newEntries, ...prev]);
    toast.success(`${newEntries.length} task(s) assigned successfully`);
    
    // Reset form after submission
    setFormData({
      staffNames: [],
      department: "",
      details: "",
      startDate: "",
      endDate: "",
      time: "",
      category: "",
      priority: "",
      every: ""
    });
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-6 py-4 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">Manage Tasks</h1>
        </header>

        <div className="p-6 space-y-6">
          {/* ADD TASK FORM */}
          <Card className="shadow-sm border-slate-200">
            <CardHeader className="bg-slate-50/50 border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">Add Task</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase text-slate-500">
                    Select Staff / OR <span className="text-orange-500 font-normal lowercase">(Hold ctrl for multiple selection)</span>
                  </label>
                  <select 
                    multiple 
                    className="w-full border rounded-md p-2 text-xs min-h-[100px] focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.staffNames}
                    onChange={handleStaffChange}
                  >
                    <option value="NIKAM DEEPAK LAXMAN">NIKAM DEEPAK LAXMAN</option>
                    <option value="PATIL ATHARV BHAUSAHEB">PATIL ATHARV BHAUSAHEB</option>
                    <option value="PATIL NILASHA ANIL">PATIL NILASHA ANIL</option>
                    <option value="KURLE NEHA VIJAY">KURLE NEHA VIJAY</option>
                  </select>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase text-slate-500">Select Department</label>
                    <Select onValueChange={(v) => setFormData({...formData, department: v})} value={formData.department}>
                      <SelectTrigger className="h-9 text-xs"><SelectValue placeholder="Select Department" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2_SALESMAN">2_SALESMAN</SelectItem>
                        <SelectItem value="1_ADMIN">1_ADMIN</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase text-slate-500">Task Details</label>
                    <Input 
                      className="h-9 text-xs" 
                      placeholder="Task Details" 
                      value={formData.details}
                      onChange={(e) => setFormData({...formData, details: e.target.value})} 
                    />
                  </div>
                </div>

                <div className="space-y-4">
                   <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold uppercase text-slate-500">Start Date</label>
                        <Input type="date" className="h-9 text-xs" value={formData.startDate} onChange={(e) => setFormData({...formData, startDate: e.target.value})} />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold uppercase text-slate-500">End Date</label>
                        <Input type="date" className="h-9 text-xs" value={formData.endDate} onChange={(e) => setFormData({...formData, endDate: e.target.value})} />
                      </div>
                   </div>
                   <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase text-slate-500">Time</label>
                    <Input type="time" className="h-9 text-xs" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase text-slate-500">Category</label>
                  <Select onValueChange={(v) => setFormData({...formData, category: v})} value={formData.category}>
                    <SelectTrigger className="h-9 text-xs"><SelectValue placeholder="Select Category" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15 DAY WORK">15 DAY WORK</SelectItem>
                      <SelectItem value="DAILY WORK">DAILY WORK</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase text-slate-500">Priority</label>
                  <Select onValueChange={(v) => setFormData({...formData, priority: v})} value={formData.priority}>
                    <SelectTrigger className="h-9 text-xs"><SelectValue placeholder="Select Priority" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase text-slate-500">Every</label>
                  <Select onValueChange={(v) => setFormData({...formData, every: v})} value={formData.every}>
                    <SelectTrigger className="h-9 text-xs"><SelectValue placeholder="Select Priority" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Daily">Daily</SelectItem>
                      <SelectItem value="Weekly">Weekly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4 border-t pt-6">
                <div className="flex items-center gap-2">
                   <label className="text-[11px] font-bold uppercase text-slate-500">Attachment</label>
                   <Input type="file" className="h-9 text-xs w-auto border-none shadow-none focus-visible:ring-0" />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700 h-9 px-8 font-bold text-xs uppercase">Submit</Button>
                  <Button variant="destructive" className="h-9 px-8 font-bold text-xs uppercase" onClick={() => window.location.reload()}>Reset</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* LIST OF TASKS */}
          <Card className="shadow-sm border-slate-200 overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">List of Tasks</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-slate-50/80">
                    <TableRow>
                      <TableHead className="text-[11px] font-bold uppercase py-4">Staff Name</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-4">Tasks Details</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-4">Start Date</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-4">End Date</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-4">Time</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-4 text-center">Status</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-4">Priority</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-4">Department</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-4">Category</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-4 text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tasks.map((task) => (
                      <TableRow key={task.id} className="hover:bg-slate-50 text-[11px] transition-colors">
                        <TableCell className="font-bold text-slate-700">{task.staffName}</TableCell>
                        <TableCell className="max-w-[200px] truncate font-medium text-slate-600">{task.details}</TableCell>
                        <TableCell className="text-slate-500 whitespace-nowrap">{task.startDate}</TableCell>
                        <TableCell className="text-slate-500 whitespace-nowrap">{task.endDate}</TableCell>
                        <TableCell className="text-slate-500 whitespace-nowrap">{task.time}</TableCell>
                        <TableCell className="text-center">
                          <span className="px-2 py-1 rounded bg-slate-100 text-slate-600 font-semibold">{task.status}</span>
                        </TableCell>
                        <TableCell>
                          <span className={`${task.priority === 'High' ? 'text-red-500' : 'text-blue-500'} font-bold`}>{task.priority}</span>
                        </TableCell>
                        <TableCell className="text-slate-500">{task.department}</TableCell>
                        <TableCell className="text-slate-500 font-medium">{task.category}</TableCell>
                        <TableCell className="text-right flex justify-end gap-1.5 py-4">
                          <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="Edit"><Pencil className="h-3.5 w-3.5" /></button>
                          <button 
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded" 
                            title="Delete"
                            onClick={() => setTasks(tasks.filter(t => t.id !== task.id))}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AddTask;
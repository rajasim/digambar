import { useState } from "react";
import { 
  Plus, Pencil, Trash2, FileSpreadsheet, Clock, Calendar 
} from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const StaffShifts = () => {
  // Initial data from screenshot
  const [shifts, setShifts] = useState([
    { 
      id: 1, 
      staffName: "KURLE NEHA VIJAY", 
      shift: "Day", 
      startDate: "2026-01-12", 
      endDate: "2026-02-12", 
      startTime: "10:00", 
      endTime: "19:00" 
    }
  ]);

  const [formData, setFormData] = useState({
    staffName: "",
    startDate: "",
    endDate: "",
    shift: "",
    startTime: "",
    endTime: ""
  });

  const handleSave = () => {
    if (!formData.staffName || !formData.startDate || !formData.startTime) {
      toast.error("Please fill in all shift details");
      return;
    }
    setShifts([...shifts, { ...formData, id: Date.now() }]);
    toast.success("Shift assigned successfully");
    setFormData({ staffName: "", startDate: "", endDate: "", shift: "", startTime: "", endTime: "" });
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="flex flex-col md:flex-row gap-6">
          
          {/* LEFT: ADD STAFF SHIFT FORM */}
          <Card className="w-full md:w-1/3 h-fit shadow-sm border-slate-200">
            <CardHeader className="bg-slate-50/50 border-b py-4">
              <CardTitle className="text-sm font-bold text-slate-700">Add Staff Shift</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600">Staff</label>
                <Select onValueChange={(v) => setFormData({...formData, staffName: v})} value={formData.staffName}>
                  <SelectTrigger><SelectValue placeholder="Select Staff" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="KURLE NEHA VIJAY">KURLE NEHA VIJAY</SelectItem>
                    <SelectItem value="NIKAM DEEPAK LAXMAN">NIKAM DEEPAK LAXMAN</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600">Start Date</label>
                <Input type="date" value={formData.startDate} onChange={(e) => setFormData({...formData, startDate: e.target.value})} />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600">End Date</label>
                <Input type="date" value={formData.endDate} onChange={(e) => setFormData({...formData, endDate: e.target.value})} />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600">Day/Night</label>
                <Select onValueChange={(v) => setFormData({...formData, shift: v})} value={formData.shift}>
                  <SelectTrigger><SelectValue placeholder="Select Shift" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Day">Day</SelectItem>
                    <SelectItem value="Night">Night</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600">Start Time</label>
                <Input type="time" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600">Time End</label>
                <Input type="time" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} />
              </div>

              <div className="flex gap-2 pt-2">
                <Button onClick={handleSave} className="flex-1 bg-blue-600 hover:bg-blue-700 h-10">Submit</Button>
                <Button variant="destructive" className="flex-1 h-10">Reset</Button>
              </div>
            </CardContent>
          </Card>

          {/* RIGHT: LIST OF STAFF SHIFTS */}
          <Card className="flex-1 shadow-sm border-slate-200">
            <CardHeader className="bg-slate-50/50 border-b py-4 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-bold text-slate-700">List of Staff Shifts</CardTitle>
              <Button variant="outline" className="bg-amber-500 hover:bg-amber-600 text-white border-none h-8 text-xs font-bold">
                <FileSpreadsheet className="mr-2 h-3.5 w-3.5" /> Export to Excel
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="p-4 flex items-center justify-between border-b bg-white">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  Show <Input type="number" className="w-14 h-8" defaultValue="10" /> entries
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  Search: <Input className="w-48 h-8" />
                </div>
              </div>
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50 hover:bg-slate-50">
                    <TableHead className="text-[11px] font-bold uppercase">Staff Name</TableHead>
                    <TableHead className="text-[11px] font-bold uppercase">Shift</TableHead>
                    <TableHead className="text-[11px] font-bold uppercase">Start Date</TableHead>
                    <TableHead className="text-[11px] font-bold uppercase">End Date</TableHead>
                    <TableHead className="text-[11px] font-bold uppercase">Start Time</TableHead>
                    <TableHead className="text-[11px] font-bold uppercase">End Time</TableHead>
                    <TableHead className="text-[11px] font-bold uppercase text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {shifts.map((s) => (
                    <TableRow key={s.id} className="text-[11px] hover:bg-slate-50">
                      <TableCell className="font-semibold">{s.staffName}</TableCell>
                      <TableCell>{s.shift}</TableCell>
                      <TableCell>{s.startDate}</TableCell>
                      <TableCell>{s.endDate}</TableCell>
                      <TableCell className="font-medium text-blue-600">{s.startTime}</TableCell>
                      <TableCell className="font-medium text-blue-600">{s.endTime}</TableCell>
                      <TableCell className="text-right flex justify-end gap-1">
                        <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Pencil className="h-3.5 w-3.5" /></button>
                        <button className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 className="h-3.5 w-3.5" /></button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="p-4 border-t flex justify-between items-center text-xs text-slate-500">
                <span>Showing 1 to {shifts.length} of {shifts.length} entries</span>
                <div className="flex gap-1">
                  <Button variant="outline" className="h-8 px-3 text-xs" disabled>Previous</Button>
                  <Button variant="default" className="h-8 w-8 p-0 text-xs bg-blue-600">1</Button>
                  <Button variant="outline" className="h-8 px-3 text-xs" disabled>Next</Button>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
};

export default StaffShifts;
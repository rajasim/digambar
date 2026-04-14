import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Edit, Trash2 } from "lucide-react";
import * as XLSX from "xlsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ShiftsReport = () => {
  const [shifts, setShifts] = useState([
    {
      staffName: "KURLE NEHA VIJAY",
      shift: "Day",
      startDate: "12/Jan/2026",
      endDate: "12/Feb/2026",
      startTime: "10:0",
      endTime: "19:0",
    },
  ]);

  const exportToExcel = () => {
    if (shifts.length === 0) return;
    const worksheet = XLSX.utils.json_to_sheet(shifts);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Staff Shifts");
    XLSX.writeFile(workbook, "Staff_Shifts_Report.xlsx");
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50 text-[13px]">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-6 py-4 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">Shifts Report</h1>
        </header>

        <div className="p-6 flex flex-col lg:flex-row gap-6">
          {/* LEFT: ADD STAFF SHIFT FORM */}
          <Card className="w-full lg:w-80 shadow-sm h-fit border-slate-200">
            <CardHeader className="bg-white border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">Add Staff Shift</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Staff</label>
                <Select>
                  <SelectTrigger className="h-9 text-xs border-slate-300 rounded-sm">
                    <SelectValue placeholder="Select Staff" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="neha">KURLE NEHA VIJAY</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Start Date</label>
                <Input type="date" className="h-9 text-xs border-slate-300 rounded-sm" />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">End Date</label>
                <Input type="date" className="h-9 text-xs border-slate-300 rounded-sm" />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Day/Night</label>
                <Select>
                  <SelectTrigger className="h-9 text-xs border-slate-300 rounded-sm">
                    <SelectValue placeholder="Select Shift" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="day">Day</SelectItem>
                    <SelectItem value="night">Night</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Start Time</label>
                <Input type="time" className="h-9 text-xs border-slate-300 rounded-sm" />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Time End</label>
                <Input type="time" className="h-9 text-xs border-slate-300 rounded-sm" />
              </div>

              <div className="flex gap-2 pt-2">
                <Button className="bg-blue-600 hover:bg-blue-700 h-8 px-4 text-[11px] font-bold rounded-sm">
                  Submit
                </Button>
                <Button variant="destructive" className="bg-red-500 h-8 px-4 text-[11px] font-bold rounded-sm">
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* RIGHT: LIST OF STAFF SHIFTS */}
          <Card className="flex-1 shadow-sm border-slate-200 overflow-hidden">
            <CardHeader className="bg-white border-b py-3 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-bold text-slate-700">List of Staff Shifts</CardTitle>
              <Button 
                onClick={exportToExcel}
                className="bg-amber-500 hover:bg-amber-600 h-8 px-4 text-[11px] font-bold text-slate-900 rounded-sm"
              >
                Export to Excel
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="p-4 flex justify-between items-center bg-white border-b">
                <div className="flex items-center gap-2 text-[12px] text-slate-600">
                  Show <select className="border rounded px-1 h-7"><option>10</option></select> entries
                </div>
                <div className="flex items-center gap-2 text-[12px] text-slate-600">
                  Search: <Input className="w-44 h-8 rounded-sm" />
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-white">
                    <TableRow className="border-b">
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Staff Name</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Shift</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Start Date</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">End Date</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Start Time</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">End Time</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 text-center">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {shifts.map((item, index) => (
                      <TableRow key={index} className="hover:bg-slate-50 border-b">
                        <TableCell className="py-3 border-r">{item.staffName}</TableCell>
                        <TableCell className="py-3 border-r">{item.shift}</TableCell>
                        <TableCell className="py-3 border-r">{item.startDate}</TableCell>
                        <TableCell className="py-3 border-r">{item.endDate}</TableCell>
                        <TableCell className="py-3 border-r">{item.startTime}</TableCell>
                        <TableCell className="py-3 border-r">{item.endTime}</TableCell>
                        <TableCell className="text-center py-3">
                          <div className="flex justify-center gap-2">
                            <button className="text-blue-600 hover:text-blue-800"><Edit className="h-4 w-4" /></button>
                            <button className="text-blue-600 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="p-4 bg-white border-t flex justify-between items-center text-[12px] text-slate-600">
                <span>Showing 1 to {shifts.length} of {shifts.length} entries</span>
                <div className="flex gap-1">
                  <Button variant="outline" className="h-8 px-3 text-[11px]" disabled>Previous</Button>
                  <Button className="h-8 px-3 text-[11px] bg-blue-600">1</Button>
                  <Button variant="outline" className="h-8 px-3 text-[11px]" disabled>Next</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ShiftsReport;
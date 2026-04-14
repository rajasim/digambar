import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const StaffAttendance = () => {
  const [searchParams, setSearchParams] = useState({
    staff: "",
    month: ""
  });

  // Example data structure based on the "Staff Attendace" table requirements
  const [attendanceRecords, setAttendanceRecords] = useState([]);

  const handleSearch = () => {
    if (!searchParams.staff || !searchParams.month) {
      toast.error("Please select both a staff member and a month");
      return;
    }
    // Search logic would go here
    console.log("Filtering attendance for:", searchParams);
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-6 py-4 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">Staff Attendance</h1>
        </header>

        <div className="p-6 flex flex-col lg:flex-row gap-6">
          {/* SEARCH FILTERS */}
          <Card className="w-full lg:w-80 shadow-sm h-fit">
            <CardHeader className="bg-slate-50 border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">Search</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase text-slate-600">Staff</label>
                <Select 
                  onValueChange={(v) => setSearchParams({...searchParams, staff: v})} 
                  value={searchParams.staff}
                >
                  <SelectTrigger className="h-9 text-xs">
                    <SelectValue placeholder="Select Staff" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="NIKAM DEEPAK LAXMAN">NIKAM DEEPAK LAXMAN</SelectItem>
                    <SelectItem value="PATIL ATHARV BHAUSAHEB">PATIL ATHARV BHAUSAHEB</SelectItem>
                    <SelectItem value="PATIL NILASHA ANIL">PATIL NILASHA ANIL</SelectItem>
                    <SelectItem value="KURLE NEHA VIJAY">KURLE NEHA VIJAY</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase text-slate-600">Select Month</label>
                <Input 
                  type="date" 
                  className="h-9 text-xs" 
                  value={searchParams.month} 
                  onChange={(e) => setSearchParams({...searchParams, month: e.target.value})}
                />
              </div>

              <Button 
                onClick={handleSearch} 
                className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 h-9 px-6 text-xs font-bold uppercase"
              >
                Search
              </Button>
            </CardContent>
          </Card>

          {/* ATTENDANCE TABLE */}
          <Card className="flex-1 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50 border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">Staff Attendace</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-slate-50/50">
                    <TableRow>
                      <TableHead className="text-[11px] font-bold uppercase py-4 text-center border-r">In Date</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-4 text-center border-r">Out Date</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-4 text-center border-r">Total Hrs</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-4 text-center">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendanceRecords.length > 0 ? (
                      attendanceRecords.map((record: any, index) => (
                        <TableRow key={index} className="hover:bg-slate-50 text-[11px]">
                          <TableCell className="text-center py-3 border-r">{record.inDate}</TableCell>
                          <TableCell className="text-center py-3 border-r">{record.outDate}</TableCell>
                          <TableCell className="text-center py-3 border-r font-medium text-blue-600">{record.totalHrs}</TableCell>
                          <TableCell className="text-center py-3 font-bold text-emerald-600">{record.status}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-10 text-slate-400 italic text-xs bg-slate-50/30">
                          No data available in table
                        </TableCell>
                      </TableRow>
                    )}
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

export default StaffAttendance;
import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import * as XLSX from "xlsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const RewardReport = () => {
  const [filters, setFilters] = useState({
    staff: "",
    month: "",
    department: "",
  });

  // Mock data for export logic
  const mockData = [
    { Staff: "CHAVAN ARUN ANIL", Month: "March 2026", Department: "2_PHARMACIST", Reward: "Staff Reward", Points: 100 },
  ];

  const handleExport = (rewardType: string) => {
    if (!filters.staff || !filters.month) {
      alert("Please select both Staff and Month before exporting.");
      return;
    }
    
    const worksheet = XLSX.utils.json_to_sheet(mockData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, rewardType);
    XLSX.writeFile(workbook, `${rewardType}_${filters.staff}.xlsx`);
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50 text-[13px]">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-6 py-4 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">Reward Reports</h1>
        </header>

        <div className="p-6">
          <Card className="shadow-sm border-slate-200">
            <CardHeader className="bg-white border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">Reward Reports</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {/* Select Staff */}
                <div className="space-y-2">
                  <label className="text-[12px] font-bold text-slate-900">Select Staff</label>
                  <Select onValueChange={(v) => setFilters({ ...filters, staff: v })}>
                    <SelectTrigger className="h-10 text-xs border-slate-300 rounded-sm">
                      <SelectValue placeholder="Select Staff" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CHAVAN ARUN ANIL">CHAVAN ARUN ANIL</SelectItem>
                      <SelectItem value="NIKAM DEEPAK LAXMAN">NIKAM DEEPAK LAXMAN</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Select Month */}
                <div className="space-y-2">
                  <label className="text-[12px] font-bold text-slate-900">Select Month</label>
                  <Input
                    type="month"
                    className="h-10 text-xs border-slate-300 rounded-sm"
                    onChange={(e) => setFilters({ ...filters, month: e.target.value })}
                  />
                </div>

                {/* Select Department */}
                <div className="space-y-2">
                  <label className="text-[12px] font-bold text-slate-900">Select Department</label>
                  <Select onValueChange={(v) => setFilters({ ...filters, department: v })}>
                    <SelectTrigger className="h-10 text-xs border-slate-300 rounded-sm">
                      <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2_PHARMACIST">2_PHARMACIST</SelectItem>
                      <SelectItem value="1_ADMIN">1_ADMIN</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <Button 
                  onClick={() => handleExport("Staff_Reward")}
                  className="bg-amber-500 hover:bg-amber-600 h-9 px-4 text-[11px] font-bold text-slate-900 rounded-sm"
                >
                  Export Staff Reward
                </Button>
                <Button 
                  onClick={() => handleExport("Surprise_Reward")}
                  className="bg-amber-500 hover:bg-amber-600 h-9 px-4 text-[11px] font-bold text-slate-900 rounded-sm"
                >
                  Export Surprise Reward
                </Button>
                <Button 
                  onClick={() => handleExport("Performance_Reward")}
                  className="bg-amber-500 hover:bg-amber-600 h-9 px-4 text-[11px] font-bold text-slate-900 rounded-sm"
                >
                  Export Performance Reward
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default RewardReport;
import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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

// 1. Make sure this import is exactly like this
import * as XLSX from "xlsx";

const FeedbackReport = () => {
  const [searchData, setSearchData] = useState({ staff: "", month: "" });

  // Mock data for testing (Ensure this isn't empty when you click export!)
  const [feedbacks] = useState([
    { "Feedback Question": "How is the tool?", "Feedback": "Excellent", "Date": "2026-04-14" },
    { "Feedback Question": "Is it fast?", "Feedback": "Very fast", "Date": "2026-04-14" }
  ]);

  const exportToExcel = () => {
    console.log("Export button clicked..."); // Check your F12 console for this!
    
    try {
      if (feedbacks.length === 0) {
        alert("No data to export!");
        return;
      }

      // Create worksheet
      const ws = XLSX.utils.json_to_sheet(feedbacks);
      
      // Create workbook
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Feedback");

      // Fix: Use a simple filename without special characters first to test
      XLSX.writeFile(wb, "FeedbackReport.xlsx");
      
      console.log("Download triggered");
    } catch (error) {
      console.error("Export failed:", error);
      alert("Export failed. Check console for details.");
    }
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50 text-[13px]">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-6 py-4 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">Feedbacks Report</h1>
        </header>

        <div className="p-6 flex flex-col lg:flex-row gap-6">
          <Card className="w-full lg:w-80 shadow-sm h-fit border-slate-200">
            <CardHeader className="bg-white border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">Search</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Staff</label>
                <Select onValueChange={(v) => setSearchData({ ...searchData, staff: v })}>
                  <SelectTrigger className="h-9 text-xs border-slate-300 rounded-sm">
                    <SelectValue placeholder="Select Staff" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="NIKAM">NIKAM DEEPAK LAXMAN</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Select Month</label>
                <Input
                  type="date"
                  className="h-9 text-xs border-slate-300 rounded-sm"
                  onChange={(e) => setSearchData({ ...searchData, month: e.target.value })}
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button className="bg-blue-600 hover:bg-blue-700 h-8 px-4 text-[11px] font-bold rounded-sm">
                  Search
                </Button>
                {/* Ensure onClick is exactly this */}
                <Button 
                  type="button"
                  onClick={() => exportToExcel()} 
                  className="bg-amber-500 hover:bg-amber-600 h-8 px-4 text-[11px] font-bold text-white rounded-sm"
                >
                  Export to Excel
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="flex-1 shadow-sm border-slate-200 overflow-hidden">
            <CardHeader className="bg-white border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">Staff Feedback</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-white">
                  <TableRow className="border-b">
                    <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Feedback Question</TableHead>
                    <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Feedback</TableHead>
                    <TableHead className="text-[12px] font-bold text-slate-800 py-3">Feedback Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {feedbacks.map((fb, index) => (
                    <TableRow key={index} className="hover:bg-slate-50 border-b">
                      <TableCell className="border-r py-2.5">{fb["Feedback Question"]}</TableCell>
                      <TableCell className="border-r py-2.5">{fb["Feedback"]}</TableCell>
                      <TableCell className="py-2.5">{fb["Date"]}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default FeedbackReport;
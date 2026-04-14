import { useState } from "react";
import { Download, Trash2 } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const ImportReport = () => {
  const [reports, setReports] = useState([
    {
      id: 1,
      name: "2024-2025 CONSUMER G.S.T..xlsx",
      link: "2024-2025 CONSUMER G.S.T. FROM NILASHA",
      date: "13/Mar/2025",
    },
    {
      id: 2,
      name: "2024-2025 MEDICINE G.S.T..xlsx",
      link: "2024-2025 MEDICINE G.S.T. FROM NILASHA",
      date: "13/Mar/2025",
    }
  ]);

  const [formData, setFormData] = useState({
    driveLink: "",
    date: "",
  });

  const handleSave = () => {
    if (!formData.date) {
      toast.error("Please select a date");
      return;
    }
    toast.success("Report uploaded successfully!");
    setFormData({ driveLink: "", date: "" });
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50 text-[13px]">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-6 py-4 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">Import Report</h1>
        </header>

        <div className="p-6 space-y-6">
          {/* UPLOAD SECTION */}
          <Card className="shadow-sm border-slate-200">
            <CardHeader className="bg-white border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">Upload Report</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Google Drive Link</label>
                <Input 
                  className="h-9 text-xs rounded-sm border-slate-300" 
                  value={formData.driveLink}
                  onChange={(e) => setFormData({...formData, driveLink: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-900">Upload Report</label>
                  <Input type="file" className="h-9 text-xs p-1 border-slate-300 rounded-sm" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-900">Date</label>
                  <Input 
                    type="date" 
                    className="h-9 text-xs border-slate-300 rounded-sm" 
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 h-9 px-6 font-bold text-[11px] rounded-sm">Save</Button>
                <Button variant="destructive" className="bg-red-500 h-9 px-6 font-bold text-[11px] rounded-sm" onClick={() => setFormData({ driveLink: "", date: "" })}>Reset</Button>
              </div>
            </CardContent>
          </Card>

          {/* LIST SECTION */}
          <Card className="shadow-sm border-slate-200 overflow-hidden">
            <CardHeader className="bg-white border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">List of Reports</CardTitle>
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
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Report Name</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Report Link</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Report Date</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 text-center">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reports.map((report) => (
                      <TableRow key={report.id} className="hover:bg-slate-50 border-b">
                        <TableCell className="text-slate-600 py-3 border-r">{report.name}</TableCell>
                        <TableCell className="text-blue-600 py-3 border-r underline cursor-pointer">{report.link}</TableCell>
                        <TableCell className="text-slate-600 py-3 border-r">{report.date}</TableCell>
                        <TableCell className="text-center py-3">
                          <div className="flex justify-center gap-3">
                            <button className="text-blue-600 hover:text-blue-800"><Download className="h-4 w-4" /></button>
                            <button className="text-blue-600 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                          </div>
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

export default ImportReport;
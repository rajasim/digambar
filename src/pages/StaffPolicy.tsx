import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Edit, Trash2 } from "lucide-react";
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

const StaffPolicy = () => {
  const [policies, setPolicies] = useState([
    {
      policyName: "औषधे खरेदी करताना लक्षात ठेवावयाचे मुद्दे",
      department: "1_PURCHES DEPT",
      link: "https://docs.google.com/document/d/1PiO6w42rRXeCvAdCqvCtjBaryqodfOJv0s0F2s93Iqc/edit?tab=t.0",
    },
    {
      policyName: "VIP ग्राहकांसाठी खास सुविधा (VIP Customer Shop Suvidha)",
      department: "2_SALESMAN",
      link: "https://docs.google.com/document/d/1y3roMrrdEgTLo0T7ZEGa2MFXQIDM16JHblpzSi8ML5M/edit?tab=t.0",
    },
  ]);

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50 text-[13px]">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-6 py-4 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">Staff Policy</h1>
        </header>

        <div className="p-6 space-y-6">
          {/* ADD STAFF POLICY FORM */}
          <Card className="shadow-sm border-slate-200">
            <CardHeader className="bg-white border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">Add Staff Policy</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-[12px] font-bold text-slate-900">Select Department</label>
                  <Select>
                    <SelectTrigger className="h-10 text-xs border-slate-300 rounded-sm">
                      <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1_PURCHES">1_PURCHES DEPT</SelectItem>
                      <SelectItem value="2_SALESMAN">2_SALESMAN</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-[12px] font-bold text-slate-900">Staff Policy</label>
                  <Input 
                    placeholder="Enter Policy Name"
                    className="h-10 text-xs border-slate-300 rounded-sm" 
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[12px] font-bold text-slate-900">Bulk Upload</label>
                    <span className="text-blue-600 text-[11px] cursor-pointer hover:underline">Download Demo</span>
                  </div>
                  <div className="flex gap-2">
                    <Input 
                      type="file" 
                      className="h-10 text-xs border-slate-300 rounded-sm p-1 flex-1" 
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-[12px] font-bold text-slate-900">Google Drive Link</label>
                  <Input 
                    placeholder="Paste Google Drive link here"
                    className="h-10 text-xs border-slate-300 rounded-sm" 
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="bg-blue-600 hover:bg-blue-700 h-9 px-6 text-[12px] font-bold rounded-sm text-white">
                  Submit
                </Button>
                <Button variant="destructive" className="bg-red-500 h-9 px-6 text-[12px] font-bold rounded-sm text-white">
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* LIST OF STAFF POLICIES TABLE */}
          <Card className="shadow-sm border-slate-200 overflow-hidden">
            <CardHeader className="bg-white border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">List of Staff Policies</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="p-4 flex justify-between items-center bg-white border-b text-[12px]">
                <div className="flex items-center gap-2 text-slate-600">
                  Show <select className="border rounded px-1 h-7"><option>10</option></select> entries
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  Search: <Input className="w-44 h-8 rounded-sm ml-1" />
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-white">
                    <TableRow className="border-b">
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Staff Policy</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r w-32">Department</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Google Drive Link</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 text-center w-24">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {policies.map((item, index) => (
                      <TableRow key={index} className="hover:bg-slate-50 border-b">
                        <TableCell className="py-3 border-r align-top">{item.policyName}</TableCell>
                        <TableCell className="py-3 border-r align-top whitespace-nowrap">{item.department}</TableCell>
                        <TableCell className="py-3 border-r align-top">
                          <a 
                            href={item.link} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-blue-600 hover:underline break-all"
                          >
                            {item.link}
                          </a>
                        </TableCell>
                        <TableCell className="py-3 text-center align-top">
                          <div className="flex justify-center gap-2">
                            <button className="text-blue-600 hover:text-blue-800">
                              <Edit className="h-4 w-4" />
                            </button>
                            <button className="text-blue-600 hover:text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="p-4 bg-white border-t flex justify-between items-center text-[12px] text-slate-600">
                <span>Showing 1 to {policies.length} of {policies.length} entries</span>
                <div className="flex gap-1">
                  <Button variant="outline" className="h-8 px-3 text-[11px]" disabled>Previous</Button>
                  <Button className="h-8 px-3 text-[11px] bg-blue-600 text-white">1</Button>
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

export default StaffPolicy;
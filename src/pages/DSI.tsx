import { useState } from "react";
import { Pencil, Trash2, Download } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

const DSI = () => {
  // Initial list data based on your screenshot
  const [dsiList, setDsiList] = useState([
    { id: 1, name: "DATTA DEVALE", dept: "", priority: "0", problem: "hd", status: "false" },
    { id: 2, name: "AMBI KRISHNA MAHADEV", dept: "", priority: "0", problem: "hd", status: "false" },
    { id: 3, name: "BHORE AKASH SHAMUVEL", dept: "", priority: "0", problem: "hd", status: "false" },
    { id: 4, name: "HOWALE PRANAY RAJENDRA", dept: "", priority: "0", problem: "hd", status: "false" },
    { id: 5, name: "CHAVAN ARUN ANIL", dept: "", priority: "0", problem: "hd", status: "false" }
  ]);

  const [formData, setFormData] = useState({
    staffNames: [] as string[],
    department: "",
    problem: "",
    priority: "",
    message: "",
    isSolved: false
  });

  const handleStaffChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
    setFormData({ ...formData, staffNames: selectedOptions });
  };

  const handleSubmit = () => {
    if (formData.staffNames.length === 0 || !formData.problem) {
      toast.error("Please select staff and enter the problem details");
      return;
    }

    const newEntries = formData.staffNames.map((name) => ({
      id: Date.now() + Math.random(),
      name: name,
      dept: formData.department,
      priority: formData.priority || "0",
      problem: formData.problem,
      status: formData.isSolved ? "true" : "false"
    }));

    setDsiList((prev) => [...newEntries, ...prev]);
    toast.success("DSI records added successfully");
    
    // Reset form
    setFormData({ staffNames: [], department: "", problem: "", priority: "", message: "", isSolved: false });
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50 text-[13px]">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-6 py-4 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">Add DSI</h1>
        </header>

        <div className="p-6 flex flex-col lg:flex-row gap-6">
          {/* LEFT SIDE: ADD DSI FORM */}
          <Card className="w-full lg:w-96 shadow-sm h-fit border-slate-200">
            <CardHeader className="bg-white border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700 font-sans">Add DSI</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Select Staff / OR</label>
                <select 
                  multiple 
                  className="w-full border rounded-sm p-2 h-32 text-xs focus:ring-1 focus:ring-blue-500 outline-none border-slate-300"
                  value={formData.staffNames}
                  onChange={handleStaffChange}
                >
                  <option value="NIKAM DEEPAK LAXMAN">NIKAM DEEPAK LAXMAN</option>
                  <option value="PATIL ATHARV BHAUSAHEB">PATIL ATHARV BHAUSAHEB</option>
                  <option value="PATIL NILASHA ANIL">PATIL NILASHA ANIL</option>
                  <option value="KURLE NEHA VIJAY">KURLE NEHA VIJAY</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Department</label>
                <Select onValueChange={(v) => setFormData({...formData, department: v})} value={formData.department}>
                  <SelectTrigger className="h-9 text-xs border-slate-300 rounded-sm"><SelectValue placeholder="Select Department" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2_SALESMAN">2_SALESMAN</SelectItem>
                    <SelectItem value="1_ADMIN">1_ADMIN</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Problem</label>
                <Input className="h-9 text-xs border-slate-300 rounded-sm" value={formData.problem} onChange={(e) => setFormData({...formData, problem: e.target.value})} />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Priority</label>
                <Select onValueChange={(v) => setFormData({...formData, priority: v})} value={formData.priority}>
                  <SelectTrigger className="h-9 text-xs border-slate-300 rounded-sm"><SelectValue placeholder="Select Priority" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0</SelectItem>
                    <SelectItem value="1">1</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Message</label>
                <Input className="h-9 text-xs border-slate-300 rounded-sm" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Status (Solved/Unsolved)</label>
                <div className="flex items-center space-x-2 border rounded-sm p-3 w-12 h-12 justify-center border-slate-300">
                  <Checkbox checked={formData.isSolved} onCheckedChange={(c) => setFormData({...formData, isSolved: !!c})} />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Document</label>
                <Input type="file" className="h-9 text-xs p-1 border-slate-300 rounded-sm" />
              </div>

              <div className="flex gap-2 pt-2">
                <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700 h-9 px-4 font-bold text-[11px] rounded-sm uppercase flex-1">Submit</Button>
                <Button variant="destructive" className="bg-red-500 h-9 px-4 font-bold text-[11px] rounded-sm uppercase" onClick={() => setFormData({ staffNames: [], department: "", problem: "", priority: "", message: "", isSolved: false })}>Reset</Button>
              </div>
            </CardContent>
          </Card>

          {/* RIGHT SIDE: LIST OF DSI */}
          <Card className="flex-1 shadow-sm border-slate-200 overflow-hidden">
            <CardHeader className="bg-white border-b py-3 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-bold text-slate-700 font-sans">List of DSI</CardTitle>
              <Button className="bg-amber-500 hover:bg-amber-600 h-8 text-[11px] font-bold text-white px-3 rounded-sm">Export to Excel</Button>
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
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Department Name</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Priority</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Problem</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Status</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 text-center">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dsiList.map((item) => (
                      <TableRow key={item.id} className="hover:bg-slate-50 border-b">
                        <TableCell className="text-slate-600 py-2.5 border-r font-medium uppercase">{item.name}</TableCell>
                        <TableCell className="text-slate-600 py-2.5 border-r uppercase">{item.dept}</TableCell>
                        <TableCell className="text-slate-600 py-2.5 border-r">{item.priority}</TableCell>
                        <TableCell className="text-slate-600 py-2.5 border-r">{item.problem}</TableCell>
                        <TableCell className="text-slate-600 py-2.5 border-r">{item.status}</TableCell>
                        <TableCell className="text-center py-2.5">
                          <div className="flex justify-center gap-2">
                            <button className="p-1 text-blue-600"><Pencil className="h-4 w-4" /></button>
                            <button className="p-1 text-blue-600"><Trash2 className="h-4 w-4" /></button>
                            <button className="p-1 text-blue-600"><Download className="h-4 w-4" /></button>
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

export default DSI;
import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Edit, Trash2, X } from "lucide-react";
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

const StaffsReport = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [staffList] = useState([
    {
      firm: "DIGAMBER MEDICAL",
      department: "2_PHARMACIST",
      role: "Staff",
      name: "NIKAM DEEPAK LAXMAN",
      mobile: "9422380074",
      email: "deepaknk555@gmail.com",
      idName: "DN",
      password: "DN",
      account: "46993"
    }
  ]);

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(staffList);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Staff");
    XLSX.writeFile(wb, "Staff_Report.xlsx");
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50 text-[13px]">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto relative">
        <header className="bg-white border-b px-6 py-4 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">Staffs Report</h1>
        </header>

        <div className="p-6">
          {/* MAIN TABLE CARD */}
          <Card className="shadow-sm border-slate-200 overflow-hidden">
            <CardHeader className="bg-white border-b py-3 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-bold text-slate-700">List Of Staff</CardTitle>
              <div className="flex gap-2">
                <Button 
                  onClick={() => setShowAddForm(true)} 
                  className="bg-green-600 hover:bg-green-700 h-8 px-3 text-[11px] font-bold rounded-sm flex items-center gap-1"
                >
                  <Plus className="h-3 w-3" /> Add New
                </Button>
                <Button 
                  onClick={exportToExcel}
                  className="bg-amber-500 hover:bg-amber-600 h-8 px-4 text-[11px] font-bold text-slate-900 rounded-sm"
                >
                  Export to Excel
                </Button>
              </div>
            </CardHeader>
            
            <CardContent className="p-0">
              <div className="p-4 flex justify-between items-center bg-white border-b">
                <div className="text-slate-600">Show 10 entries</div>
                <div className="flex items-center gap-2 text-slate-600">
                  Search: <Input className="w-44 h-8 rounded-sm ml-1" />
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-white">
                    <TableRow className="border-b">
                      <TableHead className="font-bold border-r">Firm</TableHead>
                      <TableHead className="font-bold border-r">Department</TableHead>
                      <TableHead className="font-bold border-r">Staff Name</TableHead>
                      <TableHead className="font-bold border-r">Mobile Number</TableHead>
                      <TableHead className="font-bold border-r">Staff Id</TableHead>
                      <TableHead className="font-bold text-center">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {staffList.map((staff, idx) => (
                      <TableRow key={idx} className="hover:bg-slate-50 border-b">
                        <TableCell className="border-r uppercase">{staff.firm}</TableCell>
                        <TableCell className="border-r">{staff.department}</TableCell>
                        <TableCell className="border-r font-medium">{staff.name}</TableCell>
                        <TableCell className="border-r">{staff.mobile}</TableCell>
                        <TableCell className="border-r">{staff.idName}</TableCell>
                        <TableCell className="text-center">
                          <div className="flex justify-center gap-2">
                            <Edit className="h-4 w-4 text-blue-600 cursor-pointer" />
                            <Trash2 className="h-4 w-4 text-blue-600 cursor-pointer" />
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

        {/* OVERLAY FORM (ADD NEW STAFF) */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4">
            <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white shadow-2xl">
              <CardHeader className="border-b flex flex-row items-center justify-between py-3">
                <CardTitle className="text-blue-600 font-bold">Add/Update Staff</CardTitle>
                <X className="h-5 w-5 cursor-pointer text-slate-500" onClick={() => setShowAddForm(false)} />
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <form className="space-y-6 text-[12px]">
                  {/* Basic Info */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold">Firm</label>
                      <Select><SelectTrigger className="h-9"><SelectValue placeholder="Select Firm" /></SelectTrigger></Select>
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold">Department</label>
                      <Select><SelectTrigger className="h-9"><SelectValue placeholder="Select Dept" /></SelectTrigger></Select>
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold">Joining Date</label>
                      <Input type="date" className="h-9" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold">Staff Name</label>
                      <Input className="h-9" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold">Email ID</label>
                      <Input className="h-9" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold">Mobile Number</label>
                      <Input className="h-9" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold">User Name/Staff Id</label>
                      <Input className="h-9" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold">Password</label>
                      <Input type="password" className="h-9" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold">Staff Role</label>
                      <Select><SelectTrigger className="h-9"><SelectValue placeholder="Select Role" /></SelectTrigger></Select>
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="space-y-3 pt-4 border-t">
                    <h3 className="text-red-600 font-bold">Card/Account Number</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Input placeholder="Adhar Card Number" className="h-9" />
                      <Input placeholder="PAN Card Number" className="h-9" />
                      <Input placeholder="Account Number" className="h-9" />
                    </div>
                  </div>

                  {/* Documents */}
                  <div className="space-y-3 pt-4 border-t">
                    <h3 className="text-red-600 font-bold">Other Documents</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {["Adhar Front", "Adhar Back", "PAN Photo", "Bank Passbook", "Staff Photo", "Digital Sign"].map(doc => (
                        <div key={doc}>
                          <label className="text-[10px] block mb-1">{doc}</label>
                          <Input type="file" className="h-8 text-[10px] p-1" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Insurance */}
                  <div className="space-y-3 pt-4 border-t">
                    <h3 className="text-red-600 font-bold">Insurance Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Input placeholder="Insurance Details" className="h-9" />
                      <Input type="date" placeholder="Start Date" className="h-9" />
                      <Input type="date" placeholder="End Date" className="h-9" />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button type="button" className="bg-blue-600 h-9 px-8 font-bold">Submit</Button>
                    <Button type="button" variant="destructive" className="h-9 px-8 font-bold" onClick={() => setShowAddForm(false)}>Cancel</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
};

export default StaffsReport;
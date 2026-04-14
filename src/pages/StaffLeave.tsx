import { useState } from "react";
import { Plus, CheckCircle, XCircle, Search, FileSpreadsheet } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const StaffLeave = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [leaveList, setLeaveList] = useState<any[]>([]); // Starts empty as per screenshot

  const [formData, setFormData] = useState({
    staffName: "",
    startDate: "",
    endDate: "",
    subject: "",
    others: ""
  });

  const handleSave = () => {
    if (!formData.staffName || !formData.startDate || !formData.endDate) {
      toast.error("Please fill in the required fields");
      return;
    }

    const newEntry = {
      ...formData,
      id: Date.now(),
      status: "Pending"
    };

    setLeaveList([newEntry, ...leaveList]);
    setIsModalOpen(false);
    setFormData({ staffName: "", startDate: "", endDate: "", subject: "", others: "" });
    toast.success("Leave request submitted");
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-6 py-4 flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">List of Staff Leave</h1>
          
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-emerald-600 hover:bg-emerald-700 h-9 font-bold">
                <Plus className="mr-2 h-4 w-4" /> Add New
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] bg-white">
              <DialogHeader>
                <DialogTitle className="text-lg font-bold border-b pb-2">Create Leave Entry</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase text-slate-500">Staff Name</label>
                  <Select onValueChange={(v) => setFormData({...formData, staffName: v})} value={formData.staffName}>
                    <SelectTrigger><SelectValue placeholder="Select Staff" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="NIKAM DEEPAK LAXMAN">NIKAM DEEPAK LAXMAN</SelectItem>
                      <SelectItem value="PATIL ATHARV BHAUSAHEB">PATIL ATHARV BHAUSAHEB</SelectItem>
                      <SelectItem value="PATIL NILASHA ANIL">PATIL NILASHA ANIL</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase text-slate-500">Start Date</label>
                    <Input type="date" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase text-slate-500">End Date</label>
                    <Input type="date" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase text-slate-500">Subject / Reason</label>
                  <Input placeholder="Enter reason for leave" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase text-slate-500">Others / Remarks</label>
                  <Textarea placeholder="Additional details..." value={formData.others} onChange={e => setFormData({...formData, others: e.target.value})} />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button onClick={handleSave} className="flex-1 bg-blue-600 hover:bg-blue-700 font-bold h-10">Submit Leave</Button>
                  <Button variant="destructive" onClick={() => setIsModalOpen(false)} className="flex-1 font-bold h-10">Cancel</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </header>

        <div className="p-6">
          <Card className="shadow-sm border-slate-200">
            <CardHeader className="bg-slate-50/50 border-b py-3 flex flex-row items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  Show <Input type="number" className="w-14 h-8" defaultValue="10" /> entries
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                Search: <Input className="w-48 h-8" />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead className="text-[11px] font-bold uppercase">Staff Name</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase">Start Date</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase">End Date</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase">Subject</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase">Others</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase">Status</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase text-right">Approve / Reject</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leaveList.length > 0 ? (
                      leaveList.map((leave) => (
                        <TableRow key={leave.id} className="text-[11px] hover:bg-slate-50">
                          <TableCell className="font-bold">{leave.staffName}</TableCell>
                          <TableCell>{leave.startDate}</TableCell>
                          <TableCell>{leave.endDate}</TableCell>
                          <TableCell>{leave.subject}</TableCell>
                          <TableCell>{leave.others}</TableCell>
                          <TableCell>
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-bold">
                              {leave.status}
                            </span>
                          </TableCell>
                          <TableCell className="text-right flex justify-end gap-1">
                            <button className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded" title="Approve"><CheckCircle className="h-4 w-4" /></button>
                            <button className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Reject"><XCircle className="h-4 w-4" /></button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-10 text-slate-400 italic text-xs">
                          No data available in table
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
              <div className="p-4 border-t flex justify-between items-center text-[11px] text-slate-500">
                <span>Showing {leaveList.length > 0 ? 1 : 0} to {leaveList.length} of {leaveList.length} entries</span>
                <div className="flex gap-1">
                  <Button variant="outline" className="h-7 px-3 text-[10px]" disabled>Previous</Button>
                  <Button variant="outline" className="h-7 px-3 text-[10px]" disabled>Next</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default StaffLeave;
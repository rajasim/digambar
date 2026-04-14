import { useState } from "react";
import { 
  Plus, Pencil, Trash2, FileSpreadsheet, Upload, 
  CreditCard, FileText, ShieldCheck, Users, Lock, User 
} from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

// FULL DATA FROM ALL SCREENSHOTS
const initialStaff = [
  { id: 1, firm: "DIGAMBER MEDICAL", department: "2_PHARMACIST", role: "Staff", staffName: "NIKAM DEEPAK LAXMAN", mobileNumber: "9422380074", emailId: "deepaknk555@gmail.com", username: "DN", password: "DN", accountNumber: "46993" },
  { id: 2, firm: "DIGAMBER MEDICAL", department: "2_PHARMACIST", role: "Staff", staffName: "PATIL ATHARV BHAUSAHEB", mobileNumber: "8857896733", emailId: "atharvpatil7515@gmail.com", username: "AP", password: "AP", accountNumber: "13399" },
  { id: 3, firm: "DIGAMBER MEDICAL", department: "2_PHARMACIST", role: "Staff", staffName: "PATIL NILASHA ANIL", mobileNumber: "7447570705", emailId: "patilnilasha@gmail.com", username: "NP", password: "NP", accountNumber: "1111111111111111" },
  { id: 4, firm: "DIGAMBER MEDICAL", department: "2_PHARMACIST", role: "Staff", staffName: "KURLE NEHA VIJAY", mobileNumber: "9405285805", emailId: "nehakurle123@gmail.com", username: "NK", password: "NK", accountNumber: "777777777777777" },
  { id: 5, firm: "DIGAMBER MEDICAL", department: "2_PHARMACIST", role: "Staff", staffName: "BHOSALE SAGAR GANAPATI", mobileNumber: "8080250902", emailId: "bhosalesagarsgb1205@gmail.com", username: "SB", password: "SB", accountNumber: "555555555555555" },
  { id: 6, firm: "DIGAMBER MEDICAL", department: "2_PHARMACIST", role: "Staff", staffName: "HARUGUDE JAY", mobileNumber: "9551959898", emailId: "athrvpatil7515@gmail.com", username: "JH", password: "JH", accountNumber: "1111111111111111" }
];

const StaffManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [staffList, setStaffList] = useState(initialStaff);
  const [editingId, setEditingId] = useState<number | null>(null);

  // FULL FORM STATE
  const [formData, setFormData] = useState({
    firm: "", department: "", joiningDate: "", staffName: "", address: "",
    emailId: "", mobileNumber: "", dob: "", username: "", education: "",
    skill: "", role: "", password: "", adharNumber: "", panNumber: "",
    accountNumber: "", insuranceDetails: "", insuranceStart: "", insuranceEnd: ""
  });

  const handleOpenModal = (staff?: any) => {
    if (staff) {
      setFormData({ ...staff });
      setEditingId(staff.id);
    } else {
      setFormData({
        firm: "DIGAMBER MEDICAL", department: "2_PHARMACIST", joiningDate: "", staffName: "", address: "",
        emailId: "", mobileNumber: "", dob: "", username: "", education: "",
        skill: "", role: "Staff", password: "", adharNumber: "", panNumber: "",
        accountNumber: "", insuranceDetails: "", insuranceStart: "", insuranceEnd: ""
      });
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.staffName || !formData.mobileNumber || !formData.username) {
      toast.error("Name, Mobile, and Username are required!");
      return;
    }

    if (editingId) {
      setStaffList(prev => prev.map(s => s.id === editingId ? { ...formData, id: editingId } : s));
      toast.success("Staff updated successfully");
    } else {
      setStaffList(prev => [{ ...formData, id: Date.now() }, ...prev]);
      toast.success("New staff added");
    }
    setIsModalOpen(false);
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50">
      <DashboardSidebar />
      <main className="flex-1 overflow-x-hidden">
        <header className="bg-white border-b px-6 py-4 flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">List Of Staff</h1>
          <div className="flex gap-2">
            <Button onClick={() => handleOpenModal()} className="bg-emerald-600 hover:bg-emerald-700 h-9">
              <Plus className="mr-2 h-4 w-4" /> Add New
            </Button>
            <Button variant="outline" className="border-amber-500 text-amber-600 hover:bg-amber-50 h-9">
              <FileSpreadsheet className="mr-2 h-4 w-4" /> Export to Excel
            </Button>
          </div>
        </header>

        <div className="p-4">
          <Card className="shadow-sm border-slate-200">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead className="text-[11px] font-bold uppercase whitespace-nowrap">Firm</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase whitespace-nowrap">Department</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase whitespace-nowrap">Role</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase whitespace-nowrap">Staff Name</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase whitespace-nowrap">Mobile Number</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase whitespace-nowrap">Email ID</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase whitespace-nowrap text-blue-600">Staff Id/User</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase whitespace-nowrap text-blue-600">Password</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase whitespace-nowrap">Account Number</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {staffList.map((s) => (
                      <TableRow key={s.id} className="hover:bg-slate-50 transition-colors">
                        <TableCell className="text-[11px] whitespace-nowrap">{s.firm}</TableCell>
                        <TableCell className="text-[11px] whitespace-nowrap">{s.department}</TableCell>
                        <TableCell className="text-[11px]">{s.role}</TableCell>
                        <TableCell className="text-[11px] font-bold whitespace-nowrap">{s.staffName}</TableCell>
                        <TableCell className="text-[11px]">{s.mobileNumber}</TableCell>
                        <TableCell className="text-[11px] text-slate-500 italic">{s.emailId}</TableCell>
                        <TableCell className="text-[11px] font-bold text-blue-700 bg-blue-50/50">{s.username}</TableCell>
                        <TableCell className="text-[11px] font-bold text-blue-700 bg-blue-50/50">{s.password}</TableCell>
                        <TableCell className="text-[11px]">{s.accountNumber}</TableCell>
                        <TableCell className="text-right flex justify-end gap-1">
                          <button onClick={() => handleOpenModal(s)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Pencil className="h-3.5 w-3.5" /></button>
                          <button onClick={() => setStaffList(prev => prev.filter(i => i.id !== s.id))} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 className="h-3.5 w-3.5" /></button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* --- ADD/UPDATE MODAL --- */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-5xl max-h-[95vh] overflow-y-auto bg-white p-0">
            <DialogHeader className="p-6 border-b bg-slate-50/50">
              <DialogTitle className="text-lg font-bold">Add/Update Staff</DialogTitle>
            </DialogHeader>
            
            <div className="p-6 space-y-8">
              {/* SECTION: GENERAL INFO */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600">Firm</label>
                  <Select onValueChange={(v) => setFormData({...formData, firm: v})} value={formData.firm}>
                    <SelectTrigger><SelectValue placeholder="Select Firm" /></SelectTrigger>
                    <SelectContent><SelectItem value="DIGAMBER MEDICAL">DIGAMBER MEDICAL</SelectItem></SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600">Department</label>
                  <Select onValueChange={(v) => setFormData({...formData, department: v})} value={formData.department}>
                    <SelectTrigger><SelectValue placeholder="Select Department" /></SelectTrigger>
                    <SelectContent><SelectItem value="2_PHARMACIST">2_PHARMACIST</SelectItem></SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600">Joining Date</label>
                  <Input type="date" value={formData.joiningDate} onChange={e => setFormData({...formData, joiningDate: e.target.value})} />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600">Staff Name</label>
                  <Input value={formData.staffName} onChange={e => setFormData({...formData, staffName: e.target.value.toUpperCase()})} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600">Address</label>
                  <Input value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600">Email ID</label>
                  <Input value={formData.emailId} onChange={e => setFormData({...formData, emailId: e.target.value})} />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600">Mobile Number</label>
                  <Input value={formData.mobileNumber} onChange={e => setFormData({...formData, mobileNumber: e.target.value})} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600">Date of Birth</label>
                  <Input type="date" value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600 text-blue-600">User Name/Staff Id</label>
                  <Input value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600">Education</label>
                  <Input value={formData.education} onChange={e => setFormData({...formData, education: e.target.value})} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600">Skill</label>
                  <Input value={formData.skill} onChange={e => setFormData({...formData, skill: e.target.value})} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600">Staff Role</label>
                  <Select onValueChange={(v) => setFormData({...formData, role: v})} value={formData.role}>
                    <SelectTrigger><SelectValue placeholder="Select Staff Role" /></SelectTrigger>
                    <SelectContent><SelectItem value="Staff">Staff</SelectItem><SelectItem value="Admin">Admin</SelectItem></SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase text-slate-600 text-blue-600">Password</label>
                  <Input type="text" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
                </div>
              </div>

              {/* SECTION: ACCOUNTS */}
              <div className="pt-4 border-t">
                <h3 className="text-sm font-bold text-red-600 mb-4 flex items-center gap-2 uppercase tracking-tight"><CreditCard className="h-4 w-4" /> Card/Account Number</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Input placeholder="Adhar Card Number" value={formData.adharNumber} onChange={e => setFormData({...formData, adharNumber: e.target.value})} />
                  <Input placeholder="PAN Card Number" value={formData.panNumber} onChange={e => setFormData({...formData, panNumber: e.target.value})} />
                  <Input placeholder="Account Number" value={formData.accountNumber} onChange={e => setFormData({...formData, accountNumber: e.target.value})} />
                </div>
              </div>

              {/* SECTION: DOCUMENTS */}
              <div className="pt-4 border-t">
                <h3 className="text-sm font-bold text-red-600 mb-4 flex items-center gap-2 uppercase tracking-tight"><FileText className="h-4 w-4" /> Other Documents</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['Adhar Front', 'Adhar Back', 'PAN', 'Bank Passbook', 'Staff Photo', 'Staff DigitalSign'].map(doc => (
                    <div key={doc} className="p-3 border rounded-lg bg-slate-50/30 flex flex-col items-center gap-2">
                      <label className="text-[10px] font-bold uppercase text-slate-500">{doc} Photo</label>
                      <label className="w-full cursor-pointer bg-white border border-slate-200 hover:border-blue-400 rounded p-2 text-center text-[10px] flex items-center justify-center gap-1 transition-colors">
                        <Upload className="h-3 w-3" /> Choose File
                        <input type="file" className="hidden" />
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION: INSURANCE */}
              <div className="pt-4 border-t">
                <h3 className="text-sm font-bold text-red-600 mb-4 flex items-center gap-2 uppercase tracking-tight"><ShieldCheck className="h-4 w-4" /> Insurance Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6">
                  <Input placeholder="Insurance Details" value={formData.insuranceDetails} onChange={e => setFormData({...formData, insuranceDetails: e.target.value})} />
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Start Date</label>
                    <Input type="date" value={formData.insuranceStart} onChange={e => setFormData({...formData, insuranceStart: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">End Date</label>
                    <Input type="date" value={formData.insuranceEnd} onChange={e => setFormData({...formData, insuranceEnd: e.target.value})} />
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t sticky bottom-0 bg-white pb-2">
                <Button onClick={handleSave} className="flex-1 h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold">Submit</Button>
                <Button onClick={() => setIsModalOpen(false)} variant="destructive" className="flex-1 h-11 font-bold">Reset</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

export default StaffManagement;
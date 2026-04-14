import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Pencil, Trash2, CalendarCheck, Plus, RotateCcw, FileX, CheckSquare, Square } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

interface FollowUp {
  id: number;
  fromStaff: string;
  toName: string;
  department: string;
  date: string;
  message: string;
  isRead: boolean;
}

const initialFollowUps: FollowUp[] = [
  { id: 1, fromStaff: "DD", toName: "DD", department: "2_SALESMAN", date: "10/Mar/2026 09:46 AM", message: "AALDATA ON RECORD", isRead: false },
  { id: 2, fromStaff: "KRISHNA", toName: "KRISHNA", department: "2_SALESMAN", date: "10/Mar/2026 09:46 AM", message: "AALDATA ON RECORD", isRead: false },
  { id: 3, fromStaff: "BA", toName: "BA", department: "2_SALESMAN", date: "10/Mar/2026 09:46 AM", message: "AALDATA ON RECORD", isRead: false },
];

const FollowUpManagement = () => {
  const [followUps, setFollowUps] = useState<FollowUp[]>(initialFollowUps);
  const [selectedStaff, setSelectedStaff] = useState<string[]>([]);
  const [dept, setDept] = useState("");
  const [message, setMessage] = useState("");
  const [isRead, setIsRead] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const staffList = ["NIKAM DEEPAK LAXMAN", "PATIL ATHARV BHAUSAHEB", "PATIL NILASHA ANIL", "KURLE NEHA VIJAY"];

  const handleSave = () => {
    if (selectedStaff.length === 0 || !dept || !message.trim()) {
      toast.error("Please select staff, department, and enter a message");
      return;
    }

    const now = new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });

    if (editingId !== null) {
      setFollowUps(prev => prev.map(f => f.id === editingId ? { ...f, department: dept, message: message.toUpperCase(), isRead } : f));
      toast.success("Follow up updated");
      setEditingId(null);
    } else {
      const newEntries = selectedStaff.map((staff, index) => ({
        id: Date.now() + index,
        fromStaff: "ADMIN",
        toName: staff.split(' ')[0], // Short name logic
        department: dept,
        date: now,
        message: message.toUpperCase(),
        isRead: isRead
      }));
      setFollowUps(prev => [...newEntries, ...prev]);
      toast.success("Follow up(s) saved successfully");
    }
    handleReset();
  };

  const handleReset = () => {
    setSelectedStaff([]);
    setDept("");
    setMessage("");
    setIsRead(false);
    setEditingId(null);
  };

  const filtered = followUps.filter(f => f.toName.toLowerCase().includes(search.toLowerCase()) || f.message.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex items-stretch min-h-screen w-full bg-background">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="border-b border-border/50 bg-card/50 backdrop-blur-md px-6 py-5">
          <h1 className="text-xl font-bold">Follow Up / Message Configuration</h1>
        </header>

        <div className="p-6 space-y-6">
          <Card className="border-0 shadow-lg bg-card/80">
            <CardHeader><CardTitle className="text-base font-semibold">Add/Update Follow Up</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-orange-500 uppercase">Select Staff (Hold ctrl for multiple)</label>
                  <select 
                    multiple 
                    className="w-full h-32 rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary"
                    value={selectedStaff}
                    onChange={(e) => setSelectedStaff(Array.from(e.target.selectedOptions, option => option.value))}
                  >
                    {staffList.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-muted-foreground">Select Department</label>
                    <Select value={dept} onValueChange={setDept}>
                      <SelectTrigger><SelectValue placeholder="Select Department" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2_SALESMAN">2_SALESMAN</SelectItem>
                        <SelectItem value="7_ALL">7_ALL</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center gap-4 pt-4">
                    <label className="text-xs font-bold uppercase text-muted-foreground">Is Read</label>
                    <button onClick={() => setIsRead(!isRead)} className="transition-transform active:scale-90">
                      {isRead ? <CheckSquare className="h-8 w-8 text-primary" /> : <Square className="h-8 w-8 text-muted-foreground" />}
                    </button>
                  </div>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Follow Up Message</label>
                  <Textarea placeholder="Enter message..." value={message} onChange={e => setMessage(e.target.value)} className="h-24" />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button onClick={handleSave} className="px-8">Save</Button>
                <Button onClick={handleReset} variant="destructive" className="px-8">Reset</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-card/80">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base font-semibold">List of Follow Up/Message</CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 h-8 w-64 text-xs" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-border/40 overflow-hidden">
                <Table>
                  <TableHeader className="bg-muted/40">
                    <TableRow>
                      <TableHead className="text-[11px] font-bold">From Staff</TableHead>
                      <TableHead className="text-[11px] font-bold">To Name</TableHead>
                      <TableHead className="text-[11px] font-bold">Department</TableHead>
                      <TableHead className="text-[11px] font-bold">Date</TableHead>
                      <TableHead className="text-[11px] font-bold">Follow Msg</TableHead>
                      <TableHead className="text-[11px] font-bold">Status</TableHead>
                      <TableHead className="text-right text-[11px] font-bold">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((f) => (
                      <TableRow key={f.id} className="hover:bg-primary/[0.02]">
                        <TableCell className="text-xs">{f.fromStaff}</TableCell>
                        <TableCell className="text-xs">{f.toName}</TableCell>
                        <TableCell className="text-xs">{f.department}</TableCell>
                        <TableCell className="text-xs whitespace-nowrap">{f.date}</TableCell>
                        <TableCell className="text-xs font-medium">{f.message}</TableCell>
                        <TableCell>
                          <span className={`text-sm font-bold ${f.isRead ? 'text-green-500' : 'text-red-500'}`}>
                            {f.isRead ? 'Read' : 'Unread'}
                          </span>
                        </TableCell>
                        <TableCell className="text-right flex justify-end gap-1">
                          <button onClick={() => {setDept(f.department); setMessage(f.message); setIsRead(f.isRead); setEditingId(f.id);}} className="p-2 text-primary hover:bg-primary/10 rounded-lg"><Pencil className="h-3.5 w-3.5" /></button>
                          <button onClick={() => setFollowUps(prev => prev.filter(i => i.id !== f.id))} className="p-2 text-destructive hover:bg-destructive/10 rounded-lg"><Trash2 className="h-3.5 w-3.5" /></button>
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

export default FollowUpManagement;
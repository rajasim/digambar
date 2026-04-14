import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Pencil, Trash2, TrendingUp, Plus, RotateCcw, FileX } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";

interface PerformancePoint {
  id: number;
  name: string;
  marks: string;
}

const initialData: PerformancePoint[] = [
  { id: 1, name: "सतत व्यस्त राहतो ( ५ मार्क )", marks: "5" },
  { id: 2, name: "आव्हाने, नवीन जबाबदाऱ्या स्वीकारतो. ( १० मार्क )", marks: "10" },
  { id: 3, name: "काम समाधानकारकपणे पार पाडण्याचे कौशल्य आणि क्षमता ( ५ मार्क )", marks: "5" },
  { id: 4, name: "कामाची अचूकता, नीटनेटकेपणा आणि समयसूचकता ( ५ मार्क )", marks: "5" },
  { id: 5, name: "कामाची प्रेरणा. ( ५ मार्क )", marks: "5" },
  { id: 6, name: "कामाच्या ठिकाणी कर्तव्ये आणि प्रक्रियांचे पालन ( ५ मार्क )", marks: "5" },
  { id: 7, name: "कामाच्या ठिकाणी पुढाकार घेतो ( ५ मार्क )", marks: "5" },
  { id: 8, name: "कामाच्या ठिकाणी वक्तशीरपणा ( ५ मार्क )", marks: "5" },
  { id: 9, name: "कार्यात्मक उद्दिष्ट साध्य करणे ( ५ मार्क )", marks: "5" },
  { id: 10, name: "ड्रेस कोड नियमित घालणे ( ५ मार्क )", marks: "5" },
];

const PerformanceManagement = () => {
  const [points, setPoints] = useState<PerformancePoint[]>(initialData);
  const [performanceName, setPerformanceName] = useState("");
  const [marks, setMarks] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const handleSave = () => {
    if (!performanceName.trim() || !marks.trim()) {
      toast.error("Please fill in both fields");
      return;
    }

    if (editingId !== null) {
      setPoints(prev => prev.map(p => p.id === editingId ? { ...p, name: performanceName, marks } : p));
      toast.success("Updated successfully");
      setEditingId(null);
    } else {
      setPoints(prev => [...prev, { id: Date.now(), name: performanceName, marks }]);
      toast.success("Added successfully");
    }
    handleReset();
  };

  const handleReset = () => {
    setPerformanceName("");
    setMarks("");
    setEditingId(null);
  };

  const filtered = points.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex items-stretch min-h-screen w-full bg-background">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <motion.header 
          className="border-b border-border/50 bg-card/50 backdrop-blur-md px-6 py-5 lg:px-8"
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        >
          <div className="ml-12 lg:ml-0">
            <h1 className="text-xl font-bold">Performance Reward Points</h1>
            <p className="text-xs text-muted-foreground">Master Config &rsaquo; <span className="font-medium text-primary">Performance</span></p>
          </div>
        </motion.header>

        <div className="p-4 lg:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  {editingId ? "Update Point" : "Add Performance Point"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Performance Name</label>
                  <Input placeholder="Enter criteria..." value={performanceName} onChange={(e) => setPerformanceName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Marks</label>
                  <Input placeholder="e.g. 5" value={marks} onChange={(e) => setMarks(e.target.value)} />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button onClick={handleSave} className="flex-1">Save</Button>
                  <Button onClick={handleReset} variant="outline">Reset</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2 border-0 shadow-lg bg-card/80 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base font-semibold">List of Points</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 h-8 w-48 text-xs" />
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-[11px] font-bold uppercase">Performance Name</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase w-20">Marks</TableHead>
                      <TableHead className="text-right text-[11px] font-bold uppercase w-24">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <AnimatePresence>
                      {filtered.map((p) => (
                        <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border/30 hover:bg-primary/[0.02]">
                          <TableCell className="text-xs font-medium">{p.name}</TableCell>
                          <TableCell className="text-xs font-bold text-primary">{p.marks}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <button onClick={() => {setPerformanceName(p.name); setMarks(p.marks); setEditingId(p.id);}} className="p-2 text-primary hover:bg-primary/10 rounded-lg"><Pencil className="h-3.5 w-3.5" /></button>
                              <button onClick={() => setPoints(prev => prev.filter(item => item.id !== p.id))} className="p-2 text-destructive hover:bg-destructive/10 rounded-lg"><Trash2 className="h-3.5 w-3.5" /></button>
                            </div>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PerformanceManagement;
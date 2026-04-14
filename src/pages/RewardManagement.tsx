import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Pencil, Trash2, Gift, Plus, RotateCcw, FileX } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

interface Reward {
  id: number;
  instruction: string;
  department: string;
}

const initialRewards: Reward[] = [
  { id: 1, instruction: "ADVANCE BOOK RECORD (5)", department: "5_EXCEL ALL FORMAT" },
  { id: 2, instruction: "ALL PRODUCT KNOWLAGE (5)", department: "2_PHARMACIST" },
  { id: 3, instruction: "ALL ROUNDER WORK (7)", department: "7_ALL" },
  { id: 4, instruction: "ATTITUDE AND SKILL (7)", department: "7_ALL" },
  { id: 5, instruction: "BASIC MEDICINE KNOWALGE (5)", department: "2_SALESMAN" },
];

const RewardManagement = () => {
  const [rewards, setRewards] = useState<Reward[]>(initialRewards);
  const [instruction, setInstruction] = useState("");
  const [selectedDept, setSelectedDept] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const handleSave = () => {
    if (!instruction.trim() || !selectedDept) {
      toast.error("Please fill in Reward Point and Select Department");
      return;
    }

    if (editingId !== null) {
      setRewards((prev) =>
        prev.map((r) =>
          r.id === editingId
            ? { ...r, instruction: instruction.trim().toUpperCase(), department: selectedDept }
            : r
        )
      );
      toast.success("Reward Point updated!");
      setEditingId(null);
    } else {
      const newReward: Reward = {
        id: Date.now(),
        instruction: instruction.trim().toUpperCase(),
        department: selectedDept,
      };
      setRewards((prev) => [...prev, newReward]);
      toast.success("Reward Point added successfully!");
    }
    setInstruction("");
    setSelectedDept("");
  };

  const handleEdit = (reward: Reward) => {
    setInstruction(reward.instruction);
    setSelectedDept(reward.department);
    setEditingId(reward.id);
  };

  const handleDelete = (id: number) => {
    setRewards((prev) => prev.filter((r) => r.id !== id));
    toast.success("Reward point deleted");
  };

  const handleReset = () => {
    setInstruction("");
    setSelectedDept("");
    setEditingId(null);
  };

  const filtered = rewards.filter(
    (r) =>
      r.instruction.toLowerCase().includes(search.toLowerCase()) ||
      r.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex items-stretch min-h-screen w-full bg-background">
      <DashboardSidebar />

      <main className="flex-1 overflow-y-auto">
        <motion.header
          className="border-b border-border/50 bg-card/50 backdrop-blur-md px-6 py-5 lg:px-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="ml-12 lg:ml-0">
            <h1 className="text-xl font-bold text-foreground">Reward Point Configuration</h1>
            <p className="text-xs text-muted-foreground">
              Master Config &rsaquo; <span className="font-medium text-primary">Rewards</span>
            </p>
          </div>
        </motion.header>

        <div className="p-4 lg:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Form Section */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-base font-semibold text-foreground">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <Gift className="h-4 w-4 text-primary" />
                    </div>
                    {editingId ? "Update Reward" : "Add Reward Point"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                      Reward Point (Instruction)
                    </label>
                    <Input
                      placeholder="e.g. WORK HARD (5)"
                      value={instruction}
                      onChange={(e) => setInstruction(e.target.value)}
                      className="h-11 border-border/60 bg-background/60"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                      Select Department
                    </label>
                    <Select value={selectedDept} onValueChange={setSelectedDept}>
                      <SelectTrigger className="h-11 border-border/60 bg-background/60">
                        <SelectValue placeholder="Select Department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7_ALL">7_ALL</SelectItem>
                        <SelectItem value="2_PHARMACIST">2_PHARMACIST</SelectItem>
                        <SelectItem value="2_SALESMAN">2_SALESMAN</SelectItem>
                        <SelectItem value="5_EXCEL ALL FORMAT">5_EXCEL ALL FORMAT</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button onClick={handleSave} className="flex-1 h-10 gap-2 btn-press">
                      <Plus className="h-4 w-4" /> {editingId ? "Update" : "Submit"}
                    </Button>
                    <Button onClick={handleReset} variant="outline" className="h-10 gap-2 btn-press">
                      <RotateCcw className="h-4 w-4" /> Reset
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* List Section */}
            <motion.div className="lg:col-span-2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <CardTitle className="text-base font-semibold text-foreground">
                      List of Reward Points
                    </CardTitle>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                      <Input
                        placeholder="Search instruction or dept..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-8 w-56 pl-9 text-xs border-border/60 bg-background/60"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="rounded-lg border border-border/40 overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/40">
                          <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                            Instruction
                          </TableHead>
                          <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                            Department
                          </TableHead>
                          <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground text-right w-28">
                            Action
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <AnimatePresence>
                          {filtered.length > 0 ? (
                            filtered.map((r) => (
                              <motion.tr
                                key={r.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="border-b border-border/30 hover:bg-primary/[0.03]"
                              >
                                <TableCell className="text-xs font-semibold text-foreground">
                                  {r.instruction}
                                </TableCell>
                                <TableCell className="text-[11px] text-muted-foreground font-medium">
                                  {r.department}
                                </TableCell>
                                <TableCell className="text-right">
                                  <div className="flex justify-end gap-1">
                                    <button
                                      onClick={() => handleEdit(r)}
                                      className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                                    >
                                      <Pencil className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDelete(r.id)}
                                      className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </TableCell>
                              </motion.tr>
                            ))
                          ) : (
                            <TableRow>
                              <TableCell colSpan={3} className="h-40 text-center">
                                <FileX className="mx-auto h-7 w-7 mb-2 text-muted-foreground" />
                                <span className="text-muted-foreground text-xs">No reward data found</span>
                              </TableCell>
                            </TableRow>
                          )}
                        </AnimatePresence>
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RewardManagement;
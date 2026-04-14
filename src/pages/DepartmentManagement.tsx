import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Pencil, Trash2, Briefcase, Plus, RotateCcw, FileX } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

interface Department {
  id: number;
  name: string;
}

const initialDepartments: Department[] = [
  { id: 1, name: "ADMINISTRATION" },
  { id: 2, name: "HUMAN RESOURCES" },
  { id: 3, name: "FINANCE & ACCOUNTS" },
  { id: 4, name: "OPERATIONS" },
];

const DepartmentManagement = () => {
  const [departments, setDepartments] = useState<Department[]>(initialDepartments);
  const [deptName, setDeptName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [entriesCount, setEntriesCount] = useState("10");

  const filtered = departments.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  const displayed = filtered.slice(0, parseInt(entriesCount));

  const handleSave = () => {
    if (!deptName.trim()) {
      toast.error("Please enter a department name");
      return;
    }
    if (editingId !== null) {
      setDepartments((prev) =>
        prev.map((d) => (d.id === editingId ? { ...d, name: deptName.trim().toUpperCase() } : d))
      );
      toast.success("Department updated successfully!");
      setEditingId(null);
    } else {
      const newDept: Department = {
        id: Date.now(),
        name: deptName.trim().toUpperCase(),
      };
      setDepartments((prev) => [...prev, newDept]);
      toast.success("Department added successfully!");
    }
    setDeptName("");
  };

  const handleEdit = (dept: Department) => {
    setDeptName(dept.name);
    setEditingId(dept.id);
  };

  const handleDelete = (id: number) => {
    setDepartments((prev) => prev.filter((d) => d.id !== id));
    toast.success("Department deleted successfully!");
  };

  const handleReset = () => {
    setDeptName("");
    setEditingId(null);
  };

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
            <h1 className="text-xl font-bold text-foreground">Department Management</h1>
            <p className="text-xs text-muted-foreground">
              Master Config &rsaquo; <span className="font-medium text-primary">Department</span>
            </p>
          </div>
        </motion.header>

        <div className="p-4 lg:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-base font-semibold text-foreground">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <Briefcase className="h-4 w-4 text-primary" />
                    </div>
                    {editingId ? "Update Department" : "Add Department"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground uppercase">Dept Name</label>
                    <Input
                      placeholder="Enter department name..."
                      value={deptName}
                      onChange={(e) => setDeptName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSave()}
                      className="h-11 border-border/60 bg-background/60"
                    />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button onClick={handleSave} className="flex-1 h-10 gap-2 btn-press">
                      <Plus className="h-4 w-4" /> {editingId ? "Update" : "Save"}
                    </Button>
                    <Button onClick={handleReset} variant="outline" className="h-10 gap-2 btn-press">
                      <RotateCcw className="h-4 w-4" /> Reset
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div className="lg:col-span-2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <CardTitle className="text-base font-semibold">List of Departments</CardTitle>
                    <div className="flex items-center gap-3">
                      <Select value={entriesCount} onValueChange={setEntriesCount}>
                        <SelectTrigger className="h-8 w-[70px] text-xs"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="5">5</SelectItem>
                          <SelectItem value="10">10</SelectItem>
                        </SelectContent>
                      </Select>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                        <Input
                          placeholder="Search..."
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          className="h-8 w-40 pl-9 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="rounded-lg border border-border/40 overflow-hidden">
                    <Table>
                      <TableHeader><TableRow className="bg-muted/40"><TableHead className="w-16">#</TableHead><TableHead>Name</TableHead><TableHead className="text-right w-28">Actions</TableHead></TableRow></TableHeader>
                      <TableBody>
                        <AnimatePresence>
                          {displayed.length > 0 ? displayed.map((dept, idx) => (
                            <motion.tr key={dept.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -20 }} className="border-b border-border/30 hover:bg-primary/[0.03]">
                              <TableCell className="text-xs">{idx + 1}</TableCell>
                              <TableCell className="text-sm font-medium">{dept.name}</TableCell>
                              <TableCell className="text-right">
                                <div className="flex justify-end gap-1">
                                  <button onClick={() => handleEdit(dept)} className="p-2 text-primary hover:bg-primary/10 rounded-lg"><Pencil className="h-3.5 w-3.5" /></button>
                                  <button onClick={() => handleDelete(dept.id)} className="p-2 text-destructive hover:bg-destructive/10 rounded-lg"><Trash2 className="h-3.5 w-3.5" /></button>
                                </div>
                              </TableCell>
                            </motion.tr>
                          )) : (
                            <TableRow><TableCell colSpan={3} className="h-40 text-center text-muted-foreground"><FileX className="mx-auto h-7 w-7 mb-2" />No Results</TableCell></TableRow>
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

export default DepartmentManagement;
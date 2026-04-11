import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Pencil, Trash2, Building2, Plus, RotateCcw, FileX } from "lucide-react";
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

interface Firm {
  id: number;
  name: string;
}

const initialFirms: Firm[] = [
  { id: 1, name: "DATTA DIGAMBER" },
  { id: 2, name: "DIGAMBER ENTERPRISES" },
  { id: 3, name: "DIGAMBER MEDICAL" },
  { id: 4, name: "DMGS EDUCATION SOLUTION" },
  { id: 5, name: "DMGS WELNESS PVT LTD" },
];

const FirmManagement = () => {
  const [firms, setFirms] = useState<Firm[]>(initialFirms);
  const [firmName, setFirmName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [entriesCount, setEntriesCount] = useState("10");

  const filtered = firms.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  const displayed = filtered.slice(0, parseInt(entriesCount));

  const handleSave = () => {
    if (!firmName.trim()) {
      toast.error("Please enter a firm name");
      return;
    }
    if (editingId !== null) {
      setFirms((prev) =>
        prev.map((f) => (f.id === editingId ? { ...f, name: firmName.trim().toUpperCase() } : f))
      );
      toast.success("Firm updated successfully!");
      setEditingId(null);
    } else {
      const newFirm: Firm = {
        id: Date.now(),
        name: firmName.trim().toUpperCase(),
      };
      setFirms((prev) => [...prev, newFirm]);
      toast.success("Firm added successfully!");
    }
    setFirmName("");
  };

  const handleEdit = (firm: Firm) => {
    setFirmName(firm.name);
    setEditingId(firm.id);
  };

  const handleDelete = (id: number) => {
    setFirms((prev) => prev.filter((f) => f.id !== id));
    toast.success("Firm deleted successfully!");
  };

  const handleReset = () => {
    setFirmName("");
    setEditingId(null);
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-background">
      <DashboardSidebar />

      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <motion.header
          className="border-b border-border/50 bg-card/50 backdrop-blur-md px-6 py-5 lg:px-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="ml-12 lg:ml-0">
            <h1 className="text-xl font-bold text-foreground">Firm Management</h1>
            <p className="text-xs text-muted-foreground">
              Master Config &rsaquo; <span className="font-medium text-primary">Firm</span>
            </p>
          </div>
        </motion.header>

        <div className="p-4 lg:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* ── Left: Add/Update Form ── */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-base font-semibold text-foreground">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <Building2 className="h-4 w-4 text-primary" />
                    </div>
                    {editingId ? "Update Firm" : "Add New Firm"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Firm Name
                    </label>
                    <Input
                      placeholder="Enter firm name..."
                      value={firmName}
                      onChange={(e) => setFirmName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSave()}
                      className="h-11 border-border/60 bg-background/60 focus:border-primary focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button
                      onClick={handleSave}
                      className="flex-1 h-10 gap-2 btn-press shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all"
                    >
                      <Plus className="h-4 w-4" />
                      {editingId ? "Update" : "Save"}
                    </Button>
                    <Button
                      onClick={handleReset}
                      variant="outline"
                      className="h-10 gap-2 btn-press border-border/60 hover:bg-destructive/5 hover:text-destructive hover:border-destructive/30 transition-all"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Reset
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* ── Right: Data Table ── */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <CardTitle className="text-base font-semibold text-foreground">
                      List of Firms
                    </CardTitle>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground whitespace-nowrap">Show</span>
                        <Select value={entriesCount} onValueChange={setEntriesCount}>
                          <SelectTrigger className="h-8 w-[70px] text-xs border-border/60 bg-background/60">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="5">5</SelectItem>
                            <SelectItem value="10">10</SelectItem>
                            <SelectItem value="25">25</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                        <Input
                          placeholder="Search firms..."
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          className="h-8 w-40 pl-9 text-xs border-border/60 bg-background/60 focus:border-primary transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="rounded-lg border border-border/40 overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/40 hover:bg-muted/40">
                          <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground w-16">
                            #
                          </TableHead>
                          <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Firm Name
                          </TableHead>
                          <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground text-right w-28">
                            Actions
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <AnimatePresence>
                          {displayed.length > 0 ? (
                            displayed.map((firm, idx) => (
                              <motion.tr
                                key={firm.id}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2, delay: idx * 0.03 }}
                                className={`border-b border-border/30 transition-colors hover:bg-primary/[0.03] ${
                                  idx % 2 === 0 ? "bg-transparent" : "bg-muted/20"
                                }`}
                              >
                                <TableCell className="text-xs font-medium text-muted-foreground">
                                  {idx + 1}
                                </TableCell>
                                <TableCell className="text-sm font-medium text-foreground">
                                  {firm.name}
                                </TableCell>
                                <TableCell className="text-right">
                                  <div className="flex items-center justify-end gap-1">
                                    <button
                                      onClick={() => handleEdit(firm)}
                                      className="btn-press rounded-lg p-2 text-primary hover:bg-primary/10 transition-colors"
                                      title="Edit"
                                    >
                                      <Pencil className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDelete(firm.id)}
                                      className="btn-press rounded-lg p-2 text-destructive hover:bg-destructive/10 transition-colors"
                                      title="Delete"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </TableCell>
                              </motion.tr>
                            ))
                          ) : (
                            <TableRow>
                              <TableCell colSpan={3} className="h-40">
                                <div className="flex flex-col items-center justify-center gap-3 text-muted-foreground">
                                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted/50">
                                    <FileX className="h-7 w-7" />
                                  </div>
                                  <div className="text-center">
                                    <p className="text-sm font-medium">No results found</p>
                                    <p className="text-xs mt-0.5">Try adjusting your search term</p>
                                  </div>
                                </div>
                              </TableCell>
                            </TableRow>
                          )}
                        </AnimatePresence>
                      </TableBody>
                    </Table>
                  </div>
                  <div className="flex items-center justify-between pt-3">
                    <p className="text-[11px] text-muted-foreground">
                      Showing {displayed.length} of {filtered.length} entries
                    </p>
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

export default FirmManagement;

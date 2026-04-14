import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Pencil, Trash2, FolderCog, Plus, RotateCcw, FileX, Clock } from "lucide-react";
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

interface Category {
  id: number;
  name: string;
}

// Updated data to match your screenshot
const initialCategories: Category[] = [
  { id: 1, name: "15 DAY WORK" },
  { id: 2, name: "1DAY WORK" },
  { id: 3, name: "30 DAY WORK" },
  { id: 4, name: "7 DAY WORK" },
  { id: 5, name: "REPORT_6" },
  { id: 6, name: "TARGET" },
];

const CategoryManagement = () => {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [catName, setCatName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [entriesCount, setEntriesCount] = useState("10");

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const displayed = filtered.slice(0, parseInt(entriesCount));

  const handleSave = () => {
    if (!catName.trim()) {
      toast.error("Please enter a category name");
      return;
    }

    if (editingId !== null) {
      setCategories((prev) =>
        prev.map((c) => (c.id === editingId ? { ...c, name: catName.trim().toUpperCase() } : c))
      );
      toast.success("Category updated!");
      setEditingId(null);
    } else {
      const newCat: Category = {
        id: Date.now(),
        name: catName.trim().toUpperCase(),
      };
      setCategories((prev) => [...prev, newCat]);
      toast.success("Category added!");
    }
    setCatName("");
  };

  const handleEdit = (cat: Category) => {
    setCatName(cat.name);
    setEditingId(cat.id);
  };

  const handleDelete = (id: number) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    toast.success("Category deleted!");
  };

  const handleReset = () => {
    setCatName("");
    setEditingId(null);
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-background">
      <DashboardSidebar />

      <main className="flex-1 overflow-y-auto">
        {/* Header Style kept from old version */}
        <motion.header
          className="border-b border-border/50 bg-card/50 backdrop-blur-md px-6 py-5 lg:px-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="ml-12 lg:ml-0">
            <h1 className="text-xl font-bold text-foreground">Category Management</h1>
            <p className="text-xs text-muted-foreground">
              Master Config &rsaquo; <span className="font-medium text-primary">Work Categories</span>
            </p>
          </div>
        </motion.header>

        <div className="p-4 lg:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Left Column: Form (Old Style) */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-base font-semibold text-foreground">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <FolderCog className="h-4 w-4 text-primary" />
                    </div>
                    {editingId ? "Update Category" : "Add Category"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Category Name
                    </label>
                    <Input
                      placeholder="e.g. 15 DAY WORK"
                      value={catName}
                      onChange={(e) => setCatName(e.target.value)}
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

            {/* Right Column: List (Old Style) */}
            <motion.div className="lg:col-span-2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="border-0 shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <CardTitle className="text-base font-semibold text-foreground">
                      List of Categories
                    </CardTitle>
                    <div className="flex items-center gap-3">
                      <Select value={entriesCount} onValueChange={setEntriesCount}>
                        <SelectTrigger className="h-8 w-[70px] text-xs border-border/60 bg-background/60">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10">10</SelectItem>
                          <SelectItem value="25">25</SelectItem>
                        </SelectContent>
                      </Select>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                        <Input
                          placeholder="Search..."
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          className="h-8 w-40 pl-9 text-xs border-border/60 bg-background/60"
                        />
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="rounded-lg border border-border/40 overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/40">
                          <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground w-16">
                            #
                          </TableHead>
                          <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Category Name
                          </TableHead>
                          <TableHead className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground text-right w-28">
                            Action
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <AnimatePresence>
                          {displayed.length > 0 ? (
                            displayed.map((cat, idx) => (
                              <motion.tr
                                key={cat.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="border-b border-border/30 hover:bg-primary/[0.03]"
                              >
                                <TableCell className="text-xs font-medium text-muted-foreground">
                                  {idx + 1}
                                </TableCell>
                                <TableCell className="text-sm font-medium text-foreground">
                                  {cat.name}
                                </TableCell>
                                <TableCell className="text-right">
                                  <div className="flex justify-end gap-1">
                                    <button
                                      onClick={() => handleEdit(cat)}
                                      className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                                    >
                                      <Pencil className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDelete(cat.id)}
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
                                <span className="text-muted-foreground text-xs">No entries found</span>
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

export default CategoryManagement;
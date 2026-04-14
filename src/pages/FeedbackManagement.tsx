import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Pencil, Trash2, MessageSquare, Plus, RotateCcw, FileX } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";

interface FeedbackItem {
  id: number;
  question: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
}

const initialData: FeedbackItem[] = [
  { 
    id: 1, 
    question: "सेल वाढण्यासाठी तुम्ही काय कराल (2)", 
    option1: "Data update karna", 
    option2: "Keep it up", 
    option3: "Cash tally", 
    option4: "Time energy high quality" 
  },
  { 
    id: 2, 
    question: "ACCOUNT मध्ये सर्वांचा सहभाग आहे का ? (3)", 
    option1: "HEAD PERSON", 
    option2: "PHARMACIST", 
    option3: "SALESMAN", 
    option4: "OTHER" 
  },
  { 
    id: 3, 
    question: "COUSTMER फास्ट होण्यासाठी कप्पे योग्य लावणे ? (2)", 
    option1: "होय", 
    option2: "नाही", 
    option3: "कधीतरी लावतो", 
    option4: "विसरतो" 
  }
];

const FeedbackManagement = () => {
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>(initialData);
  const [formData, setFormData] = useState({
    question: "", option1: "", option2: "", option3: "", option4: ""
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const handleSave = () => {
    if (!formData.question.trim() || !formData.option1.trim()) {
      toast.error("Please fill in the Question and at least Option 1");
      return;
    }
    if (editingId !== null) {
      setFeedbacks(prev => prev.map(f => f.id === editingId ? { ...formData, id: editingId } : f));
      toast.success("Updated successfully");
      setEditingId(null);
    } else {
      setFeedbacks(prev => [...prev, { ...formData, id: Date.now() }]);
      toast.success("Added successfully");
    }
    setFormData({ question: "", option1: "", option2: "", option3: "", option4: "" });
  };

  const filtered = feedbacks.filter(f => f.question.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex items-stretch min-h-screen w-full bg-background">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="border-b border-border/50 bg-card/50 backdrop-blur-md px-6 py-5">
          <h1 className="text-xl font-bold">Feedback Management</h1>
        </header>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
          <Card className="lg:col-span-1 border-0 shadow-lg bg-card/80">
            <CardHeader><CardTitle className="text-base font-semibold">Add Feedback</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Question" value={formData.question} onChange={e => setFormData({...formData, question: e.target.value})} />
              <Input placeholder="Option 1" value={formData.option1} onChange={e => setFormData({...formData, option1: e.target.value})} />
              <Input placeholder="Option 2" value={formData.option2} onChange={e => setFormData({...formData, option2: e.target.value})} />
              <Input placeholder="Option 3" value={formData.option3} onChange={e => setFormData({...formData, option3: e.target.value})} />
              <Input placeholder="Option 4" value={formData.option4} onChange={e => setFormData({...formData, option4: e.target.value})} />
              <Button onClick={handleSave} className="w-full">Submit</Button>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3 border-0 shadow-lg bg-card/80">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base font-semibold">List of Feedback</CardTitle>
              <Input placeholder="Search..." className="w-48 h-8" value={search} onChange={e => setSearch(e.target.value)} />
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow>
                  <TableHead>Question</TableHead>
                  <TableHead>Option 1</TableHead>
                  <TableHead>Option 2</TableHead>
                  <TableHead>Option 3</TableHead>
                  <TableHead>Option 4</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {filtered.map(f => (
                    <TableRow key={f.id}>
                      <TableCell className="text-xs">{f.question}</TableCell>
                      <TableCell className="text-[10px]">{f.option1}</TableCell>
                      <TableCell className="text-[10px]">{f.option2}</TableCell>
                      <TableCell className="text-[10px]">{f.option3}</TableCell>
                      <TableCell className="text-[10px]">{f.option4}</TableCell>
                      <TableCell className="text-right flex justify-end gap-1">
                        <button onClick={() => {setFormData(f); setEditingId(f.id);}} className="text-primary p-1"><Pencil className="h-4 w-4" /></button>
                        <button onClick={() => setFeedbacks(prev => prev.filter(i => i.id !== f.id))} className="text-destructive p-1"><Trash2 className="h-4 w-4" /></button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default FeedbackManagement;
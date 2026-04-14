import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const MotivationalMessages = () => {
  const [points, setPoints] = useState([
    { id: 1, text: "321", date: "27/Oct/2024" },
    { id: 2, text: "Good afternoon", date: "15/Nov/2021" },
    { id: 3, text: "Good Morning", date: "28/Aug/2021" },
    { id: 4, text: "Good morning", date: "29/Aug/2021" }
  ]);

  const [formData, setFormData] = useState({
    point: "",
    date: "",
    videoLink: "",
  });

  const handleSave = () => {
    if (!formData.point || !formData.date) {
      toast.error("Please enter the motivational point and date");
      return;
    }

    const newPoint = {
      id: Date.now(),
      text: formData.point,
      date: new Date(formData.date).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }).replace(/ /g, '/'),
    };

    setPoints([newPoint, ...points]);
    toast.success("Motivational point sent to all staff!");
    setFormData({ point: "", date: "", videoLink: "" });
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50 text-[13px]">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-6 py-4 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">Motivational Points</h1>
        </header>

        <div className="p-6 flex flex-col lg:flex-row gap-6">
          {/* LEFT: ADD FORM SIDEBAR */}
          <Card className="w-full lg:w-96 shadow-sm h-fit border-slate-200">
            <CardHeader className="bg-white border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700 font-sans">Add Motivational Point</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Motivational Point</label>
                <Input 
                  className="h-9 text-xs rounded-sm border-slate-300"
                  value={formData.point}
                  onChange={(e) => setFormData({...formData, point: e.target.value})}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Date</label>
                <Input 
                  type="date" 
                  className="h-9 text-xs rounded-sm border-slate-300"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Youtube Video Link</label>
                <Input 
                  className="h-9 text-xs rounded-sm border-slate-300"
                  value={formData.videoLink}
                  onChange={(e) => setFormData({...formData, videoLink: e.target.value})}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-900">Image</label>
                <div className="flex items-center gap-1">
                  <Input type="file" className="h-9 text-xs p-1 border-slate-300" />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button 
                  onClick={handleSave} 
                  className="bg-blue-600 hover:bg-blue-700 h-9 px-4 font-bold text-[11px] rounded-sm"
                >
                  Save And Send To All
                </Button>
                <Button 
                  variant="destructive" 
                  className="bg-red-500 hover:bg-red-600 h-9 px-4 font-bold text-[11px] rounded-sm"
                  onClick={() => setFormData({ point: "", date: "", videoLink: "" })}
                >
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* RIGHT: LIST TABLE SECTION */}
          <Card className="flex-1 shadow-sm border-slate-200 overflow-hidden">
            <CardHeader className="bg-white border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700 font-sans">List of Motivational Points</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="p-4 flex justify-between items-center bg-white border-b">
                <div className="flex items-center gap-2 text-[12px] text-slate-600">
                  Show 
                  <select className="border rounded px-1 h-7">
                    <option>10</option>
                  </select> 
                  entries
                </div>
                <div className="flex items-center gap-2 text-[12px] text-slate-600">
                  Search: <Input className="w-44 h-8 rounded-sm" />
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-white">
                    <TableRow className="border-b">
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Motivational Point</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 border-r">Date</TableHead>
                      <TableHead className="text-[12px] font-bold text-slate-800 py-3 text-center">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {points.map((p) => (
                      <TableRow key={p.id} className="hover:bg-slate-50 border-b">
                        <TableCell className="text-slate-600 py-2.5 border-r">{p.text}</TableCell>
                        <TableCell className="text-slate-600 py-2.5 border-r">{p.date}</TableCell>
                        <TableCell className="text-center py-2.5">
                          <div className="flex justify-center gap-2">
                            <button className="p-1 text-blue-600 hover:text-blue-800">
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button 
                              className="p-1 text-blue-600 hover:text-red-600"
                              onClick={() => setPoints(points.filter(item => item.id !== p.id))}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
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
      </main>
    </div>
  );
};

export default MotivationalMessages;
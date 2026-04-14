import { useState } from "react";
import { Search, FileSpreadsheet } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const StaffFeedback = () => {
  const [searchParams, setSearchParams] = useState({
    staff: "",
    month: ""
  });

  // Example data structure based on the "Add Feedback" master screen
  const [feedbackResults, setFeedbackResults] = useState([
    {
      id: 1,
      question: "सेल वाढवण्यासाठी तुम्ही काय कराल (2)",
      feedback: "Data update karna",
      date: "2026-04-10"
    },
    {
      id: 2,
      question: "ACCOUNT मध्ये सर्वांचा सहभाग आहे का ? (3)",
      feedback: "HEAD PERSON",
      date: "2026-04-11"
    }
  ]);

  const handleSearch = () => {
    // Logic for filtering data would go here
    console.log("Searching for:", searchParams);
  };

  return (
    <div className="flex items-stretch min-h-screen w-full bg-slate-50">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-6 py-4 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">Staff Feedback</h1>
        </header>

        <div className="p-6 flex flex-col lg:flex-row gap-6">
          {/* SEARCH FILTERS CARD */}
          <Card className="w-full lg:w-80 shadow-sm h-fit">
            <CardHeader className="bg-slate-50 border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">Search</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase text-slate-600">Staff</label>
                <Select 
                  onValueChange={(v) => setSearchParams({...searchParams, staff: v})} 
                  value={searchParams.staff}
                >
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder="Select Staff" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="NIKAM DEEPAK LAXMAN">NIKAM DEEPAK LAXMAN</SelectItem>
                    <SelectItem value="PATIL ATHARV BHAUSAHEB">PATIL ATHARV BHAUSAHEB</SelectItem>
                    <SelectItem value="PATIL NILASHA ANIL">PATIL NILASHA ANIL</SelectItem>
                    <SelectItem value="KURLE NEHA VIJAY">KURLE NEHA VIJAY</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase text-slate-600">Select Month</label>
                <Input 
                  type="date" 
                  className="h-9" 
                  value={searchParams.month} 
                  onChange={(e) => setSearchParams({...searchParams, month: e.target.value})}
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button 
                  onClick={handleSearch} 
                  className="bg-blue-600 hover:bg-blue-700 h-9 px-6 text-xs font-bold"
                >
                  Search
                </Button>
                <Button 
                  variant="outline" 
                  className="bg-amber-500 hover:bg-amber-600 text-white border-none h-9 text-xs font-bold"
                >
                  <FileSpreadsheet className="mr-2 h-3.5 w-3.5" /> Export to Excel
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* FEEDBACK RESULTS TABLE */}
          <Card className="flex-1 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50 border-b py-3">
              <CardTitle className="text-sm font-bold text-slate-700">Staff Feedback List</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-slate-50/50">
                    <TableRow>
                      <TableHead className="text-[11px] font-bold uppercase py-3">Feedback Question</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-3">Feedback</TableHead>
                      <TableHead className="text-[11px] font-bold uppercase py-3">Feedback Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {feedbackResults.length > 0 ? (
                      feedbackResults.map((item) => (
                        <TableRow key={item.id} className="hover:bg-slate-50 transition-colors">
                          <TableCell className="text-[11px] font-medium text-slate-700 py-3">{item.question}</TableCell>
                          <TableCell className="text-[11px] text-slate-600 py-3">{item.feedback}</TableCell>
                          <TableCell className="text-[11px] text-slate-500 py-3">{item.date}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={3} className="text-center py-10 text-slate-400 italic text-xs">
                          No data available in table
                        </TableCell>
                      </TableRow>
                    )}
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

export default StaffFeedback;
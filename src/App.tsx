import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import FirmManagement from "./pages/FirmManagement.tsx";
import DepartmentManagement from "./pages/DepartmentManagement.tsx"; // 1. Import your new page
import NotFound from "./pages/NotFound.tsx";
import CategoryManagement from "./pages/CategoryManagement.tsx";
import RewardManagement from "./pages/RewardManagement.tsx";
import PerformanceManagement from "./pages/PerformanceManagement.tsx";
import FeedbackManagement from "./pages/FeedbackManagement.tsx";
import SurpriseManagement from "./pages/SurpriseManagement.tsx";
import FollowUpManagement from "./pages/FollowUpManagement.tsx";
import StaffManagement from "./pages/StaffManagement.tsx";
import StaffShifts from "./pages/StaffShifts.tsx";
import StaffFeedback from "./pages/StaffFeedback.tsx";
import StaffLeave from "./pages/StaffLeave.tsx";
import AddTask from "./pages/AddTask.tsx";
import StaffAttendance from "./pages/StaffAttendance.tsx";
import MotivationalMessages from "./pages/MotivationalMessages.tsx";
import DSI from "./pages/DSI.tsx";
import ImportReport from "./pages/ImportReport.tsx";
import FeedbackReport from "./pages/FeedbackReport.tsx";  
import RewardReport from "./pages/RewardReport.tsx"; 
import ShiftsReport from "./pages/ShiftsReport.tsx"; 
import StaffsReport from "./pages/StaffsReport.tsx";
import HRPolicy from "./pages/HRPolicy.tsx";
import StaffPolicy from "./pages/StaffPolicy.tsx";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/firm" element={<FirmManagement />} />
          <Route path="/category" element={<CategoryManagement />} />
          
          {/* 2. Add the Department Route */}
          <Route path="/department" element={<DepartmentManagement />} />
          <Route path="/rewards" element={<RewardManagement />} />
          <Route path="/performance" element={<PerformanceManagement />} />
          <Route path="/feedback" element={<FeedbackManagement />} />
          <Route path="/surprise" element={<SurpriseManagement />} />
          <Route path="/followup" element={<FollowUpManagement />} />
          <Route path="/staff" element={<StaffManagement />} />
          <Route path="/shifts" element={<StaffShifts />} />
          <Route path="/staff-feedback" element={<StaffFeedback />} />
          <Route path="/leaves" element={<StaffLeave />} />
          <Route path="/add-task" element={<AddTask />} /> 
          <Route path="/attendance" element={<StaffAttendance />} /> 
          <Route path="/motivational" element={<MotivationalMessages />} />
          <Route path="/dsi" element={<DSI />} />
          <Route path="/reports/import" element={<ImportReport />} />
          <Route path="/reports/feedbacks" element={<FeedbackReport />} />
          <Route path="/reports/rewards" element={<RewardReport />} />
          <Route path="/reports/shifts" element={<ShiftsReport />} />
          <Route path="/reports/staffs" element={<StaffsReport />} />
          <Route path="/hr-policy" element={<HRPolicy />} />
          <Route path="/staff-policy" element={<StaffPolicy />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
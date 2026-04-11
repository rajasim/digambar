import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Building2, Users, FolderCog, Gift, TrendingUp,
  MessageSquare, Sparkles, CalendarCheck, UserPlus, Clock, ClipboardList,
  BarChart3, Shield, FileText, Heart, ChevronDown, Menu, X,
  Briefcase, Star, ListTodo, UserCheck, Zap, AlertCircle
} from "lucide-react";

interface NavItem {
  icon: React.ElementType;
  label: string;
  route?: string;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    label: "Master Config",
    items: [
      { icon: Building2, label: "Firm", route: "/firm" },
      { icon: Briefcase, label: "Department" },
      { icon: FolderCog, label: "Category" },
      { icon: Gift, label: "Rewards" },
      { icon: TrendingUp, label: "Performance" },
      { icon: MessageSquare, label: "Feedback" },
      { icon: Sparkles, label: "Surprise" },
      { icon: CalendarCheck, label: "Follow Up" },
    ],
  },
  {
    label: "Staff Core",
    items: [
      { icon: Users, label: "Staff" },
      { icon: Clock, label: "Shifts" },
      { icon: Star, label: "Feedback" },
      { icon: CalendarCheck, label: "Leaves" },
      { icon: ListTodo, label: "Add Task" },
      { icon: UserCheck, label: "Attendance" },
      { icon: Heart, label: "Motivational" },
      { icon: AlertCircle, label: "DSI" },
    ],
  },
  {
    label: "Governance",
    items: [
      { icon: BarChart3, label: "Reports" },
      { icon: Shield, label: "HR Policy" },
      { icon: FileText, label: "Staff Policy" },
    ],
  },
];

const DashboardSidebar = () => {
  const [expanded, setExpanded] = useState<string | null>("Master Config");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveItem = () => {
    if (location.pathname === "/firm") return "Firm";
    if (location.pathname === "/") return "Dashboard";
    return "";
  };
  const activeItem = getActiveItem();

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="btn-press fixed left-4 top-4 z-50 rounded-xl bg-sidebar p-2.5 shadow-lg lg:hidden"
      >
        <Menu className="h-5 w-5 text-sidebar-foreground" />
      </button>

      {/* Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`fixed left-0 top-0 z-50 flex min-h-screen h-full w-64 flex-col bg-sidebar lg:relative lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 lg:transition-none`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-sidebar-border px-5 py-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-bold text-sidebar-primary-foreground">ERP Suite</span>
          </div>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden">
            <X className="h-5 w-5 text-sidebar-muted" />
          </button>
        </div>

        {/* Dashboard link */}
        <div className="px-3 pt-4 pb-2">
          <button
            onClick={() => navigate("/")}
            className={`sidebar-nav-item w-full ${activeItem === "Dashboard" ? "active" : ""}`}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Dashboard</span>
          </button>
        </div>

        {/* Nav groups */}
        <nav className="flex-1 overflow-y-auto px-3 pb-4 scrollbar-thin">
          {navGroups.map((group) => (
            <div key={group.label} className="mt-2">
              <button
                onClick={() => setExpanded(expanded === group.label ? null : group.label)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-sidebar-muted hover:text-sidebar-foreground transition-colors"
              >
                {group.label}
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-200 ${
                    expanded === group.label ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {expanded === group.label && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    {group.items.map((item) => (
                      <button
                        key={item.label}
                        onClick={() => { if (item.route) navigate(item.route); setMobileOpen(false); }}
                        className={`sidebar-nav-item w-full ${activeItem === item.label ? "active" : ""}`}
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar-accent text-xs font-bold text-sidebar-accent-foreground">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-xs font-medium text-sidebar-primary-foreground">Digambar Medical</p>
              <p className="truncate text-[10px] text-sidebar-muted">Admin</p>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export default DashboardSidebar;

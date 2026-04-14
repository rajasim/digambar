import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, User, Info, CheckCircle2 } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

interface RewardCard {
  id: number;
  label: string;
  marks: number;
  image: string;
  color: string;
}

const rewardCards: RewardCard[] = [
  { id: 1, label: "EXCELLENT", marks: 10, image: "https://images.unsplash.com/photo-1578262825743-a4e402caab76?w=400&q=80", color: "from-yellow-400 to-orange-500" },
  { id: 2, label: "WELL DONE", marks: 8, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80", color: "from-blue-400 to-cyan-500" },
  { id: 3, label: "GOOD JOB", marks: 6, image: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=400&q=80", color: "from-green-400 to-emerald-500" },
  { id: 4, label: "THANK YOU", marks: 4, image: "https://images.unsplash.com/photo-1527011046414-4784f4e902b5?w=400&q=80", color: "from-red-400 to-pink-500" },
  { id: 5, label: "CHALLENGE", marks: 2, image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80", color: "from-orange-400 to-red-500" },
  { id: 6, label: "CHANGE", marks: 0, image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&q=80", color: "from-purple-400 to-indigo-500" },
];

const SurpriseManagement = () => {
  const [selectedStaff, setSelectedStaff] = useState("");
  const [rewardFor, setRewardFor] = useState("");
  const [selectedRewardId, setSelectedRewardId] = useState<number | null>(null);

  const handleGiveReward = () => {
    if (!selectedStaff) {
      toast.error("The StaffId field is required.");
      return;
    }
    if (!rewardFor.trim()) {
      toast.error("Please enter what the reward is for.");
      return;
    }
    if (selectedRewardId === null) {
      toast.error("Please select a reward card.");
      return;
    }

    const reward = rewardCards.find(r => r.id === selectedRewardId);
    toast.success(`Surprise reward of ${reward?.marks} marks given to staff!`);
    
    // Reset form
    setSelectedStaff("");
    setRewardFor("");
    setSelectedRewardId(null);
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
            <h1 className="text-xl font-bold">Surprise Reward</h1>
            <p className="text-xs text-muted-foreground">Master Config &rsaquo; <span className="font-medium text-primary">Surprise</span></p>
          </div>
        </motion.header>

        <div className="p-4 lg:p-6">
          <Card className="border-0 shadow-xl bg-card/80 backdrop-blur-sm">
            <CardHeader className="border-b border-border/40 pb-4">
              <CardTitle className="flex items-center gap-2 text-lg font-bold">
                <Sparkles className="h-5 w-5 text-yellow-500" />
                Give Reward
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-1">
                    <User className="h-3 w-3" /> Select Staff
                  </label>
                  <Select value={selectedStaff} onValueChange={setSelectedStaff}>
                    <SelectTrigger className="h-11 bg-background/60">
                      <SelectValue placeholder="Select Staff" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">John Doe</SelectItem>
                      <SelectItem value="2">Jane Smith</SelectItem>
                      <SelectItem value="3">Rahul Kumar</SelectItem>
                    </SelectContent>
                  </Select>
                  {!selectedStaff && <p className="text-[10px] text-destructive italic">The StaffId field is required.</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-1">
                    <Info className="h-3 w-3" /> Reward For
                  </label>
                  <Input 
                    placeholder="Enter reason for reward..." 
                    className="h-11 bg-background/60"
                    value={rewardFor}
                    onChange={(e) => setRewardFor(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {rewardCards.map((reward) => (
                  <motion.div
                    key={reward.id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedRewardId(reward.id)}
                    className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      selectedRewardId === reward.id 
                        ? "border-primary shadow-lg ring-2 ring-primary/20" 
                        : "border-border/40 hover:border-primary/50"
                    }`}
                  >
                    <div className="relative h-24 bg-muted">
                      <img src={reward.image} alt={reward.label} className="w-full h-full object-cover" />
                      <div className={`absolute inset-0 bg-gradient-to-t ${reward.color} opacity-40`} />
                      <div className="absolute inset-0 flex items-center justify-center p-2">
                        <span className="text-white font-black text-center text-sm drop-shadow-md leading-tight">
                          दिगंबर मेडिकल <br />
                          {reward.label}
                        </span>
                      </div>
                      {selectedRewardId === reward.id && (
                        <div className="absolute top-1 right-1 bg-primary rounded-full p-0.5">
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="bg-background py-2 text-center border-t border-border/40">
                      <span className="text-primary font-bold text-sm">{reward.marks} Marks</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 flex justify-center">
                <Button 
                  onClick={handleGiveReward} 
                  className="px-10 h-12 text-md font-bold rounded-full shadow-lg shadow-primary/20 btn-press"
                >
                  Give Reward Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default SurpriseManagement;
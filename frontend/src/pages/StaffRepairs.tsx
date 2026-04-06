import StaffSidebar from "@/components/StaffSidebar";
import { Wrench, AlertTriangle, CheckCircle } from "lucide-react";

const StaffRepairs = () => {
  const repairs = [
    { id: "R001", bike: "Honda Activa 6G", issue: "Brake pad replacement", priority: "High", status: "In Progress", assignee: "Deepak M." },
    { id: "R002", bike: "Bajaj Pulsar NS200", issue: "Oil change & filter", priority: "Low", status: "Pending", assignee: "Unassigned" },
    { id: "R003", bike: "RE Classic 350", issue: "Chain tightening", priority: "Medium", status: "Completed", assignee: "Deepak M." },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <StaffSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <h1 className="font-heading text-2xl font-bold mb-6">Repairs & Maintenance</h1>
        <div className="space-y-4">
          {repairs.map((r) => (
            <div key={r.id} className="card-glass flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  r.status === "Completed" ? "bg-accent/20" : r.priority === "High" ? "bg-destructive/20" : "bg-primary/20"
                }`}>
                  {r.status === "Completed" ? <CheckCircle className="w-5 h-5 text-accent" /> :
                   r.priority === "High" ? <AlertTriangle className="w-5 h-5 text-destructive" /> :
                   <Wrench className="w-5 h-5 text-primary" />}
                </div>
                <div>
                  <p className="font-heading font-bold text-sm">{r.bike}</p>
                  <p className="text-xs text-muted-foreground">{r.issue}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Assigned: {r.assignee}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                  r.status === "Completed" ? "bg-accent/20 text-accent" :
                  r.status === "In Progress" ? "bg-primary/20 text-primary" :
                  "bg-muted text-muted-foreground"
                }`}>{r.status}</span>
                <p className={`text-xs mt-1 ${r.priority === "High" ? "text-destructive" : "text-muted-foreground"}`}>
                  {r.priority} Priority
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default StaffRepairs;

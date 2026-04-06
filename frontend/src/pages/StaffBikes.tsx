import StaffSidebar from "@/components/StaffSidebar";
import { Bike, Wrench, CheckCircle } from "lucide-react";

const StaffBikes = () => {
  const bikes = [
    { id: "B001", name: "Yamaha R15 V4", status: "Available", condition: "Good" },
    { id: "B002", name: "RE Classic 350", status: "Rented", condition: "Good" },
    { id: "B003", name: "Honda Activa 6G", status: "Repair", condition: "Needs Service" },
    { id: "B004", name: "KTM 390 Adventure", status: "Available", condition: "Excellent" },
    { id: "B005", name: "Bajaj Pulsar NS200", status: "Rented", condition: "Good" },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <StaffSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <h1 className="font-heading text-2xl font-bold mb-6">Bike Status</h1>

        <div className="grid gap-4">
          {bikes.map((b) => (
            <div key={b.id} className="card-glass flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  b.status === "Available" ? "bg-accent/20" : b.status === "Repair" ? "bg-destructive/20" : "bg-primary/20"
                }`}>
                  {b.status === "Repair" ? <Wrench className="w-5 h-5 text-destructive" /> :
                   b.status === "Available" ? <CheckCircle className="w-5 h-5 text-accent" /> :
                   <Bike className="w-5 h-5 text-primary" />}
                </div>
                <div>
                  <p className="font-heading font-bold text-sm">{b.name}</p>
                  <p className="text-xs text-muted-foreground">{b.id} • {b.condition}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-lg text-xs font-medium ${
                b.status === "Available" ? "bg-accent/20 text-accent" :
                b.status === "Repair" ? "bg-destructive/20 text-destructive" :
                "bg-primary/20 text-primary"
              }`}>{b.status}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default StaffBikes;

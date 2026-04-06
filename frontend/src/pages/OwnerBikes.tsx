import { useState } from "react";
import StaffSidebar from "@/components/StaffSidebar";
import { Plus, Pencil, Trash2, Bike } from "lucide-react";

const OwnerBikes = () => {
  const [bikes] = useState([
    { id: "B001", name: "Yamaha R15 V4", category: "Sport", price: 899, status: "Active" },
    { id: "B002", name: "RE Classic 350", category: "Cruiser", price: 1099, status: "Active" },
    { id: "B003", name: "Honda Activa 6G", category: "Scooter", price: 449, status: "Maintenance" },
    { id: "B004", name: "KTM 390 Adventure", category: "Adventure", price: 1499, status: "Active" },
    { id: "B005", name: "Bajaj Pulsar NS200", category: "Standard", price: 699, status: "Active" },
  ]);

  return (
    <div className="flex min-h-screen bg-background">
      <StaffSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-heading text-2xl font-bold">Fleet Management</h1>
          <button className="btn-primary text-sm flex items-center gap-2"><Plus className="w-4 h-4" /> Add Bike</button>
        </div>

        <div className="card-glass overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {["ID", "Name", "Category", "Price/Day", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-left py-3 px-3 text-xs text-muted-foreground font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bikes.map((b) => (
                <tr key={b.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                  <td className="py-3 px-3 font-medium">{b.id}</td>
                  <td className="py-3 px-3 font-medium">{b.name}</td>
                  <td className="py-3 px-3 text-muted-foreground">{b.category}</td>
                  <td className="py-3 px-3 text-primary font-bold">₹{b.price}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${b.status === "Active" ? "bg-accent/20 text-accent" : "bg-destructive/20 text-destructive"}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 flex gap-2">
                    <button className="p-1.5 rounded hover:bg-secondary transition-colors"><Pencil className="w-3.5 h-3.5 text-muted-foreground" /></button>
                    <button className="p-1.5 rounded hover:bg-destructive/10 transition-colors"><Trash2 className="w-3.5 h-3.5 text-destructive" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default OwnerBikes;

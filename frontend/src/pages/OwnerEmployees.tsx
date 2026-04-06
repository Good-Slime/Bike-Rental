import { useState } from "react";
import StaffSidebar from "@/components/StaffSidebar";
import { Plus, Pencil, Trash2, Shield } from "lucide-react";

const OwnerEmployees = () => {
  const [employees] = useState([
    { id: "E001", name: "Vikram Singh", role: "Hub Manager", hub: "Lalpur", status: "Active", joined: "2025-06-15" },
    { id: "E002", name: "Neha Kumari", role: "Staff", hub: "Kanke Road", status: "Active", joined: "2025-08-20" },
    { id: "E003", name: "Rajesh Oraon", role: "Staff", hub: "Ranchi Station", status: "Active", joined: "2025-10-01" },
    { id: "E004", name: "Deepak Mahto", role: "Mechanic", hub: "Lalpur", status: "On Leave", joined: "2025-07-10" },
  ]);

  return (
    <div className="flex min-h-screen bg-background">
      <StaffSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-heading text-2xl font-bold">Employee Management</h1>
          <button className="btn-primary text-sm flex items-center gap-2"><Plus className="w-4 h-4" /> Add Employee</button>
        </div>

        <div className="card-glass overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {["ID", "Name", "Role", "Hub", "Status", "Joined", "Actions"].map((h) => (
                  <th key={h} className="text-left py-3 px-3 text-xs text-muted-foreground font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employees.map((e) => (
                <tr key={e.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                  <td className="py-3 px-3 font-medium">{e.id}</td>
                  <td className="py-3 px-3 font-medium">{e.name}</td>
                  <td className="py-3 px-3 text-muted-foreground flex items-center gap-1">
                    {e.role === "Hub Manager" && <Shield className="w-3.5 h-3.5 text-primary" />}
                    {e.role}
                  </td>
                  <td className="py-3 px-3 text-muted-foreground">{e.hub}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${e.status === "Active" ? "bg-accent/20 text-accent" : "bg-yellow-500/20 text-yellow-400"}`}>
                      {e.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-muted-foreground">{e.joined}</td>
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

export default OwnerEmployees;

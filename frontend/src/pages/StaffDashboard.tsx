import { CalendarCheck, Bike, Users, Clock, TrendingUp, AlertTriangle } from "lucide-react";
import StaffSidebar from "@/components/StaffSidebar";

const StaffDashboard = () => {
  const overview = [
    { label: "Today's Bookings", value: "12", icon: CalendarCheck, color: "text-primary" },
    { label: "Bikes Out", value: "8", icon: Bike, color: "text-accent" },
    { label: "Pending Returns", value: "3", icon: Clock, color: "text-yellow-400" },
    { label: "Walk-ins Today", value: "2", icon: Users, color: "text-muted-foreground" },
  ];

  const recentBookings = [
    { id: "SR001", customer: "Rahul K.", bike: "Yamaha R15", status: "Active", time: "10:00 AM" },
    { id: "SR002", customer: "Priya M.", bike: "Honda Activa", status: "Returned", time: "9:30 AM" },
    { id: "SR003", customer: "Amit S.", bike: "RE Classic 350", status: "Pending Pickup", time: "11:00 AM" },
    { id: "SR004", customer: "Sneha D.", bike: "KTM 390 Adv", status: "Active", time: "8:00 AM" },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <StaffSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="mb-8">
          <h1 className="font-heading text-2xl font-bold">Staff Dashboard</h1>
          <p className="text-sm text-muted-foreground">Today's Overview — Ranchi Hub</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {overview.map((item) => (
            <div key={item.label} className="card-glass">
              <div className="flex items-center justify-between mb-3">
                <item.icon className={`w-5 h-5 ${item.color}`} />
                <TrendingUp className="w-3.5 h-3.5 text-accent" />
              </div>
              <p className="font-heading text-2xl font-bold">{item.value}</p>
              <p className="text-xs text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="card-glass">
          <h2 className="font-heading text-lg font-bold mb-4">Recent Bookings</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-xs text-muted-foreground font-medium">ID</th>
                  <th className="text-left py-3 px-2 text-xs text-muted-foreground font-medium">Customer</th>
                  <th className="text-left py-3 px-2 text-xs text-muted-foreground font-medium">Bike</th>
                  <th className="text-left py-3 px-2 text-xs text-muted-foreground font-medium">Status</th>
                  <th className="text-left py-3 px-2 text-xs text-muted-foreground font-medium">Time</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((b) => (
                  <tr key={b.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                    <td className="py-3 px-2 font-medium text-primary">{b.id}</td>
                    <td className="py-3 px-2">{b.customer}</td>
                    <td className="py-3 px-2">{b.bike}</td>
                    <td className="py-3 px-2">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        b.status === "Active" ? "bg-accent/20 text-accent" :
                        b.status === "Returned" ? "bg-muted text-muted-foreground" :
                        "bg-primary/20 text-primary"
                      }`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-muted-foreground">{b.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StaffDashboard;

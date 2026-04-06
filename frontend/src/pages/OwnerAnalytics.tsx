import StaffSidebar from "@/components/StaffSidebar";
import { BarChart3, TrendingUp } from "lucide-react";

const OwnerAnalytics = () => {
  const monthlyData = [
    { month: "Jan", revenue: 185000, bookings: 210 },
    { month: "Feb", revenue: 195000, bookings: 225 },
    { month: "Mar", revenue: 220000, bookings: 260 },
    { month: "Apr", revenue: 245000, bookings: 290 },
  ];
  const maxRev = Math.max(...monthlyData.map((d) => d.revenue));

  return (
    <div className="flex min-h-screen bg-background">
      <StaffSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <h1 className="font-heading text-2xl font-bold mb-6">Analytics</h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="card-glass">
            <p className="text-xs text-muted-foreground mb-1">Total Revenue (Q1)</p>
            <p className="font-heading text-2xl font-bold text-primary">₹8,45,000</p>
            <span className="text-xs text-accent flex items-center gap-1 mt-1"><TrendingUp className="w-3 h-3" /> +22% vs last quarter</span>
          </div>
          <div className="card-glass">
            <p className="text-xs text-muted-foreground mb-1">Total Bookings (Q1)</p>
            <p className="font-heading text-2xl font-bold">985</p>
            <span className="text-xs text-accent flex items-center gap-1 mt-1"><TrendingUp className="w-3 h-3" /> +18%</span>
          </div>
          <div className="card-glass">
            <p className="text-xs text-muted-foreground mb-1">Avg. Revenue/Booking</p>
            <p className="font-heading text-2xl font-bold">₹858</p>
            <span className="text-xs text-accent flex items-center gap-1 mt-1"><TrendingUp className="w-3 h-3" /> +4%</span>
          </div>
        </div>

        <div className="card-glass">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-lg font-bold">Monthly Revenue</h2>
            <BarChart3 className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex items-end gap-6 h-56">
            {monthlyData.map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs text-muted-foreground">₹{(d.revenue / 1000).toFixed(0)}k</span>
                <div
                  className="w-full rounded-t-md transition-all duration-500"
                  style={{ height: `${(d.revenue / maxRev) * 100}%`, background: "var(--gradient-primary)" }}
                />
                <span className="text-xs text-muted-foreground">{d.month}</span>
                <span className="text-xs text-accent">{d.bookings} rides</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default OwnerAnalytics;

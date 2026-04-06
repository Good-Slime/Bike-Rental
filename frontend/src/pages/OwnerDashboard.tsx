import { BarChart3, TrendingUp, IndianRupee, Users, Bike, CalendarCheck, Settings } from "lucide-react";
import StaffSidebar from "@/components/StaffSidebar";

const OwnerDashboard = () => {
  const stats = [
    { label: "Today's Revenue", value: "₹12,450", icon: IndianRupee, change: "+18%", color: "text-primary" },
    { label: "Active Bookings", value: "23", icon: CalendarCheck, change: "+5%", color: "text-accent" },
    { label: "Fleet Utilization", value: "76%", icon: Bike, change: "+3%", color: "text-yellow-400" },
    { label: "Total Customers", value: "1,248", icon: Users, change: "+12%", color: "text-muted-foreground" },
  ];

  const revenueData = [
    { day: "Mon", amount: 8200 },
    { day: "Tue", amount: 9100 },
    { day: "Wed", amount: 7800 },
    { day: "Thu", amount: 10500 },
    { day: "Fri", amount: 12450 },
    { day: "Sat", amount: 15200 },
    { day: "Sun", amount: 14100 },
  ];
  const maxRevenue = Math.max(...revenueData.map((d) => d.amount));

  return (
    <div className="flex min-h-screen bg-background">
      <StaffSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-2xl font-bold">Owner Dashboard</h1>
            <p className="text-sm text-muted-foreground">Snap Rides — Ranchi Operations</p>
          </div>
          <button className="btn-outline text-sm flex items-center gap-2">
            <Settings className="w-4 h-4" /> Settings
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="card-glass">
              <div className="flex items-center justify-between mb-3">
                <s.icon className={`w-5 h-5 ${s.color}`} />
                <span className="text-xs text-accent font-medium flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> {s.change}
                </span>
              </div>
              <p className="font-heading text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Revenue Chart */}
        <div className="card-glass mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-lg font-bold">Weekly Revenue</h2>
            <BarChart3 className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex items-end gap-3 h-48">
            {revenueData.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs text-muted-foreground">₹{(d.amount / 1000).toFixed(1)}k</span>
                <div
                  className="w-full rounded-t-md transition-all duration-500"
                  style={{
                    height: `${(d.amount / maxRevenue) * 100}%`,
                    background: d.day === "Fri" ? "var(--gradient-primary)" : "hsl(var(--secondary))",
                  }}
                />
                <span className="text-xs text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: "Manage Fleet", desc: "Add, edit, or remove bikes", link: "/owner/bikes" },
            { title: "Employee Management", desc: "Staff schedules and permissions", link: "/owner/employees" },
            { title: "Platform Settings", desc: "Helmet prices, late fees, policies", link: "/owner/settings" },
          ].map((a) => (
            <a key={a.title} href={a.link} className="card-glass group">
              <h3 className="font-heading font-bold mb-1">{a.title}</h3>
              <p className="text-xs text-muted-foreground">{a.desc}</p>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
};

export default OwnerDashboard;

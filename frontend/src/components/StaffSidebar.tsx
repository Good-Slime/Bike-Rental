import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import {
  LayoutDashboard, Bike, CalendarCheck, Users, Settings,
  BarChart3, LogOut, Wrench, ClipboardList
} from "lucide-react";

const StaffSidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const isOwner = user?.role === "owner";
  const basePath = isOwner ? "/owner" : "/staff";

  const links = isOwner
    ? [
        { to: "/owner/dashboard", icon: LayoutDashboard, label: "Dashboard" },
        { to: "/owner/analytics", icon: BarChart3, label: "Analytics" },
        { to: "/owner/bikes", icon: Bike, label: "Fleet Management" },
        { to: "/owner/employees", icon: Users, label: "Employees" },
        { to: "/owner/bookings", icon: CalendarCheck, label: "Bookings" },
        { to: "/owner/settings", icon: Settings, label: "Settings" },
      ]
    : [
        { to: "/staff/dashboard", icon: LayoutDashboard, label: "Dashboard" },
        { to: "/staff/bikes", icon: Bike, label: "Bike Status" },
        { to: "/staff/bookings", icon: ClipboardList, label: "Bookings" },
        { to: "/staff/offline-booking", icon: CalendarCheck, label: "Offline Booking" },
        { to: "/staff/repairs", icon: Wrench, label: "Repairs" },
      ];

  return (
    <aside className="w-64 min-h-screen bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
            <Bike className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <p className="font-heading text-sm font-bold text-sidebar-foreground">Snap Rides</p>
            <p className="text-xs text-muted-foreground">{isOwner ? "Owner Portal" : "Staff Portal"}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3">
        <div className="flex flex-col gap-0.5">
          {links.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`}
              >
                <link.icon className="w-4 h-4" />
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="p-3 border-t border-sidebar-border">
        <div className="px-3 py-2 mb-2">
          <p className="text-sm font-medium text-sidebar-foreground">{user?.name}</p>
          <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-all w-full"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default StaffSidebar;

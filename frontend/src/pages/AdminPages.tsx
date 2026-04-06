import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarCheck, Bike, Users, Clock, TrendingUp, BarChart3, IndianRupee, Plus, Pencil, Trash2, Shield, Wrench, CheckCircle, Save, Lock, Mail, X } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import {
  employeeApi, ownerApi, extractError,
  DURATION_LABELS, LOCATIONS,
  type Booking, type Bike as BikeType, type StaffUser, type DashboardStats, type DailyAnalytics, type MonthlyAnalytics, type PlatformConfig, type DurationType, type PaymentMethod,
} from "@/lib/api";

const statusColors: Record<string, string> = {
  PENDING_PAYMENT: "bg-primary/20 text-primary",
  CONFIRMED: "bg-primary/20 text-primary",
  ACTIVE: "bg-accent/20 text-accent",
  COMPLETED: "bg-muted text-muted-foreground",
  CANCELLED: "bg-destructive/20 text-destructive",
};

// ─── Admin Dashboard ───
export const AdminDashboard = () => {
  const { user } = useAuth();
  const isOwner = user?.role === "owner";

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [dailyData, setDailyData] = useState<DailyAnalytics[]>([]);
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        if (isOwner) {
          const [dashRes, dailyRes] = await Promise.all([
            ownerApi.getDashboard(),
            ownerApi.getDailyAnalytics(),
          ]);
          setStats(dashRes.stats);
          setDailyData(dailyRes.data.slice(-7));
        }
        const bookingsRes = await employeeApi.getBookings({ limit: 5 });
        setRecentBookings(bookingsRes.bookings);
      } catch {
        // silently handle
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [isOwner]);

  const staffOverview = [
    { label: "Today's Bookings", value: stats?.todayBookings ?? "-", icon: CalendarCheck, color: "text-primary" },
    { label: "Active Bookings", value: stats?.activeBookings ?? "-", icon: Bike, color: "text-accent" },
    { label: "Total Bikes", value: stats?.totalBikes ?? "-", icon: Clock, color: "text-primary" },
    { label: "Total Bookings", value: stats?.totalBookings ?? "-", icon: Users, color: "text-muted-foreground" },
  ];

  const ownerStats = [
    { label: "Today's Revenue", value: stats ? `₹${stats.todayRevenue.toLocaleString()}` : "-", icon: IndianRupee, color: "text-primary" },
    { label: "Active Bookings", value: stats?.activeBookings ?? "-", icon: CalendarCheck, color: "text-accent" },
    { label: "Total Bikes", value: stats?.totalBikes ?? "-", icon: Bike, color: "text-primary" },
    { label: "Total Revenue", value: stats ? `₹${stats.totalRevenue.toLocaleString()}` : "-", icon: TrendingUp, color: "text-muted-foreground" },
  ];

  const maxRevenue = dailyData.length > 0 ? Math.max(...dailyData.map((d) => d.revenue)) : 1;

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="mb-8">
          <h1 className="font-heading text-2xl font-bold">{isOwner ? "Owner" : "Staff"} Dashboard</h1>
          <p className="text-sm text-muted-foreground">Snap Rides — Ranchi Operations</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {(isOwner ? ownerStats : staffOverview).map((item) => (
                <div key={item.label} className="card-glass">
                  <div className="flex items-center justify-between mb-3">
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <p className="font-heading text-2xl font-bold">{item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>

            {isOwner && dailyData.length > 0 && (
              <div className="card-glass mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-heading text-lg font-bold">Last 7 Days Revenue</h2>
                  <BarChart3 className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex items-end gap-3 h-48">
                  {dailyData.map((d) => (
                    <div key={d.date} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs text-muted-foreground">₹{(d.revenue / 1000).toFixed(1)}k</span>
                      <div
                        className="w-full rounded-t-md transition-all duration-500"
                        style={{
                          height: `${(d.revenue / maxRevenue) * 100}%`,
                          background: "var(--gradient-primary)",
                        }}
                      />
                      <span className="text-xs text-muted-foreground">{new Date(d.date).toLocaleDateString("en", { weekday: "short" })}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="card-glass">
              <h2 className="font-heading text-lg font-bold mb-4">Recent Bookings</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-2 text-xs text-muted-foreground font-medium">Code</th>
                      <th className="text-left py-3 px-2 text-xs text-muted-foreground font-medium">Customer</th>
                      <th className="text-left py-3 px-2 text-xs text-muted-foreground font-medium">Bike</th>
                      <th className="text-left py-3 px-2 text-xs text-muted-foreground font-medium">Status</th>
                      <th className="text-left py-3 px-2 text-xs text-muted-foreground font-medium">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map((b) => (
                      <tr key={b.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                        <td className="py-3 px-2 font-medium text-primary">{b.bookingCode}</td>
                        <td className="py-3 px-2">{b.customer?.name || "-"}</td>
                        <td className="py-3 px-2">{b.bike?.name || "-"}</td>
                        <td className="py-3 px-2">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${statusColors[b.status] || ""}`}>{b.status.replace("_", " ")}</span>
                        </td>
                        <td className="py-3 px-2 text-muted-foreground">{DURATION_LABELS[b.durationType]}</td>
                      </tr>
                    ))}
                    {recentBookings.length === 0 && (
                      <tr><td colSpan={5} className="py-8 text-center text-muted-foreground">No bookings yet</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

// ─── Admin Bookings ───
export const AdminBookings = () => {
  const [filter, setFilter] = useState("ALL");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const filters = ["ALL", "CONFIRMED", "ACTIVE", "COMPLETED", "CANCELLED"];

  const loadBookings = async () => {
    setLoading(true);
    try {
      const params: { status?: string } = {};
      if (filter !== "ALL") params.status = filter;
      const res = await employeeApi.getBookings(params);
      setBookings(res.bookings);
    } catch {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadBookings(); }, [filter]);

  const handlePickup = async (id: string) => {
    setActionLoading(id);
    try { await employeeApi.markPickup(id); await loadBookings(); } catch { /* ignore */ }
    setActionLoading(null);
  };

  const handleReturn = async (id: string) => {
    setActionLoading(id);
    try { await employeeApi.processReturn(id, { refundApproved: true }); await loadBookings(); } catch { /* ignore */ }
    setActionLoading(null);
  };

  const handleCancel = async (id: string) => {
    setActionLoading(id);
    try { await employeeApi.cancelBooking(id, "Cancelled by staff"); await loadBookings(); } catch { /* ignore */ }
    setActionLoading(null);
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <h1 className="font-heading text-2xl font-bold mb-6">All Bookings</h1>

        <div className="flex flex-wrap gap-2 mb-6">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                filter === f ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {f === "ALL" ? "All" : f.replace("_", " ")}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="card-glass overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Code", "Customer", "Phone", "Bike", "Duration", "Start", "End", "Status", "Action"].map((h) => (
                    <th key={h} className="text-left py-3 px-3 text-xs text-muted-foreground font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                    <td className="py-3 px-3 font-medium text-primary">{b.bookingCode}</td>
                    <td className="py-3 px-3">{b.customer?.name || "-"}</td>
                    <td className="py-3 px-3 text-muted-foreground">{b.customer?.phone || "-"}</td>
                    <td className="py-3 px-3">{b.bike?.name || "-"}</td>
                    <td className="py-3 px-3 text-muted-foreground">{DURATION_LABELS[b.durationType]}</td>
                    <td className="py-3 px-3 text-muted-foreground text-xs">{new Date(b.startTime).toLocaleString()}</td>
                    <td className="py-3 px-3 text-muted-foreground text-xs">{new Date(b.expectedEndTime).toLocaleString()}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${statusColors[b.status] || ""}`}>{b.status.replace("_", " ")}</span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex gap-1">
                        {actionLoading === b.id ? (
                          <span className="text-xs text-muted-foreground">...</span>
                        ) : (
                          <>
                            {b.status === "PENDING_PAYMENT" && <button onClick={() => handleCancel(b.id)} className="text-xs text-destructive hover:underline">Cancel</button>}
                            {b.status === "CONFIRMED" && (
                              <>
                                <button onClick={() => handlePickup(b.id)} className="text-xs text-accent hover:underline">Pickup</button>
                                <button onClick={() => handleCancel(b.id)} className="text-xs text-destructive hover:underline ml-2">Cancel</button>
                              </>
                            )}
                            {b.status === "ACTIVE" && <button onClick={() => handleReturn(b.id)} className="text-xs text-primary hover:underline">Return</button>}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr><td colSpan={9} className="py-8 text-center text-muted-foreground">No bookings found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

// ─── Admin Fleet ───
export const AdminFleet = () => {
  const { user } = useAuth();
  const isOwner = user?.role === "owner";
  const [bikes, setBikes] = useState<(BikeType & { bookings?: Booking[] })[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Add bike modal state
  const [showAddBike, setShowAddBike] = useState(false);
  const [newBike, setNewBike] = useState({ name: "", model: "", registrationNumber: "", imageUrl: "", price8hrs: 0, priceDay: 0, priceWeek: 0, priceMonth: 0, cautionDeposit: 0 });

  const loadBikes = async () => {
    setLoading(true);
    try {
      if (isOwner) {
        const res = await ownerApi.getBikes();
        setBikes(res.bikes);
      } else {
        const res = await employeeApi.getBikes();
        setBikes(res.bikes);
      }
    } catch { setBikes([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadBikes(); }, [isOwner]);

  const handleRepair = async (id: string) => {
    setActionLoading(id);
    try { await employeeApi.markRepair(id); await loadBikes(); } catch { /* */ }
    setActionLoading(null);
  };

  const handleMarkAvailable = async (id: string) => {
    setActionLoading(id);
    try { await employeeApi.markAvailable(id); await loadBikes(); } catch { /* */ }
    setActionLoading(null);
  };

  const handleDeleteBike = async (id: string) => {
    if (!confirm("Decommission this bike?")) return;
    setActionLoading(id);
    try { await ownerApi.deleteBike(id); await loadBikes(); } catch { /* */ }
    setActionLoading(null);
  };

  const handleAddBike = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await ownerApi.createBike({
        name: newBike.name,
        model: newBike.model,
        registrationNumber: newBike.registrationNumber,
        imageUrl: newBike.imageUrl || null,
        price8hrs: newBike.price8hrs,
        priceDay: newBike.priceDay,
        priceWeek: newBike.priceWeek,
        priceMonth: newBike.priceMonth,
        cautionDeposit: newBike.cautionDeposit,
      });
      setShowAddBike(false);
      setNewBike({ name: "", model: "", registrationNumber: "", imageUrl: "", price8hrs: 0, priceDay: 0, priceWeek: 0, priceMonth: 0, cautionDeposit: 0 });
      await loadBikes();
    } catch { /* */ }
  };

  const bikeStatusColors: Record<string, string> = {
    AVAILABLE: "bg-accent/20 text-accent",
    OUT: "bg-primary/20 text-primary",
    REPAIR: "bg-destructive/20 text-destructive",
    DECOMMISSIONED: "bg-muted text-muted-foreground",
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-heading text-2xl font-bold">Fleet Management</h1>
          {isOwner && <button onClick={() => setShowAddBike(true)} className="btn-primary text-sm flex items-center gap-2"><Plus className="w-4 h-4" /> Add Bike</button>}
        </div>

        {/* Add bike modal */}
        {showAddBike && (
          <div className="card-glass mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-lg font-bold">Add New Bike</h2>
              <button onClick={() => setShowAddBike(false)}><X className="w-5 h-5 text-muted-foreground" /></button>
            </div>
            <form onSubmit={handleAddBike} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div><label className="text-xs font-medium text-muted-foreground mb-1.5 block">Name</label><input className="input-dark text-sm" value={newBike.name} onChange={(e) => setNewBike({ ...newBike, name: e.target.value })} required /></div>
              <div><label className="text-xs font-medium text-muted-foreground mb-1.5 block">Model</label><input className="input-dark text-sm" value={newBike.model} onChange={(e) => setNewBike({ ...newBike, model: e.target.value })} required /></div>
              <div><label className="text-xs font-medium text-muted-foreground mb-1.5 block">Registration #</label><input className="input-dark text-sm" value={newBike.registrationNumber} onChange={(e) => setNewBike({ ...newBike, registrationNumber: e.target.value })} required /></div>
              <div><label className="text-xs font-medium text-muted-foreground mb-1.5 block">Image URL</label><input className="input-dark text-sm" value={newBike.imageUrl} onChange={(e) => setNewBike({ ...newBike, imageUrl: e.target.value })} /></div>
              <div><label className="text-xs font-medium text-muted-foreground mb-1.5 block">Price 8hrs (₹)</label><input type="number" className="input-dark text-sm" value={newBike.price8hrs} onChange={(e) => setNewBike({ ...newBike, price8hrs: Number(e.target.value) })} required /></div>
              <div><label className="text-xs font-medium text-muted-foreground mb-1.5 block">Price/Day (₹)</label><input type="number" className="input-dark text-sm" value={newBike.priceDay} onChange={(e) => setNewBike({ ...newBike, priceDay: Number(e.target.value) })} required /></div>
              <div><label className="text-xs font-medium text-muted-foreground mb-1.5 block">Price/Week (₹)</label><input type="number" className="input-dark text-sm" value={newBike.priceWeek} onChange={(e) => setNewBike({ ...newBike, priceWeek: Number(e.target.value) })} required /></div>
              <div><label className="text-xs font-medium text-muted-foreground mb-1.5 block">Price/Month (₹)</label><input type="number" className="input-dark text-sm" value={newBike.priceMonth} onChange={(e) => setNewBike({ ...newBike, priceMonth: Number(e.target.value) })} required /></div>
              <div><label className="text-xs font-medium text-muted-foreground mb-1.5 block">Caution Deposit (₹)</label><input type="number" className="input-dark text-sm" value={newBike.cautionDeposit} onChange={(e) => setNewBike({ ...newBike, cautionDeposit: Number(e.target.value) })} required /></div>
              <div className="sm:col-span-2 lg:col-span-3"><button type="submit" className="btn-primary text-sm">Add Bike</button></div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="card-glass overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Name", "Model", "Reg #", "Day Price", "Status", "Actions"].map((h) => (
                    <th key={h} className="text-left py-3 px-3 text-xs text-muted-foreground font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bikes.map((b) => (
                  <tr key={b.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                    <td className="py-3 px-3 font-medium">{b.name}</td>
                    <td className="py-3 px-3 text-muted-foreground">{b.model}</td>
                    <td className="py-3 px-3 text-muted-foreground">{b.registrationNumber}</td>
                    <td className="py-3 px-3 text-primary font-bold">₹{b.priceDay}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${bikeStatusColors[b.status] || ""}`}>{b.status}</span>
                    </td>
                    <td className="py-3 px-3">
                      {actionLoading === b.id ? (
                        <span className="text-xs text-muted-foreground">...</span>
                      ) : (
                        <div className="flex gap-2">
                          {b.status === "AVAILABLE" && <button onClick={() => handleRepair(b.id)} className="p-1.5 rounded hover:bg-secondary transition-colors" title="Mark as Repair"><Wrench className="w-3.5 h-3.5 text-muted-foreground" /></button>}
                          {b.status === "REPAIR" && <button onClick={() => handleMarkAvailable(b.id)} className="p-1.5 rounded hover:bg-secondary transition-colors" title="Mark Available"><CheckCircle className="w-3.5 h-3.5 text-accent" /></button>}
                          {isOwner && b.status !== "DECOMMISSIONED" && <button onClick={() => handleDeleteBike(b.id)} className="p-1.5 rounded hover:bg-destructive/10 transition-colors" title="Decommission"><Trash2 className="w-3.5 h-3.5 text-destructive" /></button>}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
                {bikes.length === 0 && (
                  <tr><td colSpan={6} className="py-8 text-center text-muted-foreground">No bikes found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

// ─── Admin Settings (Owner only) ───
export const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState<"pricing" | "employees" | "analytics">("pricing");

  // Config state
  const [config, setConfig] = useState<PlatformConfig | null>(null);
  const [configLoading, setConfigLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  // Staff state
  const [staff, setStaff] = useState<StaffUser[]>([]);
  const [staffLoading, setStaffLoading] = useState(true);
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [newStaff, setNewStaff] = useState({ name: "", email: "", password: "" });

  // Analytics state
  const [monthlyData, setMonthlyData] = useState<MonthlyAnalytics[]>([]);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);

  useEffect(() => {
    if (activeTab === "pricing") {
      setConfigLoading(true);
      ownerApi.getConfig().then((res) => setConfig(res.config)).catch(() => {}).finally(() => setConfigLoading(false));
    }
    if (activeTab === "employees") {
      setStaffLoading(true);
      ownerApi.getStaff().then((res) => setStaff(res.staff)).catch(() => {}).finally(() => setStaffLoading(false));
    }
    if (activeTab === "analytics") {
      setAnalyticsLoading(true);
      ownerApi.getMonthlyAnalytics().then((res) => setMonthlyData(res.data)).catch(() => {}).finally(() => setAnalyticsLoading(false));
    }
  }, [activeTab]);

  const handleSaveConfig = async () => {
    if (!config) return;
    try {
      const res = await ownerApi.updateConfig({
        helmetPrice: config.helmetPrice,
        lateFeePerHour: config.lateFeePerHour,
        maxLateFeeCap: config.maxLateFeeCap,
      });
      setConfig(res.config);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch { /* */ }
  };

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await ownerApi.createStaff(newStaff);
      setShowAddStaff(false);
      setNewStaff({ name: "", email: "", password: "" });
      const res = await ownerApi.getStaff();
      setStaff(res.staff);
    } catch { /* */ }
  };

  const handleDeleteStaff = async (id: string) => {
    if (!confirm("Deactivate this employee?")) return;
    try {
      await ownerApi.deleteStaff(id);
      const res = await ownerApi.getStaff();
      setStaff(res.staff);
    } catch { /* */ }
  };

  const maxRev = monthlyData.length > 0 ? Math.max(...monthlyData.map((d) => d.revenue)) : 1;
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <h1 className="font-heading text-2xl font-bold mb-6">Settings</h1>

        <div className="flex gap-2 mb-6 flex-wrap">
          {[
            { key: "pricing" as const, label: "Pricing & Policies" },
            { key: "employees" as const, label: "Staff Management" },
            { key: "analytics" as const, label: "Analytics" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.key ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "pricing" && (
          configLoading ? (
            <div className="flex items-center justify-center py-20"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
          ) : config ? (
            <div className="card-glass max-w-2xl">
              <h2 className="font-heading text-lg font-bold mb-6">Platform Configuration</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Helmet Price (₹)</label>
                  <input type="number" className="input-dark text-sm" value={config.helmetPrice} onChange={(e) => setConfig({ ...config, helmetPrice: Number(e.target.value) })} />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Late Fee / Hour (₹)</label>
                  <input type="number" className="input-dark text-sm" value={config.lateFeePerHour} onChange={(e) => setConfig({ ...config, lateFeePerHour: Number(e.target.value) })} />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Max Late Fee Cap (₹)</label>
                  <input type="number" className="input-dark text-sm" value={config.maxLateFeeCap} onChange={(e) => setConfig({ ...config, maxLateFeeCap: Number(e.target.value) })} />
                </div>
              </div>
              <button onClick={handleSaveConfig} className="btn-primary mt-6 flex items-center gap-2">
                <Save className="w-4 h-4" /> {saved ? "Saved!" : "Save Settings"}
              </button>
            </div>
          ) : (
            <p className="text-muted-foreground">Failed to load configuration.</p>
          )
        )}

        {activeTab === "employees" && (
          <>
            <div className="flex justify-end mb-4">
              <button onClick={() => setShowAddStaff(!showAddStaff)} className="btn-primary text-sm flex items-center gap-2"><Plus className="w-4 h-4" /> Add Employee</button>
            </div>
            {showAddStaff && (
              <form onSubmit={handleAddStaff} className="card-glass mb-6 max-w-lg">
                <h3 className="font-heading font-bold mb-4">New Employee</h3>
                <div className="space-y-3">
                  <div><label className="text-xs font-medium text-muted-foreground mb-1.5 block">Name</label><input className="input-dark text-sm" value={newStaff.name} onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })} required /></div>
                  <div><label className="text-xs font-medium text-muted-foreground mb-1.5 block">Email</label><input type="email" className="input-dark text-sm" value={newStaff.email} onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })} required /></div>
                  <div><label className="text-xs font-medium text-muted-foreground mb-1.5 block">Password</label><input type="password" className="input-dark text-sm" value={newStaff.password} onChange={(e) => setNewStaff({ ...newStaff, password: e.target.value })} required /></div>
                </div>
                <button type="submit" className="btn-primary mt-4 text-sm">Create Employee</button>
              </form>
            )}
            {staffLoading ? (
              <div className="flex items-center justify-center py-20"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
            ) : (
              <div className="card-glass overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      {["Name", "Email", "Role", "Status", "Joined", "Actions"].map((h) => (
                        <th key={h} className="text-left py-3 px-3 text-xs text-muted-foreground font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {staff.map((s) => (
                      <tr key={s.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                        <td className="py-3 px-3 font-medium">{s.name}</td>
                        <td className="py-3 px-3 text-muted-foreground">{s.email}</td>
                        <td className="py-3 px-3 text-muted-foreground flex items-center gap-1">
                          {s.role === "OWNER" && <Shield className="w-3.5 h-3.5 text-primary" />}
                          {s.role}
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${s.isActive ? "bg-accent/20 text-accent" : "bg-muted text-muted-foreground"}`}>
                            {s.isActive ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-muted-foreground">{s.createdAt ? new Date(s.createdAt).toLocaleDateString() : "-"}</td>
                        <td className="py-3 px-3">
                          {s.role !== "OWNER" && (
                            <button onClick={() => handleDeleteStaff(s.id)} className="p-1.5 rounded hover:bg-destructive/10 transition-colors"><Trash2 className="w-3.5 h-3.5 text-destructive" /></button>
                          )}
                        </td>
                      </tr>
                    ))}
                    {staff.length === 0 && (
                      <tr><td colSpan={6} className="py-8 text-center text-muted-foreground">No staff found</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {activeTab === "analytics" && (
          analyticsLoading ? (
            <div className="flex items-center justify-center py-20"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="card-glass">
                  <p className="text-xs text-muted-foreground mb-1">Total Revenue (YTD)</p>
                  <p className="font-heading text-2xl font-bold text-primary">₹{monthlyData.reduce((a, d) => a + d.revenue, 0).toLocaleString()}</p>
                </div>
                <div className="card-glass">
                  <p className="text-xs text-muted-foreground mb-1">Total Bookings (YTD)</p>
                  <p className="font-heading text-2xl font-bold">{monthlyData.reduce((a, d) => a + d.bookings, 0)}</p>
                </div>
                <div className="card-glass">
                  <p className="text-xs text-muted-foreground mb-1">Avg. Revenue/Booking</p>
                  <p className="font-heading text-2xl font-bold">
                    ₹{monthlyData.reduce((a, d) => a + d.bookings, 0) > 0
                      ? Math.round(monthlyData.reduce((a, d) => a + d.revenue, 0) / monthlyData.reduce((a, d) => a + d.bookings, 0))
                      : 0}
                  </p>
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
                      <span className="text-xs text-muted-foreground">{monthNames[d.month - 1]}</span>
                      <span className="text-xs text-accent">{d.bookings} rides</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )
        )}
      </main>
    </div>
  );
};

// ─── Staff/Admin Login ───
export const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { staffLogin, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  // If already logged in as staff/owner, redirect
  if (isAuthenticated && (user?.role === "staff" || user?.role === "owner")) {
    navigate("/admin");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const success = await staffLogin(email, password);
    if (success) {
      navigate("/admin");
    } else {
      setError("Invalid email or password.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex items-center justify-center min-h-screen px-4">
      <div className="card-glass max-w-sm w-full">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "var(--gradient-primary)" }}>
            <Bike className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="font-heading text-2xl font-bold">Staff Portal</h1>
          <p className="text-sm text-muted-foreground mt-1">Sign in to manage Snap Rides</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input className="input-dark !pl-10 text-sm" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="staff@snaprides.com" required />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input className="input-dark !pl-10 text-sm" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
            </div>
          </div>
          {error && <p className="text-xs text-destructive">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-xs text-muted-foreground text-center mt-6">
          Use your staff credentials to sign in
        </p>
      </div>
      </div>
    </div>
  );
};

// ─── Offline Booking (embedded in admin) ───
export const AdminOfflineBooking = () => {
  const [form, setForm] = useState({
    customerName: "", customerPhone: "", bikeId: "", durationType: "DAY" as DurationType, startDate: "", startTime: "10:00", helmetsRequested: 0, paymentMethod: "CASH" as PaymentMethod,
  });
  const [bikes, setBikes] = useState<BikeType[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    employeeApi.getBikes()
      .then((res) => setBikes(res.bikes.filter((b) => b.status === "AVAILABLE")))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");
    try {
      if (!form.startDate || !form.startTime) {
        throw new Error("Start date and time are required.");
      }
      const startTime = new Date(`${form.startDate}T${form.startTime}:00`).toISOString();
      const res = await employeeApi.createOfflineBooking({
        customerName: form.customerName,
        customerPhone: form.customerPhone,
        bikeId: form.bikeId,
        durationType: form.durationType,
        startTime,
        helmetsRequested: form.helmetsRequested,
        paymentMethod: form.paymentMethod,
      });
      setSuccess(`Booking created! Code: ${res.booking.bookingCode}`);
      setForm({ customerName: "", customerPhone: "", bikeId: "", durationType: "DAY", startDate: "", startTime: "10:00", helmetsRequested: 0, paymentMethod: "CASH" });
    } catch (err: unknown) {
      setError(extractError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <h1 className="font-heading text-2xl font-bold mb-6">Offline Booking (Walk-in)</h1>

        {success && <div className="mb-4 p-3 rounded-lg bg-accent/10 text-accent text-sm">{success}</div>}
        {error && <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="card-glass max-w-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Customer Name</label>
              <input className="input-dark text-sm" value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} required />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Phone</label>
              <input className="input-dark text-sm" value={form.customerPhone} onChange={(e) => setForm({ ...form, customerPhone: e.target.value.replace(/\D/g, "") })} minLength={10} maxLength={10} required pattern="[0-9]{10}" title="Must be a 10 digit number" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Bike</label>
              {loading ? (
                <div className="input-dark text-sm text-muted-foreground">Loading bikes...</div>
              ) : (
                <select className="input-dark text-sm" value={form.bikeId} onChange={(e) => setForm({ ...form, bikeId: e.target.value })} required>
                  <option value="">Select bike</option>
                  {bikes.map((b) => (
                    <option key={b.id} value={b.id}>{b.name} — ₹{b.priceDay}/day</option>
                  ))}
                </select>
              )}
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Duration</label>
              <select className="input-dark text-sm" value={form.durationType} onChange={(e) => setForm({ ...form, durationType: e.target.value as DurationType })}>
                {(Object.keys(DURATION_LABELS) as DurationType[]).map((key) => (
                  <option key={key} value={key}>{DURATION_LABELS[key]}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Start Date</label>
              <input type="date" className="input-dark text-sm" value={form.startDate} min={new Date().toISOString().split("T")[0]} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Start Time</label>
              <input type="time" className="input-dark text-sm" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} required />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Helmets</label>
              <select className="input-dark text-sm" value={form.helmetsRequested} onChange={(e) => setForm({ ...form, helmetsRequested: Number(e.target.value) })}>
                <option value={0}>None</option>
                <option value={1}>1</option>
                <option value={2}>2</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Payment Method</label>
              <select className="input-dark text-sm" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value as PaymentMethod })}>
                <option value="CASH">Cash</option>
                <option value="UPI">UPI</option>
              </select>
            </div>
          </div>
          <button type="submit" disabled={submitting} className="btn-primary mt-6 flex items-center gap-2 disabled:opacity-50">
            <CalendarCheck className="w-4 h-4" />
            {submitting ? "Creating..." : "Create Booking"}
          </button>
        </form>
      </main>
    </div>
  );
};

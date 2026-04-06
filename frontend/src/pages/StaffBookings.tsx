import StaffSidebar from "@/components/StaffSidebar";

const StaffBookings = () => {
  const bookings = [
    { id: "SR001", customer: "Rahul K.", phone: "9876543210", bike: "Yamaha R15", start: "2026-04-01 10:00", end: "2026-04-02 10:00", status: "Active" },
    { id: "SR002", customer: "Priya M.", phone: "9876543211", bike: "Honda Activa", start: "2026-04-01 09:00", end: "2026-04-01 18:00", status: "Returned" },
    { id: "SR003", customer: "Amit S.", phone: "9876543212", bike: "RE Classic 350", start: "2026-04-02 11:00", end: "2026-04-03 11:00", status: "Pending Pickup" },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <StaffSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <h1 className="font-heading text-2xl font-bold mb-6">Bookings Management</h1>
        <div className="card-glass overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {["ID", "Customer", "Phone", "Bike", "Start", "End", "Status", "Action"].map((h) => (
                  <th key={h} className="text-left py-3 px-3 text-xs text-muted-foreground font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                  <td className="py-3 px-3 font-medium text-primary">{b.id}</td>
                  <td className="py-3 px-3">{b.customer}</td>
                  <td className="py-3 px-3 text-muted-foreground">{b.phone}</td>
                  <td className="py-3 px-3">{b.bike}</td>
                  <td className="py-3 px-3 text-muted-foreground text-xs">{b.start}</td>
                  <td className="py-3 px-3 text-muted-foreground text-xs">{b.end}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      b.status === "Active" ? "bg-accent/20 text-accent" :
                      b.status === "Returned" ? "bg-muted text-muted-foreground" :
                      "bg-primary/20 text-primary"
                    }`}>{b.status}</span>
                  </td>
                  <td className="py-3 px-3">
                    <button className="text-xs text-primary hover:underline">View</button>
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

export default StaffBookings;

import StaffSidebar from "@/components/StaffSidebar";

const OwnerBookings = () => {
  const bookings = [
    { id: "SR001", customer: "Rahul K.", bike: "Yamaha R15", revenue: 899, status: "Active", hub: "Lalpur" },
    { id: "SR002", customer: "Priya M.", bike: "Honda Activa", revenue: 449, status: "Completed", hub: "Kanke Road" },
    { id: "SR003", customer: "Amit S.", bike: "RE Classic 350", revenue: 1099, status: "Pending", hub: "Station" },
    { id: "SR004", customer: "Sneha D.", bike: "KTM 390 Adv", revenue: 1499, status: "Active", hub: "Lalpur" },
    { id: "SR005", customer: "Vikram P.", bike: "Pulsar NS200", revenue: 699, status: "Completed", hub: "Doranda" },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <StaffSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <h1 className="font-heading text-2xl font-bold mb-6">All Bookings</h1>
        <div className="card-glass overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {["ID", "Customer", "Bike", "Hub", "Revenue", "Status"].map((h) => (
                  <th key={h} className="text-left py-3 px-3 text-xs text-muted-foreground font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                  <td className="py-3 px-3 font-medium text-primary">{b.id}</td>
                  <td className="py-3 px-3">{b.customer}</td>
                  <td className="py-3 px-3">{b.bike}</td>
                  <td className="py-3 px-3 text-muted-foreground">{b.hub}</td>
                  <td className="py-3 px-3 text-primary font-bold">₹{b.revenue}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      b.status === "Active" ? "bg-accent/20 text-accent" :
                      b.status === "Completed" ? "bg-muted text-muted-foreground" :
                      "bg-primary/20 text-primary"
                    }`}>{b.status}</span>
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

export default OwnerBookings;

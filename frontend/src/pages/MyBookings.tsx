import { CalendarCheck, Clock, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const MyBookings = () => {
  const bookings = [
    { id: "SR001", bike: "Yamaha R15 V4", date: "2026-04-01", status: "Active", location: "Lalpur, Ranchi", amount: "₹899" },
    { id: "SR002", bike: "Honda Activa 6G", date: "2026-03-28", status: "Completed", location: "Kanke Road, Ranchi", amount: "₹449" },
    { id: "SR003", bike: "RE Classic 350", date: "2026-03-20", status: "Completed", location: "Ranchi Station", amount: "₹1,099" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-3xl font-bold mb-8">My Bookings</h1>

          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="card-glass flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-primary font-mono font-bold">{b.id}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      b.status === "Active" ? "bg-accent/20 text-accent" : "bg-muted text-muted-foreground"
                    }`}>{b.status}</span>
                  </div>
                  <h3 className="font-heading font-bold">{b.bike}</h3>
                  <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><CalendarCheck className="w-3.5 h-3.5" />{b.date}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{b.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-heading text-lg font-bold text-primary">{b.amount}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default MyBookings;

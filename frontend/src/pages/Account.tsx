import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarCheck, MapPin, Phone, Bike as BikeIcon, User, LogOut } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { bookingsApi, DURATION_LABELS, type Booking } from "@/lib/api";

const statusColors: Record<string, string> = {
  PENDING_PAYMENT: "bg-primary/20 text-primary",
  CONFIRMED: "bg-accent/20 text-accent",
  ACTIVE: "bg-accent/20 text-accent",
  COMPLETED: "bg-muted text-muted-foreground",
  CANCELLED: "bg-destructive/20 text-destructive",
};

const Account = () => {
  const { user, isAuthenticated, sendOtp, verifyOtp, logout } = useAuth();
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user?.role === "customer") {
      setBookingsLoading(true);
      bookingsApi
        .getMine()
        .then((data) => setBookings(data.bookings))
        .catch(() => setBookings([]))
        .finally(() => setBookingsLoading(false));
    }
  }, [isAuthenticated, user]);

  const handleSendOtp = async () => {
    if (phone.length === 10 && name.trim()) {
      setLoading(true);
      setError("");
      const ok = await sendOtp(name.trim(), phone);
      setLoading(false);
      if (ok) {
        setOtpSent(true);
      } else {
        setError("Failed to send OTP.");
      }
    }
  };

  const handleVerify = async () => {
    setLoading(true);
    setError("");
    const ok = await verifyOtp(phone, otp);
    setLoading(false);
    if (!ok) {
      setError("Invalid OTP. Please try again.");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 pb-12 flex items-center justify-center min-h-screen">
          <div className="card-glass max-w-sm w-full mx-4">
            <div className="text-center mb-8">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "var(--gradient-primary)" }}>
                <BikeIcon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="font-heading text-2xl font-bold">Welcome to Snap Rides</h1>
              <p className="text-sm text-muted-foreground mt-1">Verify your phone to get started</p>
            </div>

            {error && <p className="text-xs text-destructive mb-4 text-center">{error}</p>}

            {!otpSent ? (
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Your Name</label>
                <input className="input-dark text-sm mb-4" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Mobile Number</label>
                <div className="flex gap-2 mb-4">
                  <span className="input-dark !w-16 text-center text-sm flex items-center justify-center">+91</span>
                  <div className="relative flex-1">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      className="input-dark !pl-10 text-sm"
                      placeholder="Enter 10-digit number"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    />
                  </div>
                </div>
                <button onClick={handleSendOtp} disabled={phone.length !== 10 || !name.trim() || loading} className="btn-primary w-full disabled:opacity-50">
                  {loading ? "Sending..." : "Send OTP"}
                </button>
              </div>
            ) : (
              <div>
                <p className="text-sm text-muted-foreground mb-4">OTP sent to +91 {phone}</p>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Enter OTP</label>
                <input
                  className="input-dark text-sm text-center tracking-[0.5em] mb-4"
                  placeholder="• • • • • •"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                />
                <button onClick={handleVerify} disabled={otp.length !== 6 || loading} className="btn-primary w-full disabled:opacity-50">
                  {loading ? "Verifying..." : "Verify & Continue"}
                </button>
                <button onClick={() => setOtpSent(false)} className="text-xs text-muted-foreground mt-3 w-full text-center hover:text-primary transition-colors">
                  Change number
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Profile header */}
          <div className="card-glass mb-8 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center">
                <User className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-heading text-2xl font-bold">{user?.name}</h1>
                <p className="text-sm text-muted-foreground">{user?.phone ? `+91 ${user.phone}` : user?.email || "Customer"}</p>
              </div>
            </div>
            <button onClick={logout} className="btn-outline text-sm flex items-center gap-2">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>

          <h2 className="font-heading text-xl font-bold mb-4">Booking History</h2>

          {bookingsLoading ? (
            <div className="text-center py-12">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-sm text-muted-foreground">Loading bookings...</p>
            </div>
          ) : bookings.length === 0 ? (
            <div className="card-glass text-center py-12">
              <p className="text-lg font-heading font-bold mb-2">No bookings yet</p>
              <p className="text-sm text-muted-foreground">Book your first ride and it will appear here!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((b) => (
                <div key={b.id} className="card-glass flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-primary font-mono font-bold">{b.bookingCode}</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${statusColors[b.status] || "bg-muted text-muted-foreground"}`}>
                        {b.status.replace("_", " ")}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold">{b.bike?.name || "Bike"}</h3>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><CalendarCheck className="w-3.5 h-3.5" />{DURATION_LABELS[b.durationType]}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{new Date(b.startTime).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    {b.bill && (
                      <p className="font-heading text-lg font-bold text-primary">₹{b.bill.subtotal}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Account;

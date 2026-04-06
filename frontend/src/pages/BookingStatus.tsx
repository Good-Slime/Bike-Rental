import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle, Copy, ArrowRight, Search, MapPin, Clock, Bike, XCircle } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BookingStatus = () => {
  const { booking } = useBooking();
  const [code, setCode] = useState("");
  const [tracked, setTracked] = useState(false);
  const [activeTab, setActiveTab] = useState<"success" | "track">(booking.bookingCode ? "success" : "track");

  const copyCode = () => {
    if (booking.bookingCode) navigator.clipboard.writeText(booking.bookingCode);
  };

  const handleTrack = () => {
    if (code.length > 3) setTracked(true);
  };

  const statusSteps = [
    { label: "Booking Confirmed", done: true, icon: CheckCircle },
    { label: "Bike Ready for Pickup", done: true, icon: Bike },
    { label: "Picked Up", done: false, icon: MapPin },
    { label: "Ride Complete", done: false, icon: Clock },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-lg">
          {/* Tab switcher */}
          <div className="flex gap-2 mb-8 justify-center">
            {[
              { key: "success" as const, label: "Booking Confirmed" },
              { key: "track" as const, label: "Track Booking" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "success" && booking.bookingCode && (
            <div className="card-glass text-center fade-in-up">
              <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-accent" />
              </div>
              <h1 className="font-heading text-2xl font-bold mb-2">Booking Confirmed!</h1>
              <p className="text-sm text-muted-foreground mb-6">Your ride is all set. Here's your booking details.</p>

              <div className="bg-secondary rounded-lg p-4 mb-6">
                <p className="text-xs text-muted-foreground mb-1">Booking Code</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="font-heading text-2xl font-bold text-primary tracking-wider">{booking.bookingCode}</span>
                  <button onClick={copyCode} className="p-1.5 rounded hover:bg-muted transition-colors">
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              </div>

              <div className="text-left space-y-2 mb-6 text-sm">
                {booking.bikeName && <div className="flex justify-between"><span className="text-muted-foreground">Bike</span><span>{booking.bikeName}</span></div>}
                <div className="flex justify-between"><span className="text-muted-foreground">Location</span><span>{booking.location}</span></div>
                {booking.bikePrice && <div className="flex justify-between"><span className="text-muted-foreground">Total Paid</span><span className="text-primary font-bold">₹{booking.bikePrice}</span></div>}
              </div>

              <div className="flex flex-col gap-3">
                <button onClick={() => setActiveTab("track")} className="btn-primary flex items-center justify-center gap-2">
                  Track Booking <ArrowRight className="w-4 h-4" />
                </button>
                <Link to="/" className="btn-outline text-sm">Back to Home</Link>
              </div>
            </div>
          )}

          {activeTab === "success" && !booking.bookingCode && (
            <div className="card-glass text-center fade-in-up">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
                <XCircle className="w-10 h-10 text-muted-foreground" />
              </div>
              <h1 className="font-heading text-2xl font-bold mb-2">No Active Booking</h1>
              <p className="text-sm text-muted-foreground mb-6">You don't have a recent booking to show.</p>
              <Link to="/bikes" className="btn-primary inline-flex items-center gap-2">
                Browse Bikes <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          {activeTab === "track" && (
            <>
              <div className="card-glass mb-8 fade-in-up">
                <h1 className="font-heading text-xl font-bold mb-4 text-center">Track Your Booking</h1>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Booking Code</label>
                <div className="flex gap-2">
                  <input
                    className="input-dark text-sm flex-1 tracking-wider uppercase"
                    placeholder="Enter booking code"
                    value={code}
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                  />
                  <button onClick={handleTrack} className="btn-primary !px-5 flex items-center gap-2">
                    <Search className="w-4 h-4" /> Track
                  </button>
                </div>
              </div>

              {tracked && (
                <div className="card-glass fade-in-up">
                  <h2 className="font-heading text-lg font-bold mb-6">Booking Status</h2>
                  <div className="space-y-0">
                    {statusSteps.map((step, idx) => (
                      <div key={idx} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step.done ? "bg-accent/20 text-accent" : "bg-secondary text-muted-foreground"}`}>
                            <step.icon className="w-4 h-4" />
                          </div>
                          {idx < statusSteps.length - 1 && (
                            <div className={`w-0.5 h-10 ${step.done ? "bg-accent" : "bg-border"}`} />
                          )}
                        </div>
                        <div className="pb-8">
                          <p className={`text-sm font-medium ${step.done ? "text-foreground" : "text-muted-foreground"}`}>{step.label}</p>
                          {step.done && <p className="text-xs text-muted-foreground mt-0.5">Completed</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BookingStatus;

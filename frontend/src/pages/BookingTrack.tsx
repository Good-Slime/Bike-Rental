import { useState } from "react";
import { Search, MapPin, Clock, CheckCircle, Bike } from "lucide-react";
import Navbar from "@/components/Navbar";

const BookingTrack = () => {
  const [code, setCode] = useState("");
  const [tracked, setTracked] = useState(false);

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
          <h1 className="font-heading text-3xl font-bold mb-6 text-center">Track Your Booking</h1>

          <div className="card-glass mb-8">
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
        </div>
      </div>
    </div>
  );
};

export default BookingTrack;

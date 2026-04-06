import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Calendar, Clock, Search } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { LOCATIONS, DURATION_LABELS, type DurationType } from "@/lib/api";

const HeroSearch = () => {
  const navigate = useNavigate();
  const { booking, updateBooking } = useBooking();
  const [showLocations, setShowLocations] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const handleSearch = () => {
    if (booking.startDate) {
      navigate("/bikes");
    }
  };

  return (
    <div className="card-glass p-4 md:p-6 glow-yellow">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        <div className="relative md:col-span-1">
          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Pickup Location</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
            <input
              className="input-dark !pl-10 text-sm"
              value={booking.location}
              onFocus={() => setShowLocations(true)}
              onBlur={() => setTimeout(() => setShowLocations(false), 200)}
              onChange={(e) => updateBooking({ location: e.target.value })}
              placeholder="Select location"
            />
            {showLocations && (
              <div className="absolute top-full left-0 right-0 mt-1 glass-strong rounded-lg py-1 z-20 max-h-48 overflow-y-auto">
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc}
                    className="w-full text-left px-4 py-2.5 text-sm text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                    onMouseDown={() => { updateBooking({ location: loc }); setShowLocations(false); }}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Start Date</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
            <input
              type="date"
              className="input-dark !pl-10 text-sm"
              value={booking.startDate}
              min={today}
              onChange={(e) => updateBooking({ startDate: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Start Time</label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
            <input
              type="time"
              className="input-dark !pl-10 text-sm"
              value={booking.startTime}
              onChange={(e) => updateBooking({ startTime: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Duration</label>
          <select
            className="input-dark text-sm"
            value={booking.durationType}
            onChange={(e) => updateBooking({ durationType: e.target.value as DurationType })}
          >
            {(Object.keys(DURATION_LABELS) as DurationType[]).map((key) => (
              <option key={key} value={key}>{DURATION_LABELS[key]}</option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button onClick={handleSearch} className="btn-primary w-full flex items-center justify-center gap-2 text-sm">
            <Search className="w-4 h-4" />
            Search Bikes
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSearch;

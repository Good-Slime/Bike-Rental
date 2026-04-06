import { Link } from "react-router-dom";
import { CheckCircle, Copy, ArrowRight } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import Navbar from "@/components/Navbar";

const BookingSuccess = () => {
  const { booking } = useBooking();

  const copyCode = () => {
    if (booking.bookingCode) navigator.clipboard.writeText(booking.bookingCode);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12 flex items-center justify-center min-h-screen">
        <div className="card-glass max-w-md w-full text-center mx-4">
          <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-accent" />
          </div>
          <h1 className="font-heading text-2xl font-bold mb-2">Booking Confirmed!</h1>
          <p className="text-sm text-muted-foreground mb-6">Your ride is all set. Here's your booking details.</p>

          {booking.bookingCode && (
            <div className="bg-secondary rounded-lg p-4 mb-6">
              <p className="text-xs text-muted-foreground mb-1">Booking Code</p>
              <div className="flex items-center justify-center gap-2">
                <span className="font-heading text-2xl font-bold text-primary tracking-wider">{booking.bookingCode}</span>
                <button onClick={copyCode} className="p-1.5 rounded hover:bg-muted transition-colors">
                  <Copy className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </div>
          )}

          <div className="text-left space-y-2 mb-6 text-sm">
            {booking.bikeName && <div className="flex justify-between"><span className="text-muted-foreground">Bike</span><span>{booking.bikeName}</span></div>}
            <div className="flex justify-between"><span className="text-muted-foreground">Location</span><span>{booking.location}</span></div>
            {booking.bikePrice && <div className="flex justify-between"><span className="text-muted-foreground">Total Paid</span><span className="text-primary font-bold">₹{booking.bikePrice}</span></div>}
          </div>

          <div className="flex flex-col gap-3">
            <Link to="/booking/track" className="btn-primary flex items-center justify-center gap-2">
              Track Booking <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/" className="btn-outline text-sm">Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;

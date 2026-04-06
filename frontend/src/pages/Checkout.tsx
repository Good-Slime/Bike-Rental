import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Shield, Clock, HardHat } from "lucide-react";
import Navbar from "@/components/Navbar";
import { bikesApi, bookingsApi, getPriceForDuration, DURATION_LABELS, LOCATIONS, type Bike, type DurationType } from "@/lib/api";
import { useBooking } from "@/context/BookingContext";
import { useAuth } from "@/context/AuthContext";

import bikeSport from "@/assets/bike-sport.jpg";
import bikeCruiser from "@/assets/bike-cruiser.jpg";
import bikeScooter from "@/assets/bike-scooter.jpg";
import bikeAdventure from "@/assets/bike-adventure.jpg";
import bikeStandard from "@/assets/bike-standard.jpg";

function getImage(bike: Bike): string {
  if (bike.imageUrl) return bike.imageUrl;
  const m = bike.model.toLowerCase();
  if (m.includes("scooter")) return bikeScooter;
  if (m.includes("cruiser")) return bikeCruiser;
  if (m.includes("adventure")) return bikeAdventure;
  if (m.includes("sport")) return bikeSport;
  return bikeStandard;
}

const steps = ["Rental Details", "Add-ons", "Verification", "Payment"];

const Checkout = () => {
  const { bikeId } = useParams();
  const navigate = useNavigate();
  const { booking, updateBooking } = useBooking();
  const { isAuthenticated, sendOtp, verifyOtp } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const [bike, setBike] = useState<Bike | null>(null);
  const [loadingBike, setLoadingBike] = useState(true);

  // Fetch bike details
  useEffect(() => {
    if (!bikeId) return;
    setLoadingBike(true);
    const startTime = booking.startDate && booking.startTime
      ? new Date(`${booking.startDate}T${booking.startTime}:00`).toISOString()
      : new Date().toISOString();

    bikesApi
      .getAvailable(startTime, booking.durationType)
      .then((data) => {
        const found = data.bikes.find((b) => b.id === bikeId);
        setBike(found || null);
      })
      .catch(() => setBike(null))
      .finally(() => setLoadingBike(false));
  }, [bikeId, booking.startDate, booking.startTime, booking.durationType]);

  if (loadingBike) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!bike) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-2xl font-bold mb-2">Bike not found</h1>
          <p className="text-sm text-muted-foreground mb-4">This bike may not be available for your selected time.</p>
          <button onClick={() => navigate("/bikes")} className="btn-primary text-sm mt-4">Browse Bikes</button>
        </div>
      </div>
    );
  }

  const rentalPrice = getPriceForDuration(bike, booking.durationType);
  const helmetsRequested = booking.addons.helmet ? (booking.addons.helmetsRequested || 1) : 0;
  const helmetChargeEstimate = helmetsRequested * 50; // estimate; actual calculated by backend
  const cautionDeposit = bike.cautionDeposit;
  const totalEstimate = rentalPrice + helmetChargeEstimate + cautionDeposit;

  const handleNext = () => { if (currentStep < steps.length - 1) setCurrentStep((s) => s + 1); };
  const handleBack = () => { if (currentStep > 0) setCurrentStep((s) => s - 1); };

  const handleSendOtp = async () => {
    if (phone.length === 10 && name.trim()) {
      setProcessing(true);
      const ok = await sendOtp(name.trim(), phone);
      setProcessing(false);
      if (ok) {
        setOtpSent(true);
        setError("");
      } else {
        setError("Failed to send OTP. Please try again.");
      }
    }
  };

  const handleVerifyOtp = async () => {
    setProcessing(true);
    setError("");
    const ok = await verifyOtp(phone, otp);
    setProcessing(false);
    if (ok) {
      handleNext();
    } else {
      setError("Invalid OTP. Please try again.");
    }
  };

  const handlePayment = async () => {
    setProcessing(true);
    setError("");
    try {
      const startTime = booking.startDate && booking.startTime
        ? new Date(`${booking.startDate}T${booking.startTime}:00`).toISOString()
        : new Date().toISOString();

      const data = await bookingsApi.create({
        bikeId: bike.id,
        durationType: booking.durationType,
        startTime,
        helmetsRequested,
      });

      updateBooking({
        bookingCode: data.booking.bookingCode,
        bikeId: bike.id,
        bikeName: bike.name,
        bikePrice: totalEstimate,
      });

      // If we get a Stripe checkout URL, redirect there
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      } else {
        navigate("/booking-status");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Booking failed";
      setError(msg);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          {/* Progress bar */}
          <div className="flex items-center gap-2 mb-10 max-w-2xl mx-auto">
            {steps.map((step, idx) => (
              <div key={step} className="flex-1 flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  idx <= currentStep ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                }`}>
                  {idx < currentStep ? <Check className="w-4 h-4" /> : idx + 1}
                </div>
                <span className="hidden sm:block text-xs text-muted-foreground">{step}</span>
                {idx < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 rounded ${idx < currentStep ? "bg-primary" : "bg-border"}`} />
                )}
              </div>
            ))}
          </div>

          {error && (
            <div className="max-w-5xl mx-auto mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm text-center">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="lg:col-span-2">
              {currentStep === 0 && (
                <div className="card-glass">
                  <h2 className="font-heading text-xl font-bold mb-6">Rental Details</h2>
                  <div className="flex gap-6 mb-6">
                    <img src={getImage(bike)} alt={bike.name} className="w-40 h-28 object-cover rounded-lg" />
                    <div>
                      <h3 className="font-heading text-lg font-bold">{bike.name}</h3>
                      <p className="text-sm text-muted-foreground">{bike.model} • {bike.registrationNumber}</p>
                      <p className="text-primary font-bold mt-2">₹{rentalPrice} / {DURATION_LABELS[booking.durationType]}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Start Date</label>
                      <input
                        type="date"
                        className="input-dark text-sm"
                        value={booking.startDate}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(e) => updateBooking({ startDate: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Start Time</label>
                      <input
                        type="time"
                        className="input-dark text-sm"
                        value={booking.startTime}
                        onChange={(e) => updateBooking({ startTime: e.target.value })}
                      />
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
                    <div>
                      <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Location</label>
                      <select
                        className="input-dark text-sm"
                        value={booking.location}
                        onChange={(e) => updateBooking({ location: e.target.value })}
                      >
                        {LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>{loc}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Caution Deposit</label>
                      <input className="input-dark text-sm" value={`₹${cautionDeposit} (refundable)`} readOnly />
                    </div>
                  </div>
                  <button onClick={handleNext} disabled={!booking.startDate} className="btn-primary mt-6 flex items-center gap-2 disabled:opacity-50">Continue <ArrowRight className="w-4 h-4" /></button>
                </div>
              )}

              {currentStep === 1 && (
                <div className="card-glass">
                  <h2 className="font-heading text-xl font-bold mb-6">Add-ons & Policies</h2>
                  <div className="space-y-4">
                    <label className="flex items-center gap-4 p-4 rounded-lg bg-secondary cursor-pointer hover:bg-muted transition-colors">
                      <input type="checkbox" checked={booking.addons.helmet} onChange={(e) => updateBooking({ addons: { ...booking.addons, helmet: e.target.checked, helmetsRequested: e.target.checked ? 1 : 0 } })} className="accent-primary w-5 h-5" />
                      <HardHat className="w-5 h-5 text-accent" />
                      <div className="flex-1"><p className="font-medium text-sm">Helmet Rental</p><p className="text-xs text-muted-foreground">ISI-certified helmet, sanitized before every use</p></div>
                      <span className="text-sm font-bold text-primary">₹50</span>
                    </label>
                    {booking.addons.helmet && (
                      <div className="p-4 rounded-lg bg-secondary">
                        <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Number of helmets</label>
                        <select
                          className="input-dark text-sm !w-24"
                          value={booking.addons.helmetsRequested || 1}
                          onChange={(e) => updateBooking({ addons: { ...booking.addons, helmetsRequested: Number(e.target.value) } })}
                        >
                          <option value={1}>1</option>
                          <option value={2}>2</option>
                        </select>
                      </div>
                    )}
                    <div className="p-4 rounded-lg bg-secondary">
                      <div className="flex items-center gap-3 mb-2"><Clock className="w-5 h-5 text-primary" /><p className="font-medium text-sm">Late Return Fee</p></div>
                      <p className="text-xs text-muted-foreground ml-8">Late fee applied per hour after scheduled return time.</p>
                    </div>
                    <label className="flex items-start gap-4 p-4 rounded-lg bg-secondary cursor-pointer">
                      <input type="checkbox" checked={booking.addons.lateFeeAcknowledged} onChange={(e) => updateBooking({ addons: { ...booking.addons, lateFeeAcknowledged: e.target.checked } })} className="accent-primary w-5 h-5 mt-0.5" />
                      <p className="text-xs text-muted-foreground">I acknowledge the late return policy and agree to the rental terms & conditions.</p>
                    </label>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button onClick={handleBack} className="btn-outline">Back</button>
                    <button onClick={handleNext} className="btn-primary flex items-center gap-2">Continue <ArrowRight className="w-4 h-4" /></button>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="card-glass">
                  <h2 className="font-heading text-xl font-bold mb-6">Phone Verification</h2>
                  {isAuthenticated ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4"><Check className="w-8 h-8 text-accent" /></div>
                      <p className="font-medium mb-1">Already Verified</p>
                      <p className="text-sm text-muted-foreground mb-6">You're logged in. Proceed to payment.</p>
                      <button onClick={handleNext} className="btn-primary">Proceed to Payment</button>
                    </div>
                  ) : (
                    <div className="max-w-sm mx-auto">
                      {!otpSent ? (
                        <>
                          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Your Name</label>
                          <input className="input-dark text-sm mb-4" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
                          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Mobile Number</label>
                          <div className="flex gap-2">
                            <span className="input-dark !w-16 text-center text-sm flex items-center justify-center">+91</span>
                            <input className="input-dark text-sm" placeholder="Enter 10-digit number" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} />
                          </div>
                          <button onClick={handleSendOtp} disabled={phone.length !== 10 || !name.trim() || processing} className="btn-primary w-full mt-4 disabled:opacity-50">
                            {processing ? "Sending..." : "Send OTP"}
                          </button>
                        </>
                      ) : (
                        <>
                          <p className="text-sm text-muted-foreground mb-4">OTP sent to +91 {phone}</p>
                          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Enter OTP</label>
                          <input className="input-dark text-sm text-center tracking-[0.5em]" placeholder="• • • • • •" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} />
                          <button onClick={handleVerifyOtp} disabled={otp.length !== 6 || processing} className="btn-primary w-full mt-4 disabled:opacity-50">
                            {processing ? "Verifying..." : "Verify & Continue"}
                          </button>
                        </>
                      )}
                    </div>
                  )}
                  <div className="flex gap-3 mt-6"><button onClick={handleBack} className="btn-outline">Back</button></div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="card-glass">
                  <h2 className="font-heading text-xl font-bold mb-6">Payment</h2>
                  <div className="space-y-4 mb-6">
                    <div className="p-4 rounded-lg bg-secondary flex items-center gap-3"><Shield className="w-5 h-5 text-accent" /><p className="text-sm">Your payment is secured with Stripe checkout</p></div>
                    <div className="p-4 rounded-lg bg-secondary">
                      <p className="text-sm text-muted-foreground">Click "Pay" to proceed to the secure Stripe payment page where you can complete your payment using card, UPI, or other methods.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={handleBack} className="btn-outline">Back</button>
                    <button onClick={handlePayment} disabled={processing} className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 pulse-glow">
                      {processing ? "Processing..." : `Pay ₹${totalEstimate}`}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="card-glass sticky top-24">
                <h3 className="font-heading text-sm font-bold mb-4">Booking Summary</h3>
                <img src={getImage(bike)} alt={bike.name} className="w-full h-32 object-cover rounded-lg mb-4" />
                <p className="font-heading font-bold">{bike.name}</p>
                <p className="text-xs text-muted-foreground mb-4">{bike.model} • {booking.location}</p>
                <div className="space-y-2 text-sm border-t border-border pt-4">
                  <div className="flex justify-between"><span className="text-muted-foreground">Rental ({DURATION_LABELS[booking.durationType]})</span><span>₹{rentalPrice}</span></div>
                  {helmetsRequested > 0 && <div className="flex justify-between"><span className="text-muted-foreground">Helmet x{helmetsRequested}</span><span>₹{helmetChargeEstimate}</span></div>}
                  <div className="flex justify-between"><span className="text-muted-foreground">Caution Deposit</span><span>₹{cautionDeposit}</span></div>
                  <div className="flex justify-between font-bold text-base pt-2 border-t border-border"><span>Total</span><span className="text-primary">₹{totalEstimate}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

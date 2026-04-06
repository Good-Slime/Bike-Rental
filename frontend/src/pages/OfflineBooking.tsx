import { useState, useEffect } from "react";
import StaffSidebar from "@/components/StaffSidebar";
import { employeeApi, DURATION_LABELS, extractError, type Bike, type DurationType, type PaymentMethod } from "@/lib/api";
import { CalendarCheck } from "lucide-react";

const OfflineBooking = () => {
  const [form, setForm] = useState({
    customerName: "", customerPhone: "", bikeId: "", durationType: "DAY" as DurationType, startDate: "", startTime: "10:00", helmetsRequested: 0, paymentMethod: "CASH" as PaymentMethod,
  });
  const [bikes, setBikes] = useState<Bike[]>([]);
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
      <StaffSidebar />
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

export default OfflineBooking;

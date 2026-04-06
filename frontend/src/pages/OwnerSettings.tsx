import { useState } from "react";
import StaffSidebar from "@/components/StaffSidebar";
import { Save } from "lucide-react";

const OwnerSettings = () => {
  const [settings, setSettings] = useState({
    helmetPrice: 50,
    lateFeePerHour: 100,
    gracePeriod: 30,
    minBookingHours: 4,
    deliveryFee: 100,
    securityDeposit: 500,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex min-h-screen bg-background">
      <StaffSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <h1 className="font-heading text-2xl font-bold mb-6">Platform Settings</h1>

        <div className="card-glass max-w-2xl">
          <h2 className="font-heading text-lg font-bold mb-6">Pricing & Policies</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { key: "helmetPrice", label: "Helmet Price (₹/day)" },
              { key: "lateFeePerHour", label: "Late Fee (₹/hour)" },
              { key: "gracePeriod", label: "Grace Period (minutes)" },
              { key: "minBookingHours", label: "Min Booking (hours)" },
              { key: "deliveryFee", label: "Delivery Fee (₹)" },
              { key: "securityDeposit", label: "Security Deposit (₹)" },
            ].map((field) => (
              <div key={field.key}>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">{field.label}</label>
                <input
                  type="number"
                  className="input-dark text-sm"
                  value={settings[field.key as keyof typeof settings]}
                  onChange={(e) => setSettings({ ...settings, [field.key]: Number(e.target.value) })}
                />
              </div>
            ))}
          </div>
          <button onClick={handleSave} className="btn-primary mt-6 flex items-center gap-2">
            <Save className="w-4 h-4" /> {saved ? "Saved!" : "Save Settings"}
          </button>
        </div>
      </main>
    </div>
  );
};

export default OwnerSettings;

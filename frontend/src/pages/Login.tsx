import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bike, Phone } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const Login = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { verifyOtp } = useAuth();
  const navigate = useNavigate();

  const handleSendOtp = () => {
    if (phone.length === 10) setOtpSent(true);
  };

  const handleVerify = async () => {
    setLoading(true);
    await verifyOtp(phone, otp);
    setLoading(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="card-glass max-w-sm w-full">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "var(--gradient-primary)" }}>
            <Bike className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="font-heading text-2xl font-bold">Welcome to Snap Rides</h1>
          <p className="text-sm text-muted-foreground mt-1">Verify your phone to get started</p>
        </div>

        {!otpSent ? (
          <div>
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
            <button onClick={handleSendOtp} disabled={phone.length !== 10} className="btn-primary w-full disabled:opacity-50">
              Send OTP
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
  );
};

export default Login;

import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Bike, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center px-4">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "var(--gradient-primary)" }}>
            <Bike className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="font-heading text-7xl font-black text-primary mb-4">404</h1>
          <h2 className="font-heading text-2xl font-bold mb-2">Page Not Found</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Looks like this road doesn't exist. Let's get you back on track.
          </p>
          <Link to="/" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Users, Bike, Target } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-sm text-primary font-semibold mb-2">ABOUT US</p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Reimagining Urban <span className="gradient-text">Mobility</span> in Ranchi
            </h1>
            <p className="text-muted-foreground">
              Snap Rides was born from a simple idea: getting a bike rental in Ranchi shouldn't be complicated. We're building the most convenient, affordable, and premium two-wheeler rental experience in Jharkhand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
            {[
              { icon: Target, title: "Our Mission", desc: "To make premium bike rentals accessible to every rider in Ranchi — students, professionals, and travelers alike." },
              { icon: Shield, title: "Safety First", desc: "Every bike undergoes rigorous safety checks. All rides include comprehensive insurance and roadside assistance." },
              { icon: Bike, title: "Premium Fleet", desc: "From zippy scooters to powerful adventure bikes — our fleet is well-maintained, sanitized, and ready to ride." },
              { icon: Users, title: "Community", desc: "Over 2,500 happy riders and counting. Join the Snap Rides community and explore Ranchi on two wheels." },
            ].map((item) => (
              <div key={item.title} className="card-glass flex gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "var(--gradient-primary)" }}>
                  <item.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;

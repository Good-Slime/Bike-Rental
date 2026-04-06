import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Shield, Clock, MapPin, Star, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSearch from "@/components/HeroSearch";
import BikeCard from "@/components/BikeCard";
import { bikesApi, type Bike } from "@/lib/api";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  const [featuredBikes, setFeaturedBikes] = useState<Bike[]>([]);

  useEffect(() => {
    bikesApi
      .getAvailable(new Date().toISOString(), "DAY")
      .then((data) => setFeaturedBikes(data.bikes.slice(0, 4)))
      .catch(() => setFeaturedBikes([]));
  }, []);

  const howItWorks = [
    { step: "01", title: "Choose Your Ride", desc: "Browse our premium fleet and pick the perfect bike for your journey.", icon: "🏍️" },
    { step: "02", title: "Select Duration", desc: "Pick 8-hours, daily, weekly, or monthly. Flexible plans for everyone.", icon: "📅" },
    { step: "03", title: "Verify & Pay", desc: "Quick OTP verification and secure payment. No hidden charges.", icon: "✅" },
    { step: "04", title: "Ride Away", desc: "Pick up from your nearest hub or get doorstep delivery in Ranchi.", icon: "🚀" },
  ];

  const stats = [
    { value: "2,500+", label: "Happy Riders" },
    { value: "150+", label: "Bikes Available" },
    { value: "5", label: "Hubs in Ranchi" },
    { value: "4.8★", label: "Average Rating" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Ranchi roads" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
        </div>

        <div className="relative container mx-auto px-4 pt-24 pb-12">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6 fade-in-up">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-xs font-medium text-foreground">Now serving Ranchi • 5 Hubs</span>
            </div>
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-black mb-4 fade-in-up fade-in-up-delay-1">
              Own the Road,{" "}
              <span className="gradient-text">Rent the Road</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8 fade-in-up fade-in-up-delay-2">
              Premium bike rentals in Ranchi. 8-hours, daily, weekly, or monthly — ride the city your way with Snap Rides.
            </p>
          </div>

          <div className="max-w-4xl mx-auto fade-in-up fade-in-up-delay-3">
            <HeroSearch />
          </div>

          <div className="max-w-3xl mx-auto mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 fade-in-up fade-in-up-delay-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-heading text-2xl md:text-3xl font-bold text-primary">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Bikes */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-sm text-primary font-semibold mb-1">OUR FLEET</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold">Featured Bikes</h2>
            </div>
            <Link to="/bikes" className="hidden md:flex items-center gap-1 text-sm text-primary hover:underline font-medium">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {featuredBikes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredBikes.map((bike) => (
                <BikeCard key={bike.id} bike={bike} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-sm text-muted-foreground">Loading fleet...</p>
            </div>
          )}

          <div className="mt-8 text-center md:hidden">
            <Link to="/bikes" className="btn-outline text-sm">View All Bikes</Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-sm text-primary font-semibold mb-1">SIMPLE PROCESS</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold">How It Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {howItWorks.map((item, idx) => (
              <div key={idx} className="card-glass text-center relative">
                <div className="text-4xl mb-4">{item.icon}</div>
                <p className="text-xs text-primary font-bold mb-2">STEP {item.step}</p>
                <h3 className="font-heading text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
                {idx < 3 && (
                  <ArrowRight className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 text-primary/30 w-6 h-6 z-10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Snap Rides */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-sm text-primary font-semibold mb-1">WHY US</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold">Why Choose Snap Rides?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "Fully Insured Rides", desc: "Every bike comes with comprehensive insurance. Ride worry-free across Ranchi." },
              { icon: Clock, title: "Flexible Rentals", desc: "8-hours, daily, weekly, or monthly — pick a plan that fits your schedule." },
              { icon: MapPin, title: "Multiple Hubs", desc: "5 convenient pickup locations across Ranchi. Doorstep delivery also available." },
              { icon: Star, title: "Well-Maintained Fleet", desc: "Regular servicing and safety checks. Every bike is cleaned and inspected before handover." },
              { icon: Shield, title: "24/7 Support", desc: "Roadside assistance and customer support around the clock. We've got your back." },
              { icon: Clock, title: "No Hidden Charges", desc: "Transparent pricing with all costs upfront. What you see is what you pay." },
            ].map((item, idx) => (
              <div key={idx} className="card-glass flex gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "var(--gradient-primary)" }}>
                  <item.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Ready to Ride?</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Join thousands of happy riders in Ranchi. Book your bike in under 2 minutes.
          </p>
          <Link to="/bikes" className="btn-primary text-base inline-flex items-center gap-2">
            Browse Bikes <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;

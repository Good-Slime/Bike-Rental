import { useState, useEffect, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSearch from "@/components/HeroSearch";
import BikeCard from "@/components/BikeCard";
import { bikesApi, type Bike, type DurationType } from "@/lib/api";
import { useBooking } from "@/context/BookingContext";

const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under ₹500/day", min: 0, max: 500 },
  { label: "₹500 - ₹1000", min: 500, max: 1000 },
  { label: "₹1000+", min: 1000, max: Infinity },
];

const BrowseBikes = () => {
  const { booking } = useBooking();
  const [bikes, setBikes] = useState<Bike[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  // Fetch bikes from API whenever booking dates/duration change
  useEffect(() => {
    const fetchBikes = async () => {
      setLoading(true);
      setError("");
      try {
        // Build startTime from booking context or default to now
        let startTime: string;
        if (booking.startDate && booking.startTime) {
          startTime = new Date(`${booking.startDate}T${booking.startTime}:00`).toISOString();
        } else {
          startTime = new Date().toISOString();
        }

        const durationType: DurationType = booking.durationType || "DAY";
        const data = await bikesApi.getAvailable(startTime, durationType);
        setBikes(data.bikes);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to load bikes";
        setError(msg);
        setBikes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBikes();
  }, [booking.startDate, booking.startTime, booking.durationType]);

  const filteredBikes = useMemo(() => {
    return bikes.filter((bike) => {
      const matchesSearch =
        bike.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bike.model.toLowerCase().includes(searchQuery.toLowerCase());
      const range = priceRanges[selectedPrice];
      const matchesPrice = bike.priceDay >= range.min && bike.priceDay < range.max;
      return matchesSearch && matchesPrice;
    });
  }, [bikes, searchQuery, selectedPrice]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-8 bg-secondary">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-3xl md:text-4xl font-bold mb-6">Browse Bikes</h1>
          <HeroSearch />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              className="input-dark !pl-10 text-sm"
              placeholder="Search bikes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary text-sm font-medium text-foreground"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>

          <div className={`${showFilters ? "flex" : "hidden"} md:flex flex-wrap items-center gap-2`}>
            <select
              className="input-dark text-xs !py-2 !w-auto"
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(Number(e.target.value))}
            >
              {priceRanges.map((r, i) => (
                <option key={i} value={i}>{r.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="text-center py-20">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">Loading bikes...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 card-glass">
            <p className="text-lg font-heading font-bold mb-2 text-destructive">Error</p>
            <p className="text-sm text-muted-foreground mb-4">{error}</p>
            <button onClick={() => window.location.reload()} className="btn-primary text-sm">
              Retry
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-6">{filteredBikes.length} bikes found</p>
            {filteredBikes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredBikes.map((bike) => (
                  <BikeCard key={bike.id} bike={bike} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 card-glass">
                <p className="text-lg font-heading font-bold mb-2">No bikes found</p>
                <p className="text-sm text-muted-foreground mb-4">Try adjusting your filters or dates</p>
                <button
                  onClick={() => { setSearchQuery(""); setSelectedPrice(0); }}
                  className="btn-primary text-sm"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default BrowseBikes;

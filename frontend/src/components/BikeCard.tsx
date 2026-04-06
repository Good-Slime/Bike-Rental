import { Link } from "react-router-dom";
import { Gauge, IndianRupee } from "lucide-react";
import type { Bike } from "@/lib/api";

import bikeSport from "@/assets/bike-sport.jpg";
import bikeCruiser from "@/assets/bike-cruiser.jpg";
import bikeScooter from "@/assets/bike-scooter.jpg";
import bikeAdventure from "@/assets/bike-adventure.jpg";
import bikeStandard from "@/assets/bike-standard.jpg";

// Fallback image based on model description
function getImage(bike: Bike): string {
  if (bike.imageUrl) return bike.imageUrl;
  const m = bike.model.toLowerCase();
  if (m.includes("scooter")) return bikeScooter;
  if (m.includes("cruiser")) return bikeCruiser;
  if (m.includes("adventure")) return bikeAdventure;
  if (m.includes("sport")) return bikeSport;
  return bikeStandard;
}

function getCategory(bike: Bike): string {
  const m = bike.model.toLowerCase();
  if (m.includes("scooter")) return "Scooter";
  if (m.includes("cruiser")) return "Cruiser";
  if (m.includes("adventure")) return "Adventure";
  if (m.includes("sport")) return "Sport";
  return "Standard";
}

const BikeCard = ({ bike }: { bike: Bike }) => {
  const isAvailable = bike.status === "AVAILABLE";

  return (
    <div className="card-glass overflow-hidden group">
      <div className="relative h-48 overflow-hidden rounded-lg mb-4">
        <img
          src={getImage(bike)}
          alt={bike.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          width={800}
          height={600}
        />
        {!isAvailable && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
            <span className="text-sm font-semibold text-destructive">
              {bike.status === "REPAIR" ? "Under Repair" : "Currently Unavailable"}
            </span>
          </div>
        )}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-xs font-semibold bg-primary text-primary-foreground">
          {getCategory(bike)}
        </div>
      </div>

      <h3 className="font-heading text-lg font-bold text-foreground mb-1">{bike.name}</h3>
      <p className="text-xs text-muted-foreground mb-3">{bike.model} • {bike.registrationNumber}</p>

      <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <IndianRupee className="w-3.5 h-3.5" />
          ₹{bike.price8hrs}/8hrs
        </span>
        <span className="flex items-center gap-1">
          <Gauge className="w-3.5 h-3.5" />
          ₹{bike.priceDay}/day
        </span>
      </div>

      <div className="flex items-end justify-between mt-auto pt-3 border-t border-border">
        <div>
          <p className="text-xs text-muted-foreground">Starting at</p>
          <p className="text-xl font-heading font-bold text-primary">₹{bike.price8hrs}<span className="text-xs text-muted-foreground font-normal">/8hrs</span></p>
        </div>
        {isAvailable ? (
          <Link to={`/checkout/${bike.id}`} className="btn-primary text-xs !px-4 !py-2">
            Book Now
          </Link>
        ) : (
          <span className="px-4 py-2 rounded-lg text-xs font-medium bg-muted text-muted-foreground">
            {bike.status === "REPAIR" ? "In Repair" : "Unavailable"}
          </span>
        )}
      </div>
    </div>
  );
};

export default BikeCard;

import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, X } from "lucide-react";
import { cancerCenters, CancerCenter } from "@/data/centers";
import malawiMap from "@/assets/malawi-map.png";

// Map lat/lng to percentage positions on the map image
// Malawi bounds approximately: lat -9.4 to -17.1, lng 32.6 to 35.8
// Adjusted bounds to match the uploaded colored district map image
// The map image has gray padding around it, so we tighten the bounds
const mapBounds = {
  latMin: -17.2,
  latMax: -9.3,
  lngMin: 32.4,
  lngMax: 36.2,
};

const toMapPos = (lat: number, lng: number) => ({
  top: `${((lat - mapBounds.latMax) / (mapBounds.latMin - mapBounds.latMax)) * 100}%`,
  left: `${((lng - mapBounds.lngMin) / (mapBounds.lngMax - mapBounds.lngMin)) * 100}%`,
});

// Deduplicate centers at same approximate location
const uniqueLocations = cancerCenters.reduce<{ pos: { top: string; left: string }; centers: CancerCenter[] }[]>((acc, center) => {
  const pos = toMapPos(center.lat, center.lng);
  const existing = acc.find(g => g.pos.top === pos.top && g.pos.left === pos.left);
  if (existing) {
    existing.centers.push(center);
  } else {
    acc.push({ pos, centers: [center] });
  }
  return acc;
}, []);

const MalawiMap = () => {
  const [selected, setSelected] = useState<CancerCenter[] | null>(null);

  return (
    <div className="relative mx-auto h-full w-full max-w-[400px]">
      <img src={malawiMap} alt="Map of Malawi" className="h-full w-full object-contain" />
      
      {/* Dots */}
      {uniqueLocations.map((loc, i) => (
        <button
          key={i}
          onClick={() => setSelected(loc.centers)}
          className="absolute z-10 group"
          style={{ top: loc.pos.top, left: loc.pos.left, transform: "translate(-50%, -50%)" }}
          title={loc.centers.map(c => c.name).join(", ")}
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-destructive shadow-lg ring-2 ring-background transition-transform group-hover:scale-150">
            <span className="h-1.5 w-1.5 rounded-full bg-background" />
          </span>
          <span className="absolute -top-1 -left-1 h-6 w-6 animate-ping rounded-full bg-destructive/30" />
        </button>
      ))}

      {/* Popup */}
      {selected && (
        <div className="absolute left-1/2 top-1/2 z-30 w-64 -translate-x-1/2 -translate-y-1/2 rounded-lg border bg-card p-4 shadow-xl">
          <button onClick={() => setSelected(null)} className="absolute right-2 top-2 text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
          <h4 className="mb-2 font-display text-sm font-bold text-foreground">
            {selected.length === 1 ? selected[0].district : `${selected[0].district} District`}
          </h4>
          <div className="max-h-48 space-y-2 overflow-y-auto">
            {selected.map(c => (
              <div key={c.id} className="rounded border bg-muted/50 p-2">
                <p className="text-xs font-semibold text-foreground">{c.name}</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">{c.services.slice(0, 3).join(" · ")}</p>
                <Link to="/centers" className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-primary hover:underline">
                  <MapPin className="h-3 w-3" /> View Details
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MalawiMap;

import { Phone, MapPin, Clock, ExternalLink, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { CancerCenter } from "@/data/centers";

interface CenterCardProps {
  center: CancerCenter;
}

const CenterCard = ({ center }: CenterCardProps) => (
  <div className="group rounded-lg border bg-card p-5 shadow-card transition-all hover:shadow-card-hover glow-hover">
    <div className="mb-3 flex items-start justify-between gap-2">
      <div>
        <h3 className="font-display text-base font-bold leading-snug">{center.name}</h3>
        <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          {center.district}, {center.region} Region
        </p>
      </div>
    </div>

    <div className="mb-3 flex flex-wrap gap-1.5">
      {center.services.map((s) => (
        <Badge key={s} variant="secondary" className="bg-accent text-accent-foreground text-xs">
          {s}
        </Badge>
      ))}
    </div>

    <p className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground">
      <Clock className="h-3 w-3" /> {center.hours}
    </p>

    <div className="flex flex-wrap gap-2">
      <a href={`tel:${center.phone.replace(/\s/g, "")}`} className="flex-1">
        <Button size="sm" className="w-full gap-1.5 bg-hero-gradient text-primary-foreground">
          <Phone className="h-3.5 w-3.5" /> Call Now
        </Button>
      </a>
      <a href={center.mapUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
        <Button size="sm" variant="outline" className="w-full gap-1.5">
          <Navigation className="h-3.5 w-3.5" /> Directions
        </Button>
      </a>
      {center.website && (
        <a href={center.website} target="_blank" rel="noopener noreferrer">
          <Button size="sm" variant="ghost" className="gap-1">
            <ExternalLink className="h-3.5 w-3.5" />
          </Button>
        </a>
      )}
    </div>
  </div>
);

export default CenterCard;

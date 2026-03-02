import { Phone, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

const EmergencyBanner = () => (
  <div className="bg-emergency/5 border border-emergency/20 rounded-lg p-4">
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emergency">
        <AlertTriangle className="h-4 w-4 text-emergency-foreground" />
      </div>
      <div className="flex-1">
        <h3 className="font-display text-sm font-bold text-emergency">Need Urgent Help?</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          If you need immediate cancer care assistance, call one of these emergency lines now.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href="tel:+2651755555">
            <Button size="sm" variant="destructive" className="gap-1.5">
              <Phone className="h-3.5 w-3.5" /> National Cancer Centre
            </Button>
          </a>
          <a href="tel:+2651874333">
            <Button size="sm" variant="outline" className="gap-1.5 border-emergency/30 text-emergency hover:bg-emergency/10">
              <Phone className="h-3.5 w-3.5" /> Queen Elizabeth Hospital
            </Button>
          </a>
        </div>
      </div>
    </div>
  </div>
);

export default EmergencyBanner;

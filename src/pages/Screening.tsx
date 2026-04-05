import { useState } from "react";
import { Search, MapPin, Phone, Mail, Clock, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cancerCenters, CancerCenter } from "@/data/centers";
import CenterCard from "@/components/CenterCard";

const ScreeningPage = () => {
  const [search, setSearch] = useState("");

  // Filter centers that offer screening services
  const screeningCenters = cancerCenters.filter(center => 
    center.services.includes("Screening")
  );

  const filteredCenters = search.trim()
    ? screeningCenters.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.district.toLowerCase().includes(search.toLowerCase()) ||
          c.region.toLowerCase().includes(search.toLowerCase())
      )
    : screeningCenters;

  return (
    <div className="container py-8">
      {/* Hero */}
      <div className="mb-10 text-center">
        <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
          Cancer Screening Services
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          Find hospitals and health centers offering cancer screening services across Malawi. Early detection saves lives.
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by hospital name, district, or region..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-12 pl-10 text-sm shadow-md border-border bg-card"
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6 text-center">
        <p className="text-sm text-muted-foreground">
          Found {filteredCenters.length} screening centers
        </p>
      </div>

      {/* Centers Grid */}
      {filteredCenters.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCenters.map((center) => (
            <CenterCard key={center.id} center={center} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border bg-muted/50 p-8 text-center">
          <p className="text-muted-foreground">No screening centers found for "{search}". Try a different search term.</p>
        </div>
      )}

      {/* Screening Information */}
      <div className="mt-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 p-8">
        <h2 className="font-display text-2xl font-bold text-foreground mb-4">
          About Cancer Screening
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-semibold text-lg mb-2">Why Screening Matters</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Detects cancer early when treatment is most effective</li>
              <li>• Reduces treatment costs and improves survival rates</li>
              <li>• Identifies pre-cancerous conditions before they develop</li>
              <li>• Provides peace of mind through regular health monitoring</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Common Screening Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Cervical Cancer Screening (VIA, Pap smear)</li>
              <li>• Breast Cancer Screening (Clinical exam, mammography)</li>
              <li>• Prostate Cancer Screening (PSA testing)</li>
              <li>• Visual inspection for oral cancers</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScreeningPage;

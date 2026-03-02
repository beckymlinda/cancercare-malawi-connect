import { useState, useMemo } from "react";
import { MapPin } from "lucide-react";
import { cancerCenters } from "@/data/centers";
import CenterCard from "@/components/CenterCard";
import SearchFilters from "@/components/SearchFilters";
import EmergencyBanner from "@/components/EmergencyBanner";

const CentersPage = () => {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("all");
  const [service, setService] = useState("all");

  const filtered = useMemo(() => {
    return cancerCenters.filter((c) => {
      const matchesQuery =
        !query.trim() ||
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.district.toLowerCase().includes(query.toLowerCase()) ||
        c.address.toLowerCase().includes(query.toLowerCase());
      const matchesRegion = region === "all" || c.region === region;
      const matchesService = service === "all" || c.services.includes(service);
      return matchesQuery && matchesRegion && matchesService;
    });
  }, [query, region, service]);

  return (
    <div className="container py-8">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 font-display text-2xl font-bold sm:text-3xl">
          <MapPin className="h-6 w-6 text-primary" />
          Cancer Centers Directory
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Find cancer screening and treatment facilities across Malawi
        </p>
      </div>

      <div className="mb-6">
        <SearchFilters
          query={query}
          onQueryChange={setQuery}
          region={region}
          onRegionChange={setRegion}
          service={service}
          onServiceChange={setService}
        />
      </div>

      <p className="mb-4 text-sm text-muted-foreground">
        {filtered.length} center{filtered.length !== 1 ? "s" : ""} found
      </p>

      {filtered.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CenterCard key={c.id} center={c} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border bg-muted/50 p-10 text-center">
          <MapPin className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
          <p className="font-medium">No centers match your search</p>
          <p className="mt-1 text-sm text-muted-foreground">Try adjusting your filters</p>
        </div>
      )}

      <div className="mt-8">
        <EmergencyBanner />
      </div>
    </div>
  );
};

export default CentersPage;

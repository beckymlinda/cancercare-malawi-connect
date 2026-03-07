import { useState, useMemo } from "react";
import { MapPin } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { cancerCenters } from "@/data/centers";
import CenterCard from "@/components/CenterCard";
import SearchFilters from "@/components/SearchFilters";
import EmergencyBanner from "@/components/EmergencyBanner";
import centerHospital from "@/assets/center-hospital.jpg";

const CentersPage = () => {
  const [searchParams] = useSearchParams();
  const typeFilter = searchParams.get("type");
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("all");
  const [service, setService] = useState(typeFilter === "psychosocial" ? "Psychosocial Support" : "all");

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
      <div className="relative mb-8 overflow-hidden rounded-xl">
        <img src={centerHospital} alt="Cancer treatment facility in Malawi" className="h-48 w-full object-cover sm:h-64" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6">
          <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-white sm:text-3xl">
            <MapPin className="h-6 w-6" />
            Cancer Services Directory
          </h1>
          <p className="mt-1 text-sm text-white/80">
            {typeFilter === "psychosocial"
              ? "Psychosocial support & mental health services across Malawi"
              : "Find cancer screening and treatment facilities across Malawi"}
          </p>
        </div>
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
        {filtered.length} institution{filtered.length !== 1 ? "s" : ""} found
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
          <p className="font-medium">No institutions match your search</p>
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

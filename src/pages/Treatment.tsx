import { useState } from "react";
import { Search, MapPin, Phone, Mail, Clock, Filter, Syringe, Radio, Stethoscope, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cancerCenters, CancerCenter } from "@/data/centers";
import CenterCard from "@/components/CenterCard";

const treatmentServices = ["Chemotherapy", "Radiotherapy", "Surgery", "Palliative Care"];

const TreatmentPage = () => {
  const [search, setSearch] = useState("");
  const [selectedService, setSelectedService] = useState("All");

  // Filter centers that offer treatment services
  const treatmentCenters = cancerCenters.filter(center => 
    center.services.some(service => treatmentServices.includes(service))
  );

  const filteredCenters = treatmentCenters.filter(center => {
    const matchesSearch = search.trim()
      ? center.name.toLowerCase().includes(search.toLowerCase()) ||
        center.district.toLowerCase().includes(search.toLowerCase()) ||
        center.region.toLowerCase().includes(search.toLowerCase())
      : true;

    const matchesService = selectedService === "All" || 
      center.services.includes(selectedService);

    return matchesSearch && matchesService;
  });

  const getServiceIcon = (service: string) => {
    switch (service) {
      case "Chemotherapy": return Syringe;
      case "Radiotherapy": return Radio;
      case "Surgery": return Stethoscope;
      case "Palliative Care": return Heart;
      default: return Syringe;
    }
  };

  return (
    <div className="container py-8">
      {/* Hero */}
      <div className="mb-10 text-center">
        <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
          Cancer Treatment Services
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
          Find hospitals and specialized centers offering comprehensive cancer treatment services across Malawi.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8">
        <div className="mb-6">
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

        {/* Service Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          {["All", ...treatmentServices].map((service) => {
            const Icon = getServiceIcon(service);
            return (
              <Button
                key={service}
                variant={selectedService === service ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedService(service)}
                className="gap-2 rounded-full"
              >
                <Icon className="h-3 w-3" />
                {service}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6 text-center">
        <p className="text-sm text-muted-foreground">
          Found {filteredCenters.length} treatment centers
          {selectedService !== "All" && ` offering ${selectedService}`}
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
          <p className="text-muted-foreground">
            No treatment centers found for "{search}" offering {selectedService}. 
            Try different search criteria or service type.
          </p>
        </div>
      )}

      {/* Treatment Information */}
      <div className="mt-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 p-8">
        <h2 className="font-display text-2xl font-bold text-foreground mb-4">
          Cancer Treatment Services in Malawi
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Syringe className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">Chemotherapy</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Systemic drug therapy to destroy cancer cells throughout the body.
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Radio className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">Radiotherapy</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              High-energy radiation to target and destroy cancer cells.
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Stethoscope className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">Surgery</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Surgical removal of tumors and affected tissues.
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Heart className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">Palliative Care</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Symptom management and quality of life support for patients.
            </p>
          </div>
        </div>
      </div>

      {/* Important Information */}
      <div className="mt-8 rounded-lg border-l-4 border-accent bg-accent/5 p-4">
        <h3 className="font-semibold text-accent-foreground mb-2">Important Information</h3>
        <ul className="space-y-1 text-sm text-muted-foreground">
          <li>• Always confirm treatment availability and appointment requirements before visiting</li>
          <li>• Some services may require referral from a healthcare provider</li>
          <li>• Treatment costs and insurance coverage vary by facility</li>
          <li>• Emergency services are available at major hospitals</li>
        </ul>
      </div>
    </div>
  );
};

export default TreatmentPage;

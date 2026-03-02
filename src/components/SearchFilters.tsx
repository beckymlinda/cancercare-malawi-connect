import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { regions, serviceTypes } from "@/data/centers";

interface SearchFiltersProps {
  query: string;
  onQueryChange: (q: string) => void;
  region: string;
  onRegionChange: (r: string) => void;
  service: string;
  onServiceChange: (s: string) => void;
}

const SearchFilters = ({ query, onQueryChange, region, onRegionChange, service, onServiceChange }: SearchFiltersProps) => (
  <div className="flex flex-col gap-3 sm:flex-row">
    <div className="relative flex-1">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        placeholder="Search centers, districts..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        className="pl-9"
      />
    </div>
    <Select value={region} onValueChange={onRegionChange}>
      <SelectTrigger className="w-full sm:w-40">
        <SelectValue placeholder="All Regions" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Regions</SelectItem>
        {regions.map((r) => (
          <SelectItem key={r} value={r}>{r}</SelectItem>
        ))}
      </SelectContent>
    </Select>
    <Select value={service} onValueChange={onServiceChange}>
      <SelectTrigger className="w-full sm:w-44">
        <SelectValue placeholder="All Services" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Services</SelectItem>
        {serviceTypes.map((s) => (
          <SelectItem key={s} value={s}>{s}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

export default SearchFilters;

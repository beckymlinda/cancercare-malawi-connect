import { useState } from "react";
import { Search, CheckCircle, XCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cancerCenters } from "@/data/centers";

const FacilityManager = () => {
  const [search, setSearch] = useState("");
  const [verified, setVerified] = useState<Record<string, boolean>>(
    Object.fromEntries(cancerCenters.map((c) => [c.id, c.services.length >= 4]))
  );

  const filtered = cancerCenters.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.district.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Facility Manager</h1>
        <Button className="bg-hero-gradient text-primary-foreground">+ Add Facility</Button>
      </div>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search facilities..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>
      <Card className="shadow-card overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>District</TableHead>
                <TableHead>Services</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Verified</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell>{c.region}</TableCell>
                  <TableCell>{c.district}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {c.services.slice(0, 3).map((s) => (
                        <Badge key={s} variant="outline" className="text-[10px]">{s}</Badge>
                      ))}
                      {c.services.length > 3 && <Badge variant="outline" className="text-[10px]">+{c.services.length - 3}</Badge>}
                    </div>
                  </TableCell>
                  <TableCell className="text-xs">{c.phone}</TableCell>
                  <TableCell>
                    {verified[c.id] ? (
                      <CheckCircle className="h-4 w-4 text-success" />
                    ) : (
                      <XCircle className="h-4 w-4 text-muted-foreground" />
                    )}
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="ghost" className="text-xs">Edit</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default FacilityManager;

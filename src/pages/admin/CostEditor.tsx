import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { mockCostItems } from "@/data/mockAdminData";

const CostEditor = () => (
  <div className="space-y-6">
    <h1 className="font-display text-2xl font-bold">Cost Transparency Editor</h1>
    <Card className="shadow-card overflow-hidden">
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Test / Procedure</TableHead>
              <TableHead>Estimated Cost (MWK)</TableHead>
              <TableHead>Transport Range (MWK)</TableHead>
              <TableHead>Facility Level</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockCostItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.testName}</TableCell>
                <TableCell>{item.estimatedCostMwk}</TableCell>
                <TableCell>{item.transportRange}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{item.facility}</TableCell>
                <TableCell><Button size="sm" variant="ghost" className="text-xs">Edit</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </div>
);

export default CostEditor;

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { mockHSAReferrals } from "@/data/mockAdminData";

const HSATracking = () => (
  <div className="space-y-6">
    <h1 className="font-display text-2xl font-bold">HSA Referral Tracking</h1>
    <Card className="shadow-card overflow-hidden">
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>HSA Name</TableHead>
              <TableHead>District</TableHead>
              <TableHead>Total Referred</TableHead>
              <TableHead>Active</TableHead>
              <TableHead>Completed</TableHead>
              <TableHead>Lost to Follow-up</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockHSAReferrals.map((h) => (
              <TableRow key={h.hsaName}>
                <TableCell className="font-medium">{h.hsaName}</TableCell>
                <TableCell>{h.district}</TableCell>
                <TableCell className="font-bold">{h.totalReferred}</TableCell>
                <TableCell><Badge variant="secondary">{h.activeReferrals}</Badge></TableCell>
                <TableCell><Badge>{h.completedReferrals}</Badge></TableCell>
                <TableCell>
                  {h.lostToFollowUp > 0 ? (
                    <Badge variant="destructive">{h.lostToFollowUp}</Badge>
                  ) : (
                    <span className="text-muted-foreground">0</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </div>
);

export default HSATracking;

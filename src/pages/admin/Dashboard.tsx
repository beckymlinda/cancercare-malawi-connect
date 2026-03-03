import { Users, Activity, CheckCircle, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockPatients, mockHSAReferrals } from "@/data/mockAdminData";
import { cancerCenters } from "@/data/centers";

const metrics = [
  { label: "Total Patients", value: mockPatients.length.toString(), icon: Users, color: "text-primary" },
  { label: "Active Referrals", value: mockPatients.filter(p => p.referralStatus === "active").length.toString(), icon: Activity, color: "text-warning" },
  { label: "Completed", value: mockPatients.filter(p => p.referralStatus === "completed").length.toString(), icon: CheckCircle, color: "text-success" },
  { label: "Facilities", value: cancerCenters.length.toString(), icon: Building2, color: "text-secondary" },
];

const topFacilities = cancerCenters
  .filter(c => c.services.length >= 4)
  .slice(0, 5);

const Dashboard = () => (
  <div className="space-y-6">
    <h1 className="font-display text-2xl font-bold">Dashboard Overview</h1>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((m) => (
        <Card key={m.label} className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{m.label}</CardTitle>
            <m.icon className={`h-5 w-5 ${m.color}`} />
          </CardHeader>
          <CardContent>
            <div className="font-display text-3xl font-bold">{m.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>

    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="shadow-card">
        <CardHeader><CardTitle className="text-lg">Most Accessed Facilities</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {topFacilities.map((f) => (
              <div key={f.id} className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="font-medium text-sm">{f.name}</p>
                  <p className="text-xs text-muted-foreground">{f.district}, {f.region}</p>
                </div>
                <span className="text-xs font-medium text-primary">{f.services.length} services</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader><CardTitle className="text-lg">Recent Referrals</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockPatients.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="font-medium text-sm">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.cancerType} · {p.district}</p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  p.referralStatus === "active" ? "bg-warning/20 text-warning" :
                  p.referralStatus === "completed" ? "bg-success/20 text-success" :
                  "bg-destructive/20 text-destructive"
                }`}>{p.referralStatus}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
);

export default Dashboard;

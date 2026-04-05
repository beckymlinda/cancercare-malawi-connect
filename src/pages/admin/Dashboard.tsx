import { useState } from "react";
import { Users, Activity, CheckCircle, Building2, LogOut, DollarSign, Search, Calculator, TrendingUp, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockPatients, mockHSAReferrals } from "@/data/mockAdminData";
import { cancerCenters } from "@/data/centers";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

// Sample cost data for services at different hospitals
const serviceCosts = {
  "Screening": {
    "Malawi National Cancer Centre": 5000,
    "Kamuzu Central Hospital": 3000,
    "International Blantyre Cancer Centre": 8000,
    "Queen Elizabeth Central Hospital": 4000,
    "Mzuzu Central Hospital": 3500
  },
  "Chemotherapy": {
    "Malawi National Cancer Centre": 50000,
    "International Blantyre Cancer Centre": 75000,
    "Kamuzu Central Hospital": 45000,
    "Queen Elizabeth Central Hospital": 40000,
    "Mzuzu Central Hospital": 42000
  },
  "Radiotherapy": {
    "Malawi National Cancer Centre": 80000,
    "International Blantyre Cancer Centre": 120000,
    "Queen Elizabeth Central Hospital": 70000
  },
  "Surgery": {
    "Malawi National Cancer Centre": 150000,
    "International Blantyre Cancer Centre": 200000,
    "Kamuzu Central Hospital": 120000,
    "Queen Elizabeth Central Hospital": 100000,
    "Mzuzu Central Hospital": 110000
  },
  "Biopsy": {
    "Malawi National Cancer Centre": 15000,
    "International Blantyre Cancer Centre": 25000,
    "Kamuzu Central Hospital": 12000,
    "Queen Elizabeth Central Hospital": 10000,
    "Mzuzu Central Hospital": 11000
  }
};

const metrics = [
  { label: "Total Patients", value: mockPatients.length.toString(), icon: Users, color: "text-primary", change: "+12%" },
  { label: "Active Referrals", value: mockPatients.filter(p => p.referralStatus === "active").length.toString(), icon: Activity, color: "text-warning", change: "+8%" },
  { label: "Completed", value: mockPatients.filter(p => p.referralStatus === "completed").length.toString(), icon: CheckCircle, color: "text-success", change: "+15%" },
  { label: "Facilities", value: cancerCenters.length.toString(), icon: Building2, color: "text-secondary", change: "0%" },
];

const topFacilities = cancerCenters
  .filter(c => c.services.length >= 4)
  .slice(0, 5);

const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedService, setSelectedService] = useState("");
  const [selectedHospital, setSelectedHospital] = useState("");
  const [estimatedCost, setEstimatedCost] = useState<number | null>(null);

  const handleLogout = () => {
    logout();
    navigate("/admin-login");
    toast({ title: "Logged out", description: "You have been successfully logged out" });
  };

  const calculateCost = () => {
    if (selectedService && selectedHospital && serviceCosts[selectedService as keyof typeof serviceCosts]) {
      const cost = serviceCosts[selectedService as keyof typeof serviceCosts][selectedHospital];
      setEstimatedCost(cost);
    } else {
      setEstimatedCost(null);
    }
  };

  const hospitals = Object.keys(serviceCosts.Screening || {});

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg">Admin Panel</h2>
            <p className="text-xs text-muted-foreground">MuniWaCancer</p>
          </div>
        </div>

        <nav className="space-y-2">
          <Button variant="ghost" className="w-full justify-start gap-2 bg-primary text-primary-foreground">
            <TrendingUp className="h-4 w-4" />
            Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Building2 className="h-4 w-4" />
            Facilities
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <DollarSign className="h-4 w-4" />
            Cost Editor
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Calculator className="h-4 w-4" />
            Analytics
          </Button>
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <Button 
            onClick={handleLogout}
            variant="outline" 
            className="w-full gap-2 border-red-200 text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-3xl font-bold text-gray-900">Dashboard Overview</h1>
              <p className="text-gray-600 mt-1">Monitor your cancer care platform performance</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="h-4 w-4" />
              Malawi National Dashboard
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {metrics.map((m) => (
              <Card key={m.label} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">{m.label}</CardTitle>
                  <m.icon className={`h-5 w-5 ${m.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="font-display text-3xl font-bold text-gray-900">{m.value}</div>
                  <div className="flex items-center gap-1 mt-2">
                    <span className={`text-xs font-medium ${
                      m.change.startsWith('+') ? 'text-green-600' : 'text-gray-500'
                    }`}>{m.change}</span>
                    <span className="text-xs text-gray-500">vs last month</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Cost Estimator */}
            <Card className="shadow-lg border-0 lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Calculator className="h-5 w-5 text-primary" />
                  Service Cost Estimator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Select Service</label>
                  <Select value={selectedService} onValueChange={setSelectedService}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a service..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Screening">Cancer Screening</SelectItem>
                      <SelectItem value="Chemotherapy">Chemotherapy</SelectItem>
                      <SelectItem value="Radiotherapy">Radiotherapy</SelectItem>
                      <SelectItem value="Surgery">Surgery</SelectItem>
                      <SelectItem value="Biopsy">Biopsy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Select Hospital</label>
                  <Select value={selectedHospital} onValueChange={setSelectedHospital}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a hospital..." />
                    </SelectTrigger>
                    <SelectContent>
                      {hospitals.map((hospital) => (
                        <SelectItem key={hospital} value={hospital}>{hospital}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={calculateCost} className="w-full gap-2" disabled={!selectedService || !selectedHospital}>
                  <DollarSign className="h-4 w-4" />
                  Calculate Cost
                </Button>

                {estimatedCost !== null && (
                  <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <div className="text-sm text-gray-600">Estimated Cost</div>
                    <div className="text-2xl font-bold text-primary">MK {estimatedCost.toLocaleString()}</div>
                    <div className="text-xs text-gray-500 mt-1">*Approximate cost, may vary</div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Most Accessed Facilities */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Building2 className="h-5 w-5 text-primary" />
                  Most Accessed Facilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topFacilities.map((f) => (
                    <div key={f.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors">
                      <div>
                        <p className="font-medium text-sm text-gray-900">{f.name}</p>
                        <p className="text-xs text-gray-600">{f.district}, {f.region}</p>
                      </div>
                      <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                        {f.services.length} services
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Referrals */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Activity className="h-5 w-5 text-primary" />
                  Recent Referrals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockPatients.slice(0, 5).map((p) => (
                    <div key={p.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors">
                      <div>
                        <p className="font-medium text-sm text-gray-900">{p.name}</p>
                        <p className="text-xs text-gray-600">{p.cancerType} · {p.district}</p>
                      </div>
                      <span className={`rounded-full px-2 py-1 text-xs font-medium ${
                        p.referralStatus === "active" ? "bg-yellow-100 text-yellow-800" :
                        p.referralStatus === "completed" ? "bg-green-100 text-green-800" :
                        "bg-red-100 text-red-800"
                      }`}>{p.referralStatus}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

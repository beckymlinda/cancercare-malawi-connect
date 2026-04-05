import { useState } from "react";
import { Heart, MapPin, Phone, MessageCircle, Calendar, Building2, ArrowRight, CheckCircle2, Circle, Clock, DollarSign, BookOpen, ShieldCheck, BellRing, User, Activity, FileText, HelpCircle, Home, LogOut, Calculator, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const referralSteps = [
  { label: "Referred by HSA Chimwemwe", done: true },
  { label: "Received at Kamuzu Central Hospital", done: true },
  { label: "Appointment scheduled", done: false },
];

// Service cost data for different hospitals
const serviceCosts = {
  "Screening": {
    "Malawi National Cancer Centre": 5000,
    "Kamuzu Central Hospital": 3000,
    "International Blantyre Cancer Centre": 8000,
    "Queen Elizabeth Central Hospital": 4000,
    "Mzuzu Central Hospital": 3500,
    "Nkhoma Mission Hospital": 2500,
    "Dedza District Hospital": 2000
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

const PatientDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedService, setSelectedService] = useState("");
  const [selectedHospital, setSelectedHospital] = useState("");
  const [estimatedCost, setEstimatedCost] = useState<number | null>(null);

  const handleLogout = () => {
    logout();
    navigate("/login");
    toast({ title: "Logged out", description: "You have been successfully logged out" });
  };

  const calculateCost = () => {
    if (selectedService && selectedHospital && serviceCosts[selectedService as keyof typeof serviceCosts]) {
      const serviceData = serviceCosts[selectedService as keyof typeof serviceCosts];
      const cost = serviceData[selectedHospital];
      setEstimatedCost(cost || null);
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
            <Heart className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg">Patient Portal</h2>
            <p className="text-xs text-muted-foreground">MuniWaCancer</p>
          </div>
        </div>

        <nav className="space-y-2">
          <Button variant="ghost" className="w-full justify-start gap-2 bg-primary text-primary-foreground">
            <Home className="h-4 w-4" />
            Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <FileText className="h-4 w-4" />
            My Records
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Calendar className="h-4 w-4" />
            Appointments
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <MapPin className="h-4 w-4" />
            Find Services
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <BookOpen className="h-4 w-4" />
            Learn Resources
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <HelpCircle className="h-4 w-4" />
            Get Support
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
              <h1 className="font-display text-3xl font-bold text-gray-900">
                Welcome back, {user?.name ?? "Patient"} 👋
              </h1>
              <p className="text-gray-600 mt-1">You are not alone in your cancer journey</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <User className="h-4 w-4" />
              Patient Dashboard
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Next Appointment</CardTitle>
                <Calendar className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="font-display text-xl font-bold text-gray-900">15 March</div>
                <div className="text-xs text-gray-500 mt-1">Kamuzu Central Hospital</div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Referral Status</CardTitle>
                <Activity className="h-5 w-5 text-warning" />
              </CardHeader>
              <CardContent>
                <div className="font-display text-xl font-bold text-gray-900">In Progress</div>
                <div className="text-xs text-green-600 mt-1">66% Complete</div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Treatment Cost</CardTitle>
                <DollarSign className="h-5 w-5 text-success" />
              </CardHeader>
              <CardContent>
                <div className="font-display text-xl font-bold text-gray-900">MWK 7,000</div>
                <div className="text-xs text-gray-500 mt-1">Estimated total</div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Support Status</CardTitle>
                <ShieldCheck className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="font-display text-xl font-bold text-gray-900">Active</div>
                <div className="text-xs text-gray-500 mt-1">Care team available</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Track My Referral */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="h-5 w-5 text-primary" />
                  Track My Referral
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {referralSteps.map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      {step.done ? (
                        <CheckCircle2 className="h-5 w-5 text-success mt-0.5 shrink-0" />
                      ) : (
                        <Circle className="h-5 w-5 text-muted-foreground/40 mt-0.5 shrink-0" />
                      )}
                      <span className={`text-sm ${step.done ? "text-foreground" : "text-muted-foreground"}`}>
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
                <Progress value={66} className="mt-4 h-2" />
                <p className="text-xs text-muted-foreground mt-1">2 of 3 steps complete</p>
              </CardContent>
            </Card>

            {/* Cost Estimator */}
            <Card className="shadow-lg border-0">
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

                {estimatedCost && (
                  <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <div className="text-sm text-gray-600">Estimated Cost</div>
                    <div className="text-2xl font-bold text-primary">MK {estimatedCost.toLocaleString()}</div>
                    <div className="text-xs text-gray-500 mt-1">*Approximate cost, may vary</div>
                  </div>
                )}

                <div className="pt-3 border-t">
                  <p className="text-xs text-gray-600 mb-2">Compare costs across different hospitals to find the best option for your budget.</p>
                  <Link to="/treatment">
                    <Button variant="outline" className="w-full gap-2 text-sm">
                      <MapPin className="h-4 w-4" />
                      View All Treatment Centers
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Activity className="h-5 w-5 text-primary" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to="/screening">
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <MapPin className="h-4 w-4" />
                    Find Screening Centers
                  </Button>
                </Link>
                <Link to="/support">
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <HelpCircle className="h-4 w-4" />
                    Get Support
                  </Button>
                </Link>
                <Link to="/learn">
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <BookOpen className="h-4 w-4" />
                    Learn About Cancer
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Need Help Section */}
          <Card className="shadow-lg border-0 mt-6 border-red-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg text-red-600">
                <Phone className="h-5 w-5" />
                Need Help?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">If you need immediate assistance or have questions about your treatment, don't hesitate to reach out.</p>
              <div className="flex gap-4">
                <a href="tel:+2651755555">
                  <Button variant="destructive" className="gap-2">
                    <Phone className="h-4 w-4" />
                    Call Oncology Unit
                  </Button>
                </a>
                <Button variant="outline" className="gap-2 border-primary text-primary">
                  <MessageCircle className="h-4 w-4" />
                  Chat with Support
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;

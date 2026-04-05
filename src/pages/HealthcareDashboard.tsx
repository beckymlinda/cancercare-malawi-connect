import { useState } from "react";
import { Heart, Stethoscope, Users, FileText, Activity, MapPin, BookOpen, Calendar, Search, Building, TrendingUp, ShieldCheck, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { cancerCenters } from "@/data/centers";

const HealthcareDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/login");
    toast({ title: "Logged out", description: "You have been successfully logged out" });
  };

  // Mock data for healthcare worker metrics
  const metrics = [
    { label: "Patients Referred", value: "47", icon: Users, color: "text-primary", change: "+12%" },
    { label: "Screenings Conducted", value: "124", icon: Activity, color: "text-success", change: "+18%" },
    { label: "Facilities Connected", value: "19", icon: Building, color: "text-warning", change: "+5%" },
    { label: "Educational Resources", value: "28", icon: BookOpen, color: "text-secondary", change: "+8%" },
  ];

  const recentReferrals = [
    { name: "Grace Banda", cancerType: "Cervical Cancer", date: "2026-03-10", status: "Completed" },
    { name: "James Mphande", cancerType: "Breast Cancer", date: "2026-03-09", status: "In Progress" },
    { name: "Mary Chikwawa", cancerType: "Prostate Cancer", date: "2026-03-08", status: "Pending" },
    { name: "John Tembo", cancerType: "Kaposi Sarcoma", date: "2026-03-07", status: "Completed" },
  ];

  const filteredCenters = searchTerm
    ? cancerCenters.filter(center =>
        center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        center.district.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : cancerCenters.slice(0, 5);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg">Healthcare Portal</h2>
            <p className="text-xs text-muted-foreground">MuniWaCancer</p>
          </div>
        </div>

        <nav className="space-y-2">
          <Button variant="ghost" className="w-full justify-start gap-2 bg-primary text-primary-foreground">
            <TrendingUp className="h-4 w-4" />
            Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Users className="h-4 w-4" />
            Patient Referrals
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <MapPin className="h-4 w-4" />
            Facility Directory
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <FileText className="h-4 w-4" />
            Clinical Resources
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Calendar className="h-4 w-4" />
            Appointments
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2">
            <BookOpen className="h-4 w-4" />
            Education Hub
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
                Welcome back, Dr. {user?.name ?? "Healthcare Worker"} 👨‍⚕️
              </h1>
              <p className="text-gray-600 mt-1">Manage your patients and access clinical resources</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Stethoscope className="h-4 w-4" />
              Healthcare Worker Dashboard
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
            {/* Recent Referrals */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="h-5 w-5 text-primary" />
                  Recent Referrals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentReferrals.map((referral, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg border border-gray-200 p-3 hover:bg-gray-50 transition-colors">
                      <div>
                        <p className="font-medium text-sm text-gray-900">{referral.name}</p>
                        <p className="text-xs text-gray-600">{referral.cancerType}</p>
                        <p className="text-xs text-gray-500">{referral.date}</p>
                      </div>
                      <span className={`rounded-full px-2 py-1 text-xs font-medium ${
                        referral.status === "Completed" ? "bg-green-100 text-green-800" :
                        referral.status === "In Progress" ? "bg-yellow-100 text-yellow-800" :
                        "bg-gray-100 text-gray-800"
                      }`}>{referral.status}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Facility Search */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MapPin className="h-5 w-5 text-primary" />
                  Find Facilities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search facilities..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="space-y-2">
                  {filteredCenters.map((center) => (
                    <div key={center.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-3 hover:bg-gray-50 transition-colors">
                      <div>
                        <p className="font-medium text-sm text-gray-900">{center.name}</p>
                        <p className="text-xs text-gray-600">{center.district}, {center.region}</p>
                      </div>
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                        {center.services.length} services
                      </span>
                    </div>
                  ))}
                </div>
                <Link to="/screening">
                  <Button variant="outline" className="w-full gap-2">
                    <MapPin className="h-4 w-4" />
                    View All Facilities
                  </Button>
                </Link>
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
                <Link to="/histopathology">
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <FileText className="h-4 w-4" />
                    Histopathology Labs
                  </Button>
                </Link>
                <Link to="/treatment">
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <Building className="h-4 w-4" />
                    Treatment Centers
                  </Button>
                </Link>
                <Link to="/learn">
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <BookOpen className="h-4 w-4" />
                    Clinical Guidelines
                  </Button>
                </Link>
                <Link to="/support">
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <ShieldCheck className="h-4 w-4" />
                    Patient Support
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Clinical Resources Section */}
          <Card className="shadow-lg border-0 mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="h-5 w-5 text-primary" />
                Clinical Resources & Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="h-4 w-4 text-primary" />
                    <h3 className="font-semibold text-sm">Screening Protocols</h3>
                  </div>
                  <p className="text-xs text-gray-600">Latest WHO and Malawi Ministry of Health screening guidelines</p>
                </div>
                <div className="rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="h-4 w-4 text-primary" />
                    <h3 className="font-semibold text-sm">Treatment Guidelines</h3>
                  </div>
                  <p className="text-xs text-gray-600">Standard treatment protocols for common cancers</p>
                </div>
                <div className="rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-primary" />
                    <h3 className="font-semibold text-sm">Referral System</h3>
                  </div>
                  <p className="text-xs text-gray-600">Patient referral procedures and documentation</p>
                </div>
                <div className="rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <h3 className="font-semibold text-sm">Training Materials</h3>
                  </div>
                  <p className="text-xs text-gray-600">Educational resources for healthcare workers</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HealthcareDashboard;

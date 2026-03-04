import { Heart, MapPin, Phone, MessageCircle, Calendar, Building2, ArrowRight, CheckCircle2, Circle, Clock, DollarSign, BookOpen, ShieldCheck, BellRing } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";

const referralSteps = [
  { label: "Referred by HSA Chimwemwe", done: true },
  { label: "Received at Kamuzu Central Hospital", done: true },
  { label: "Appointment scheduled", done: false },
];

const PatientDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-hero-gradient px-4 pb-8 pt-6 text-primary-foreground">
        <div className="container max-w-lg mx-auto">
          <div className="flex items-center gap-2 mb-1">
            <Heart className="h-5 w-5" />
            <span className="font-display text-sm font-semibold">CancerCare Malawi</span>
          </div>
          <h1 className="font-display text-xl font-bold mt-3">
            Welcome back, {user?.name ?? "Patient"}.
          </h1>
          <p className="text-primary-foreground/80 text-sm mt-1">You are not alone.</p>
        </div>
      </div>

      <div className="container max-w-lg mx-auto px-4 -mt-4 pb-8 space-y-4">
        {/* My Care Journey */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-display flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              My Care Journey
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Next Appointment</span>
              <span className="text-sm font-semibold">15 March 2026</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Referral Status</span>
              <Badge className="bg-warning text-warning-foreground">Pending</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Health Facility</span>
              <span className="text-sm font-medium flex items-center gap-1">
                <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
                Kamuzu Central Hospital
              </span>
            </div>
            <Button className="w-full gap-2 mt-1" variant="outline">
              <MapPin className="h-4 w-4" />
              Find Services Near Me
            </Button>
          </CardContent>
        </Card>

        {/* Track My Referral */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-display flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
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

        {/* Cost Estimate */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-display flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-primary" />
              Cost Estimate
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Transport</span>
              <span className="font-medium">MWK 2,000 – 5,000</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Consultation</span>
              <span className="font-medium">Free</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">VIA Screening Test</span>
              <span className="font-medium">Free – MWK 5,000</span>
            </div>
            <p className="text-xs text-muted-foreground pt-1">Costs are estimates and may vary by facility.</p>
          </CardContent>
        </Card>

        {/* Learn & Prevent */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-display flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              Learn &amp; Prevent
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link to="/learn" className="flex items-center justify-between rounded-md border p-3 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-secondary" />
                <span className="text-sm font-medium">Symptoms &amp; Prevention Tips</span>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
            <div className="flex items-center justify-between rounded-md border p-3">
              <div className="flex items-center gap-2">
                <BellRing className="h-4 w-4 text-warning" />
                <span className="text-sm font-medium">Screening Reminder</span>
              </div>
              <Badge variant="outline" className="text-xs">Due in 2 months</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Need Help? */}
        <Card className="shadow-card border-emergency/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-display flex items-center gap-2 text-emergency">
              <Phone className="h-4 w-4" />
              Need Help?
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <a href="tel:+2651755555">
              <Button variant="destructive" className="w-full gap-2 h-12 text-base">
                <Phone className="h-4 w-4" />
                Call Oncology Unit
              </Button>
            </a>
            <Button variant="outline" className="w-full gap-2 h-12 text-base border-primary text-primary">
              <MessageCircle className="h-4 w-4" />
              Chat with Support
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PatientDashboard;

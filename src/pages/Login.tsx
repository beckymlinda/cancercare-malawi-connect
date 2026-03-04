import { useNavigate } from "react-router-dom";
import { Heart, Stethoscope, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const { loginAsAdmin, loginAsPatient } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleHealthWorker = () => {
    loginAsAdmin();
    toast({ title: "Welcome, Dr. Chimwemwe!", description: "Logged in as health worker." });
    navigate("/admin");
  };

  const handlePatient = () => {
    loginAsPatient();
    toast({ title: "Welcome back, Grace!", description: "You are not alone." });
    navigate("/patient");
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-card-hover">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-hero-gradient">
            <Heart className="h-6 w-6 text-primary-foreground" />
          </div>
          <CardTitle className="font-display text-2xl">Welcome to CancerCare</CardTitle>
          <CardDescription>Choose how you'd like to sign in</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            onClick={handleHealthWorker}
            className="w-full gap-3 h-14 text-base bg-hero-gradient text-primary-foreground"
          >
            <Stethoscope className="h-5 w-5" />
            Log in as Health Worker
          </Button>
          <Button
            onClick={handlePatient}
            variant="outline"
            className="w-full gap-3 h-14 text-base border-primary text-primary hover:bg-primary/5"
          >
            <User className="h-5 w-5" />
            Log in as Patient
          </Button>
          <p className="pt-2 text-center text-xs text-muted-foreground">
            No password needed — demo accounts
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;

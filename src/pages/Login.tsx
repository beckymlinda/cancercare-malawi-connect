import { useNavigate } from "react-router-dom";
import { Heart, Stethoscope, User, Users, Shield, UsersRound, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

const userRoles = [
  {
    id: "healthcare-worker",
    title: "Healthcare Worker",
    description: "Medical professionals and healthcare providers",
    icon: Stethoscope,
    color: "bg-blue-500",
    hoverColor: "hover:bg-blue-600"
  },
  {
    id: "cancer-patient",
    title: "Cancer Patient",
    description: "Currently undergoing cancer treatment",
    icon: User,
    color: "bg-pink-500",
    hoverColor: "hover:bg-pink-600"
  },
  {
    id: "caregiver",
    title: "Caregiver",
    description: "Family members or caregivers supporting patients",
    icon: Users,
    color: "bg-green-500",
    hoverColor: "hover:bg-green-600"
  },
  {
    id: "cancer-survivor",
    title: "Cancer Survivor",
    description: "Completed cancer treatment and in remission",
    icon: Shield,
    color: "bg-purple-500",
    hoverColor: "hover:bg-purple-600"
  },
  {
    id: "general-public",
    title: "General Public",
    description: "Anyone interested in cancer information and support",
    icon: Globe,
    color: "bg-orange-500",
    hoverColor: "hover:bg-orange-600"
  }
];

const Login = () => {
  const { loginAsPatient } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleRoleSelection = (role: typeof userRoles[0]) => {
    // Store user role for analytics
    localStorage.setItem('userRole', role.id);
    
    toast({ 
      title: `Welcome!`, 
      description: `Logged in as ${role.title}` 
    });
    
    // Route based on role
    if (role.id === "healthcare-worker") {
      navigate("/healthcare-dashboard");
    } else {
      loginAsPatient();
      navigate("/patient");
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-8">
      <Card className="w-full max-w-2xl shadow-card-hover">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-hero-gradient">
            <Heart className="h-8 w-8 text-primary-foreground" />
          </div>
          <CardTitle className="font-display text-3xl">Welcome to MuniWaCancer</CardTitle>
          <CardDescription className="text-base">
            Select your role to access personalized cancer care information and support
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {userRoles.map((role) => {
              const Icon = role.icon;
              return (
                <Button
                  key={role.id}
                  onClick={() => handleRoleSelection(role)}
                  variant="outline"
                  className={`w-full h-20 p-4 flex-col gap-2 border-2 transition-all ${role.hoverColor} border-current hover:text-white hover:border-transparent`}
                >
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full ${role.color} text-white`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-sm">{role.title}</div>
                    <div className="text-xs opacity-80 mt-1">{role.description}</div>
                  </div>
                </Button>
              );
            })}
          </div>
          
          <div className="pt-4 text-center border-t">
            <p className="text-sm text-muted-foreground mb-3">
              Website Administrator?
            </p>
            <Button
              onClick={() => navigate("/admin-login")}
              variant="outline"
              className="gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Stethoscope className="h-4 w-4" />
              Admin Login
            </Button>
          </div>
          
          <p className="pt-2 text-center text-xs text-muted-foreground">
            No password needed — demo accounts for platform access
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;

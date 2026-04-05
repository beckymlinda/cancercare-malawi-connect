import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Index from "./pages/Index";
import Centers from "./pages/Centers";
import Learn from "./pages/Learn";
import Services from "./pages/Services";
import Support from "./pages/Support";
import Screening from "./pages/Screening";
import Histopathology from "./pages/Histopathology";
import Treatment from "./pages/Treatment";
import Projects from "./pages/Projects";
import Login from "./pages/Login";
import AdminLogin from "./pages/AdminLogin";
import About from "./pages/About";
import Donate from "./pages/Donate";
import Volunteer from "./pages/Volunteer";
import Blog from "./pages/Blog";
import NotFound from "./pages/NotFound";
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import FacilityManager from "./pages/admin/FacilityManager";
import CostEditor from "./pages/admin/CostEditor";
import Analytics from "./pages/admin/Analytics";
import PatientDashboard from "./pages/patient/PatientDashboard";
import HealthcareDashboard from "./pages/HealthcareDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <WhatsAppButton />
          <Routes>
            {/* Admin routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="facilities" element={<FacilityManager />} />
              <Route path="costs" element={<CostEditor />} />
              <Route path="analytics" element={<Analytics />} />
            </Route>

            {/* Patient dashboard */}
            <Route path="/patient" element={<PatientDashboard />} />

            {/* Healthcare worker dashboard */}
            <Route path="/healthcare-dashboard" element={<HealthcareDashboard />} />

            {/* Public routes */}
            <Route
              path="*"
              element={
                <div className="flex min-h-screen flex-col">
                  <Navbar />
                  <main className="flex-1">
                    <Routes>
                      <Route path="/" element={<Index />} />
                      <Route path="/centers" element={<Centers />} />
                      <Route path="/screening" element={<Screening />} />
                      <Route path="/histopathology" element={<Histopathology />} />
                      <Route path="/treatment" element={<Treatment />} />
                      <Route path="/services" element={<Services />} />
                      <Route path="/support" element={<Support />} />
                      <Route path="/learn" element={<Learn />} />
                      <Route path="/projects" element={<Projects />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/donate" element={<Donate />} />
                      <Route path="/volunteer" element={<Volunteer />} />
                      <Route path="/blog" element={<Blog />} />
                      <Route path="/login" element={<Login />} />
                      <Route path="/admin-login" element={<AdminLogin />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </main>
                  <Footer />
                </div>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PartnerRegister from "./pages/PartnerRegister";
import PartnerEarnings from "./pages/PartnerEarnings";
import EarningsEntry from "./pages/EarningsEntry";
import { Button } from "@/components/ui/button";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="p-4 flex gap-4 border-b">
          <Button asChild variant="ghost">
            <Link to="/">Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/partner/register">Partner Register</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/earnings">Earnings</Link>
          </Button>
        </div>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/partner/register" element={<PartnerRegister />} />
          <Route path="/earnings" element={<EarningsEntry />} />
          <Route path="/partner/:partnerId/earnings" element={<PartnerEarnings />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

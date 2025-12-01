// src/App.tsx
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Welcome from "./pages/Welcome";
import Plants from "./pages/Plants";
import Account from "./pages/Account";
import PlantDashboard from "./pages/PlantDashboard";
import NotFound from "./pages/NotFound";
import MobileNav from "./components/MobileNav";

const queryClient = new QueryClient();

const AppContent = () => {
  const location = useLocation();
  const hideNav = location.pathname === "/";

  return (
    <div className="min-h-screen bg-background">
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/plants" element={<Plants />} />
        <Route path="/account" element={<Account />} />
        <Route path="/plant/:id" element={<PlantDashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!hideNav && <MobileNav />}
    </div>
  );
};

const App = () => {
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;

      const isDark = saved ? saved === "dark" : prefersDark;

      if (isDark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } catch {
      // ignore
    }
  }, []);
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

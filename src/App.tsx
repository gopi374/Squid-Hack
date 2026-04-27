
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Schedule from "./pages/Schedule";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import { AnimatePresence, useScroll, useTransform } from "framer-motion";
import CustomCursor from "./components/ui/CustomCursor";
import { Slider } from "./components/ui/slider";
import React from "react";

const queryClient = new QueryClient();

const App = () => {
  const { scrollYProgress } = useScroll();
  const scrollValue = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const [value, setValue] = React.useState(0);

  React.useEffect(() => {
    return scrollValue.on("change", (v) => setValue(v));
  }, [scrollValue]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CustomCursor />
        <Toaster />
        <Sonner />
        <div className="hidden lg:block fixed right-10 top-1/2 -translate-y-1/2 z-[100] pointer-events-none">
          <div className="pointer-events-auto">
            <Slider 
              value={[value]} 
              max={100} 
              step={1} 
              className="h-[400px]"
            />
          </div>
        </div>
        <BrowserRouter>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/register" element={<Register />} />
              <Route path="/schedule" element={<Schedule />} />
              {/* Redirect /faqs to the home page with the FAQs section */}
              <Route path="/faqs" element={<Navigate to="/#faqs" replace />} />
              <Route path="/tracks" element={<Navigate to="/#tracks" replace />} />
              <Route path="/sponsors" element={<Navigate to="/#sponsors" replace />} />
              <Route path="/contact" element={<Navigate to="/#contact" replace />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

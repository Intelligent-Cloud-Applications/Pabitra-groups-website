import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import PabitraElectricalWorkshop from "./pages/PabitraElectricalWorkshop";
import SonaliIndustries from "./pages/SonaliIndustries";
import MitaliTransformers from "./pages/MitaliTransformers";
import NotFound from "./pages/NotFound";
import Gallery from "./pages/Gallery";
import Careers from "./pages/Careers";
import ContactUs from "./pages/ContactUs";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/pabitra-electrical-workshop" component={PabitraElectricalWorkshop} />
      <Route path="/sonali-industries" component={SonaliIndustries} />
      <Route path="/mitali-transformers" component={MitaliTransformers} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/careers" component={Careers} />
      <Route path="/contact" component={ContactUs} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

import ScrollToTop from "./components/ScrollToTop";
import { SeoHead } from "./components/SeoHead";

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <SeoHead />
          <ScrollToTop />
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

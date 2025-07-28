import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Helmet } from "react-helmet";
import Home from "./pages/home";
import NotFound from "./pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Helmet>
          <title>Celebrate with Compassion: Donate on Indian Festivals | Festival Charity Platform</title>
          <meta name="description" content="Make a difference during Indian festivals. Donate food, support elders, and spread compassion on Diwali, Eid, Navratri, and more. Tax benefits available." />
          <meta name="keywords" content="donate on eid, diwali charity, give food on ekadashi, donate on indian festivals, charity during navratri, zakat donation, help on gurpurab" />
          <meta property="og:title" content="Celebrate with Compassion: Donate on Indian Festivals" />
          <meta property="og:description" content="Transform festivals into moments of giving. Support those in need during India's most auspicious occasions." />
          <meta property="og:type" content="website" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        </Helmet>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

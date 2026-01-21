import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import DisposalGuide from "@/pages/DisposalGuide";
import MapPage from "@/pages/MapPage";
import LearnPage from "@/pages/LearnPage";
import SuccessStories from "@/pages/SuccessStories";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/disposal" component={DisposalGuide} />
      <Route path="/map" component={MapPage} />
      <Route path="/learn" component={LearnPage} />
      <Route path="/stories" component={SuccessStories} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

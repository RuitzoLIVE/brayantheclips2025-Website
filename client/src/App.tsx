import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import SocialMedia from "./pages/SocialMedia";
import Links from "./pages/Links";
import SearchPage from "./pages/SearchPage";
import YouTubeHub from "./pages/YouTubeHub";
import InstagramHub from "./pages/InstagramHub";
import KickHub from "./pages/KickHub";
import AdminDashboard from "./pages/AdminDashboard";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/redes-sociales"} component={SocialMedia} />
      <Route path={"/youtube"} component={YouTubeHub} />
      <Route path={"/instagram"} component={InstagramHub} />
      <Route path={"/kick"} component={KickHub} />
      <Route path={"/kickhub"} component={KickHub} />
      <Route path={"/admin"} component={AdminDashboard} />
      <Route path={"/enlaces"} component={Links} />
      <Route path={"/buscar"} component={SearchPage} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

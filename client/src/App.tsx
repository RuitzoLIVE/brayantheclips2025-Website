import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import SocialMedia from "./pages/SocialMedia";
import Links from "./pages/Links";
import SearchPage from "./pages/SearchPage";
import AdminDashboard from "./pages/AdminDashboard";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/redes-sociales"} component={SocialMedia} />
      {/* Compatibilidad: los accesos antiguos abren el hub unificado en su pestaña. */}
      <Route path={"/youtube"} component={SocialMedia} />
      <Route path={"/instagram"} component={SocialMedia} />
      <Route path={"/kick"} component={SocialMedia} />
      <Route path={"/kickhub"} component={SocialMedia} />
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

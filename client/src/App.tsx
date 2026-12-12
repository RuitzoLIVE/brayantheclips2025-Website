import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const Home = lazy(() => import("./pages/Home"));
const SocialMedia = lazy(() => import("./pages/SocialMedia"));
const Links = lazy(() => import("./pages/Links"));
const SearchPage = lazy(() => import("./pages/SearchPage"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function RouteLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-center text-foreground">
      <div role="status" aria-live="polite">
        <p className="text-sm font-semibold text-primary">BrayantheClips</p>
        <p className="mt-2 text-sm text-muted-foreground">Cargando contenido…</p>
      </div>
    </main>
  );
}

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
      <ThemeProvider defaultTheme="light" switchable>
        <TooltipProvider>
          <Toaster />
          <Suspense fallback={<RouteLoading />}>
            <Router />
          </Suspense>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

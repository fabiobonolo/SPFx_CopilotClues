import { useEffect } from "react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "motion/react";
import { ErrorBoundary } from "@/components/error-boundary";
import { ConfirmDialogProvider } from "@/components/confirm-dialog";
import { queryClient } from "@/lib/query-client";
import { AppShell } from "@/components/app-shell";
import { NotFoundPage } from "@/pages/not-found";
import { SetupPage } from "@/pages/setup";
import { LoadingState } from "@/components/states";
import { routes } from "@/routes";
import { AppShortcutProvider } from "@/components/shortcut-provider";
import { Toaster } from "@/components/ui/sonner";
import { useInstallStore } from "@/lib/installation";

// Die App läuft in SharePoint/Teams in einem iFrame ohne eigene Adresse.
// Deshalb verwaltet ein MemoryRouter die Seiten statt der Browser-Adresszeile.

function InstallGate() {
  const state = useInstallStore((s) => s.state);
  const check = useInstallStore((s) => s.check);
  useEffect(() => {
    void check();
  }, [check]);

  if (state === "checking") {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-10 lg:px-8">
        <LoadingState rows={4} />
      </div>
    );
  }
  if (state !== "ready") {
    return (
      <>
        <SetupPage />
        <Toaster />
      </>
    );
  }
  return (
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<AppShell />}>
          {routes.map((r) =>
            r.path === "/" ? <Route key={r.path} index element={r.element} /> : <Route key={r.path} path={r.path} element={r.element} />,
          )}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <MotionConfig reducedMotion="user">
          <AppShortcutProvider>
            <ConfirmDialogProvider>
              <InstallGate />
            </ConfirmDialogProvider>
          </AppShortcutProvider>
        </MotionConfig>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

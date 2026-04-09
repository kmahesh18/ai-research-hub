import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { Toaster } from "sonner";

const AppLayout = lazy(() =>
  import("@/components/layout/AppLayout").then((m) => ({ default: m.AppLayout }))
);
const LoginPage = lazy(() =>
  import("@/pages/LoginPage").then((m) => ({ default: m.LoginPage }))
);
const RegisterPage = lazy(() =>
  import("@/pages/RegisterPage").then((m) => ({ default: m.RegisterPage }))
);
const DashboardPage = lazy(() =>
  import("@/pages/DashboardPage").then((m) => ({ default: m.DashboardPage }))
);
const PapersPage = lazy(() =>
  import("@/pages/PapersPage").then((m) => ({ default: m.PapersPage }))
);
const DraftsPage = lazy(() =>
  import("@/pages/DraftsPage").then((m) => ({ default: m.DraftsPage }))
);
const DraftEditor = lazy(() =>
  import("@/pages/DraftEditor").then((m) => ({ default: m.DraftEditor }))
);
const WorkspaceMembersPage = lazy(() =>
  import("@/pages/WorkspaceMembersPage").then((m) => ({ default: m.WorkspaceMembersPage }))
);
const SettingsPage = lazy(() =>
  import("@/pages/SettingsPage").then((m) => ({ default: m.SettingsPage }))
);
const AdminPage = lazy(() =>
  import("@/pages/AdminPage").then((m) => ({ default: m.AdminPage }))
);

function RouteLoadingFallback() {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-background text-muted-foreground text-sm">
      Loading...
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected routes */}
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/workspace/:workspaceId/papers" element={<PapersPage />} />
              <Route path="/workspace/:workspaceId/drafts" element={<DraftsPage />} />
              <Route path="/workspace/:workspaceId/drafts/:draftId" element={<DraftEditor />} />
              <Route path="/workspace/:workspaceId/members" element={<WorkspaceMembersPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Route>

            {/* Default redirect */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#232323",
            border: "1px solid #333333",
            color: "#EDEDED",
          },
        }}
      />
    </AuthProvider>
  );
}

export default App;

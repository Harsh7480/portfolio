import Dashboard from "@/admin/pages/Dashboard";
import ProtectedRoute from "@/admin/components/ProtectedRoute";

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  );
}

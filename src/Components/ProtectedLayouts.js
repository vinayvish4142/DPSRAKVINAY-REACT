import ProtectedRoute from "./ProtectedRoute";
import Layout from "../Layouts/MasterLayout";

export default function ProtectedLayout({ children }) {
  return (
    <ProtectedRoute>
      <Layout>
        {children}
      </Layout>
    </ProtectedRoute>
  );
}

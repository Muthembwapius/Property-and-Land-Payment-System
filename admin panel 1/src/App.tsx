import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import LandList from "./pages/LandList";
import Purchases from "./pages/Purchases";
import AdminLayout from "./layouts/AdminLayout";

function App() {
  return (
    <Routes>
      {/* Default route shows Login first */}
      <Route path="/" element={<Login />} />

      {/* AdminLayout wraps protected routes */}
      <Route element={<AdminLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/landlist" element={<LandList />} />
        <Route path="/purchases" element={<Purchases />} />
      </Route>

      {/* Catch-all: redirect unknown routes to Login */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;

import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import LandList from "./pages/LandList";
import Purchases from "./pages/Purchases";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./routes/ProtectedRoute"; // or remove for now to simplify

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* AdminLayout wraps protected routes */}
      <Route element={<AdminLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/landlist" element={<LandList />} />
        <Route path="/purchases" element={<Purchases />} />
      </Route>
    </Routes>
  );
}

export default App;

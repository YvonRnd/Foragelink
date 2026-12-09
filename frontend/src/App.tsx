import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Home from "./pages/home";
import PrivateRoute from "./components/PrivateRoute";
import MapPage from "./pages/MapPage";
import DataPage from "./pages/dataPage";
import DashboardPage from "./pages/DashboardPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      <Route element={<PrivateRoute />}>
        <Route path="/home" element={<Home />} />
      </Route>

      <Route path="/map" element={<MapPage />} />

      <Route path="/data" element={<DataPage />} />

      <Route path="/dashboard" element={<DashboardPage />} />
    </Routes>
  );
}

export default App;
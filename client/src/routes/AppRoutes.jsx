import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Alumni from "../pages/Alumni";
import AlumniProfile from "../pages/AlumniProfile";
import EditProfile from "../pages/EditProfile";
import Events from "../pages/Events";

import Admin from "../pages/Admin";

import SuperAdminLogin from "../pages/SuperAdminLogin";

import ProtectedRoute from "./ProtectedRoute";

import AdminProtection from "./AdminProtection";

import About from "../pages/About";

function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-profile"
          element={
            <ProtectedRoute>
              <EditProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/alumni"
          element={<Alumni />}
        />

        <Route
          path="/alumni/:id"
          element={<AlumniProfile />}
        />

        <Route
          path="/events"
          element={<Events />}
        />

        {/* Hidden Admin Login */}
        <Route
          path="/super-admin-login"
          element={<SuperAdminLogin />}
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin-dashboard"
          element={
            <AdminProtection>
              <Admin />
            </AdminProtection>
          }
        />

        <Route path="/about" element={<About />} />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;
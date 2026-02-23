import { createBrowserRouter } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import MyAppointments from "./pages/MyAppointments";
import AdminDashboard from "./pages/AdminDashboard";
import AdminAppointments from "./pages/AdminAppointments";

export const router = createBrowserRouter([
  { path: "/", element: <Landing /> },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  { path: "/forgot", element: <ForgotPassword /> },
  { path: "/services", element: <Services /> },

  { path: "/booking", element: <Booking /> },
  { path: "/booking/:serviceId", element: <Booking /> },

  { path: "/my-appointments", element: <MyAppointments /> },

  { path: "/admin", element: <AdminDashboard /> },
  { path: "/admin-appointments", element: <AdminAppointments /> }
]);

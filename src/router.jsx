import { createBrowserRouter } from "react-router-dom";
import SignIn from "./components/SignIn";
import Dashboard from "./pages/Dashboard";
import Header from "./components/Header";
import SignUp from "./components/SignUp";
import RootRedirect from "./pages/RootRedirect";
import ProtectedRoute from "./components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootRedirect />,
  },
  {
    path: "/signin",
    element: <SignIn />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Header />
        <Dashboard />
      </ProtectedRoute>
    ),
  },
]);

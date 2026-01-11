// src/app/router.tsx
import { createBrowserRouter, Navigate } from "react-router-dom";
import RootLayout from "../layout/RootLayout";
import { DashBoard } from "../../pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import Auth from "../../pages/Auth/Auth";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <RootLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashBoard /> },
    ],
  },

  {
    path: "/auth",
    element: <Auth />,
  },

  // {
  //   path: "*",
  //   element: <Navigate to="/" replace />,
  // },
]);

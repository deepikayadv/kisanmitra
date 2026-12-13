import { Navigate } from "react-router-dom";
import { useFarmer } from "../context/FarmerContext.jsx";

export default function ProtectedRoute({ children }) {
  const { currentFarmer } = useFarmer();
  return currentFarmer ? children : <Navigate to="/login" replace />;
}

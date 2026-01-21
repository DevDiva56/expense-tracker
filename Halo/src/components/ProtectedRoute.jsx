import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const { token } = useContext(AuthContext);

  if (!token) {
    // User is not logged in, redirect to login
    return <Navigate to="/login" />;
  }

  // User is logged in, allow access
  return children;
}

export default ProtectedRoute;

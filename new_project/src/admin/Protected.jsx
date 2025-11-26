import { Navigate } from "react-router-dom";

export default function Protected({ children }) {
  const isLoggedIn = localStorage.getItem("adminToken");

  if (!isLoggedIn) {
    return <Navigate to="/admin/login" />;
  }
  return children;
}

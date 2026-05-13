import { Navigate } from "react-router-dom";

function AdminProtection({ children }) {

  const isAdmin = localStorage.getItem("isAdmin");

  if (isAdmin !== "true") {

    return <Navigate to="/" />;
  }

  return children;
}

export default AdminProtection;
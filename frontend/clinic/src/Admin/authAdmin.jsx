import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function useAuthAdmin(redirectToLogin = true) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (token) {
      console.log("✅ Admin token found:", token);
      setIsAuthenticated(true);
    } else {
      console.log("❌ No admin token found");
      setIsAuthenticated(false);

      // Redirect only if allowed
      if (redirectToLogin) {
        navigate("/admin/dashboard/login");
      }
    }
  }, [navigate, redirectToLogin]);

  return isAuthenticated;
}

export default useAuthAdmin;

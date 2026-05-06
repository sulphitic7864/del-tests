import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "./useAuthContext";

export const useLogin = () => {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const { dispatch } = useAuthContext();

  const login = async (email, password) => {
    setError(null);

    const response = await fetch(
      `${import.meta.env.VITE_APP_BACKEND_URL}/api/user/login`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      }
    );

    const json = await response.json();
    console.log("🚀 ~ login ~ json:", json);

    if (!response.ok) {
      console.log("AOAOAO", json.error);
      return json.error;
    }
    if (response.ok) {
      localStorage.setItem("user", JSON.stringify(json));

      dispatch({ type: "LOGIN", payload: json });
      navigate("/dashboard/users");
    }
  };
  const gLogin = async (email) => {
    setError(null);

    const response = await fetch(
      `${import.meta.env.VITE_APP_BACKEND_URL}/api/user/login`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      }
    );

    const json = await response.json();

    if (!response.ok) {
      console.log("AOAOAO", json.error);
      return json.error;
    }
    if (response.ok) {
      localStorage.setItem("user", JSON.stringify(json));

      dispatch({ type: "LOGIN", payload: json });
      if (json?.user?.role === "student") {
        navigate("/user/dashboard/dashboardhome");
      } else {
        navigate("/admin/dashboard/dashboardhome");
      }
    }
  };

  return { login, gLogin, error };
};

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "./useAuthContext";
export const useSignup = () => {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const { dispatch } = useAuthContext();

  const signup = async (
    firstName, lastName, userName, email, password, language, timezone, companyName, countryName, phoneNumber, image, role
  ) => {
    setError(null);

    console.log(
      "AP=>",
      firstName,
      lastName,
      userName,
      email,
      password,
      role,
      language,
      timezone,
      companyName,
      countryName,
      phoneNumber,
      image
    );

    const response = await fetch(
      `${import.meta.env.VITE_APP_BACKEND_URL}/api/user/signup`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          firstName, lastName, userName, email, password, language, timezone, companyName, countryName, phoneNumber, image, role
        }),
      }
    );

    const json = await response.json();

    if (!response.ok) {
      return json.error;
    }
    if (response.ok) {
      localStorage.setItem("user", JSON.stringify(json));

      dispatch({ type: "LOGIN", payload: json });
      navigate("/dashboard/users");
    }
  };
  const gSignup = async (username, email, role) => {
    setError(null);

    const response = await fetch(
      `${import.meta.env.VITE_APP_BACKEND_URL}/api/user/gsignup`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username, email, role }),
      }
    );

    const json = await response.json();

    if (!response.ok) {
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

  return { signup, gSignup, error };
};

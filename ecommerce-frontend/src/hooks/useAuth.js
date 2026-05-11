import { useEffect, useState } from "react";

export function useAuth() {
  const [auth, setAuth] = useState({
    token: localStorage.getItem("token"),
    user_id: localStorage.getItem("user_id"),
  });

  useEffect(() => {
    const syncAuth = () => {
      setAuth({
        token: localStorage.getItem("token"),
        user_id: localStorage.getItem("user_id"),
      });
    };

    window.addEventListener("auth-changed", syncAuth);
    return () => window.removeEventListener("auth-changed", syncAuth);
  }, []);

  return {
    ...auth,
    isLoggedIn: Boolean(auth.token && auth.user_id),
  };
}

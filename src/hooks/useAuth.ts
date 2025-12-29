import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { oauth2Service } from "../services/oauth2";

export const useAuth = () => {
  const auth = useSelector((state: RootState) => state.auth);

  const handleGoogleLogin = () => {
    oauth2Service.loginWithGoogle();
  };

  const handleLogout = () => {
    // oauth2Service.logout() zaten Redux dispatch yapıyor, çift dispatch yapmaya gerek yok
    oauth2Service.logout();
  };
  const handleRegister = () => {
    oauth2Service.registerWithGoogle();
  };

  return {
    isAuthenticated: auth.isAuthenticated,
    user: auth.user,
    isLoading: auth.isLoading,
    error: auth.error,
    loginWithGoogle: handleGoogleLogin,
    logout: handleLogout,
    register: handleRegister,
  };
};

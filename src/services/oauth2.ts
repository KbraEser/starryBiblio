import { store } from "../app/store";
import { loginSuccess, logout } from "../app/slices/authSlice";
import { mockHandleCallback, type GoogleUserInfo } from "./mockOAuth";
import { OAUTH2_CONFIG } from "../config/oauth2";
import type { OAuth2CallbackResponse, TokenResponse } from "../types/oauth2";
import { OAuth2Error } from "../types/oauth2";

class OAuth2Service {
  async registerWithGoogle(): Promise<void> {
    try {
      window.location.href = this.getGoogleAuthUrl();
    } catch (error) {
      console.error("Google OAuth2 error:", error);
    }
  }
  getGoogleAuthUrl(): string {
    if (!OAUTH2_CONFIG.VITE_GOOGLE_CLIENT_ID) {
      throw new OAuth2Error(
        "Google Client ID is not configured. Please check your environment variables.",
        "CLIENT_ID_MISSING"
      );
    }

    let stateToken: string;
    try {
      stateToken = crypto.randomUUID();
    } catch {
      stateToken =
        Math.random().toString(36).substring(2, 15) +
        Math.random().toString(36).substring(2, 15);
    }

    sessionStorage.setItem("stateToken", stateToken);

    const params = new URLSearchParams({
      client_id: OAUTH2_CONFIG.VITE_GOOGLE_CLIENT_ID,
      redirect_uri: OAUTH2_CONFIG.GOOGLE_REDIRECT_URI,
      response_type: "code",
      scope: OAUTH2_CONFIG.GOOGLE_SCOPE,
      access_type: "offline",
      prompt: "consent",
      state: stateToken,
    });

    return `${OAUTH2_CONFIG.GOOGLE_AUTH_URL}?${params.toString()}`;
  }

  async loginWithGoogle(): Promise<void> {
    try {
      window.location.href = this.getGoogleAuthUrl();
    } catch (error) {
      console.error("Google OAuth2 error:", error);
    }
  }

  async handleCallback(code: string, state: string): Promise<void> {
    if (!state) {
      throw new OAuth2Error(
        "State token is required for security validation",
        "STATE_TOKEN_MISSING"
      );
    }

    const savedState = sessionStorage.getItem("stateToken");
    if (!savedState || state !== savedState) {
      sessionStorage.removeItem("stateToken");
      throw new OAuth2Error(
        "State token validation failed. This may be a security issue.",
        "STATE_TOKEN_INVALID"
      );
    }

    sessionStorage.removeItem("stateToken");

    try {
      let data: OAuth2CallbackResponse & Partial<TokenResponse>;
      let userInfo: GoogleUserInfo;

      if (OAUTH2_CONFIG.USE_MOCK_BACKEND) {
        const { tokenData, userInfo: mockUserInfo } = await mockHandleCallback(
          code
        );
        userInfo = mockUserInfo;

        data = {
          ...tokenData,
          user: userInfo,
        };

        sessionStorage.setItem("accessToken", tokenData.access_token);
        if (tokenData.refresh_token) {
          localStorage.setItem("refreshToken", tokenData.refresh_token);
        }
      } else {
        let response: Response;
        try {
          response = await fetch("/api/auth/google/callback", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ code }),
          });
        } catch (fetchError) {
          if (
            fetchError instanceof TypeError &&
            fetchError.message.includes("fetch")
          ) {
            throw new OAuth2Error(
              "Network error. Please check your connection and try again.",
              "NETWORK_ERROR"
            );
          }
          throw fetchError;
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));

          if (response.status === 400) {
            throw new OAuth2Error(
              errorData.error_description ||
                errorData.error ||
                "Invalid authorization code",
              "INVALID_CODE",
              400
            );
          }

          if (response.status === 401) {
            throw new OAuth2Error(
              "Authentication failed. Please try logging in again.",
              "AUTH_FAILED",
              401
            );
          }

          if (response.status === 404) {
            throw new OAuth2Error(
              "Backend endpoint not found. Please check if the backend server is running and the endpoint is configured correctly.",
              "ENDPOINT_NOT_FOUND",
              404
            );
          }

          if (response.status === 500) {
            throw new OAuth2Error(
              "Server error. Please try again later.",
              "SERVER_ERROR",
              500
            );
          }

          throw new OAuth2Error(
            errorData.error || errorData.message || "Token exchange failed",
            "TOKEN_EXCHANGE_FAILED",
            response.status
          );
        }

        data = await response.json();

        if (!data.user) {
          throw new OAuth2Error(
            "User information not provided by backend",
            "USER_INFO_MISSING"
          );
        }

        userInfo = data.user;
      }

      store.dispatch(
        loginSuccess({
          user: {
            id: userInfo.id,
            email: userInfo.email,
            name: userInfo.name,
            picture: userInfo.picture,
          },
          expiresIn: data.expires_in,
          idToken: data.id_token,
          scope: data.scope,
          tokenType: data.token_type,
        })
      );
    } catch (error) {
      console.error("OAuth2 callback error:", error);

      if (error instanceof OAuth2Error) {
        throw error;
      }

      if (error instanceof TypeError && error.message.includes("fetch")) {
        throw new OAuth2Error(
          "Network error. Please check your connection.",
          "NETWORK_ERROR"
        );
      }

      if (error instanceof Error && error.name === "AbortError") {
        throw new OAuth2Error(
          "Request timeout. Please try again.",
          "TIMEOUT_ERROR"
        );
      }

      if (error instanceof Error) {
        throw new OAuth2Error(
          error.message || "An unexpected error occurred",
          "UNKNOWN_ERROR"
        );
      }

      throw new OAuth2Error(
        "An unexpected error occurred during authentication",
        "UNKNOWN_ERROR"
      );
    }
  }

  async logout(skipGoogleLogout = false): Promise<void> {
    if (!OAUTH2_CONFIG.USE_MOCK_BACKEND) {
      try {
        await fetch("/api/auth/logout", {
          method: "POST",
          credentials: "include",
        });
      } catch (error) {
        console.error("Backend logout failed:", error);
      }
    } else {
      sessionStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    }

    store.dispatch(logout());

    if (!skipGoogleLogout) {
      const logoutUrl = `https://accounts.google.com/logout?continue=${encodeURIComponent(
        window.location.origin
      )}`;
      window.location.href = logoutUrl;
    }
  }

  getCodeFromUrl(): string | null {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get("code");
  }

  getErrorFromUrl(): string | null {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get("error");
  }

  getStateFromUrl(): string | null {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get("state");
  }
}

export const oauth2Service = new OAuth2Service();

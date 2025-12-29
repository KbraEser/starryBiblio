export interface GoogleUserInfo {
  id: string;
  email: string;
  name: string;
  picture?: string;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  id_token: string;
  scope: string;
  token_type: string;
}

const GOOGLE_SCOPE = "openid email profile";

export const mockTokenExchange = async (
  _code: string
): Promise<TokenResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    access_token: `mock_access_token_${Date.now()}_${Math.random()
      .toString(36)
      .substring(7)}`,
    refresh_token: `mock_refresh_token_${Date.now()}_${Math.random()
      .toString(36)
      .substring(7)}`,
    expires_in: 3600,
    id_token: `mock_id_token_${Date.now()}`,
    scope: GOOGLE_SCOPE,
    token_type: "Bearer",
  };
};

export const mockGetUserInfo = async (): Promise<GoogleUserInfo> => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const userStr = sessionStorage.getItem("user");
  if (userStr) {
    try {
      const user = JSON.parse(userStr) as GoogleUserInfo;
      return {
        id: user.id || "mock_user_123456789",
        email: user.email || "test@example.com",
        name: user.name || "Test Kullanıcı",
        picture: user.picture || "https://via.placeholder.com/150",
      };
    } catch (error) {
      console.error("Failed to parse user from sessionStorage:", error);
    }
  }

  return {
    id: "mock_user_123456789",
    email: "test@example.com",
    name: "Test Kullanıcı",
    picture: "https://via.placeholder.com/150",
  };
};

export const mockHandleCallback = async (
  code: string
): Promise<{
  tokenData: TokenResponse;
  userInfo: GoogleUserInfo;
}> => {
  console.log("🔧 Mock backend kullanılıyor...");

  const [tokenData, userInfo] = await Promise.all([
    mockTokenExchange(code),
    mockGetUserInfo(),
  ]);

  return { tokenData, userInfo };
};

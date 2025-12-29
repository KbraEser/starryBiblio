// OAuth2 yapılandırması
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

if (!GOOGLE_CLIENT_ID) {
  console.error(
    "GOOGLE_CLIENT_ID environment variable is required. Please check your .env file."
  );
}

const GOOGLE_REDIRECT_URI =
  import.meta.env.VITE_GOOGLE_REDIRECT_URI ||
  `${window.location.origin}/auth/callback`;

// Whitelist kontrolü (production için)
const ALLOWED_ORIGINS = [
  "http://localhost:3000",
  "http://localhost:5173",
  "http://localhost:4173",
  // Production domain'lerinizi buraya ekleyin
  // "https://yourdomain.com",
];

export const OAUTH2_CONFIG = {
  VITE_GOOGLE_CLIENT_ID: import.meta.env.VITE_GOOGLE_CLIENT_ID || "",
  GOOGLE_REDIRECT_URI,
  GOOGLE_SCOPE: "openid email profile",
  GOOGLE_AUTH_URL: "https://accounts.google.com/o/oauth2/v2/auth",
  GOOGLE_TOKEN_URL: "https://oauth2.googleapis.com/token",
  USE_MOCK_BACKEND: import.meta.env.VITE_USE_MOCK_BACKEND === "true",
  ALLOWED_ORIGINS,
} as const;

// Development modunda origin kontrolü yapma
if (import.meta.env.DEV) {
  console.log("🔧 Development mode: Origin validation skipped");
} else if (!ALLOWED_ORIGINS.includes(window.location.origin)) {
  console.warn(
    `⚠️ Warning: Origin ${window.location.origin} is not in allowed origins list`
  );
}

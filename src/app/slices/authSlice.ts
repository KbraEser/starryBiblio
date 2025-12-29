import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: string;
  email: string;
  name: string;
  picture?: string;
  role?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  expiresIn: number | null;
  idToken: string | null;
  scope: string | null;
  tokenType: string | null;
  isLoading: boolean;
  error: string | null;
}

const getInitialState = (): AuthState => {
  const userStr = sessionStorage.getItem("user");

  let user: User | null = null;
  if (userStr) {
    try {
      user = JSON.parse(userStr) as User;
    } catch (error) {
      console.error("Failed to parse user from sessionStorage:", error);
      sessionStorage.removeItem("user");
    }
  }

  return {
    isAuthenticated: !!user,
    user: user,
    expiresIn: null,
    idToken: null,
    scope: null,
    tokenType: null,
    isLoading: false,
    error: null,
  };
};

const initialState: AuthState = getInitialState();

const authSlice = createSlice({
  name: "auth" as const,
  initialState,
  reducers: {
    loginSuccess: (
      state,
      action: PayloadAction<{
        user: User;
        expiresIn?: number;
        idToken?: string;
        scope?: string;
        tokenType?: string;
      }>
    ) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.expiresIn = action.payload.expiresIn || null;
      state.idToken = action.payload.idToken || null;
      state.scope = action.payload.scope || null;
      state.tokenType = action.payload.tokenType || null;
      state.error = null;
      state.isLoading = false;

      sessionStorage.setItem("user", JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.expiresIn = null;
      state.idToken = null;
      state.scope = null;
      state.tokenType = null;
      state.error = null;

      sessionStorage.removeItem("user");
    },
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        sessionStorage.setItem("user", JSON.stringify(state.user));
      }
    },
  },
});

export const { loginSuccess, logout, updateUser } = authSlice.actions;

export default authSlice.reducer;

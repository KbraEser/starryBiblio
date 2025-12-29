import type { GoogleUserInfo } from "../services/mockOAuth";

export interface TokenResponse {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
  id_token: string;
  scope: string;
  token_type: string;
}

export interface OAuth2CallbackResponse {
  user: GoogleUserInfo;
  expires_in?: number;
  id_token?: string;
  scope?: string;
  token_type?: string;
}

export class OAuth2Error extends Error {
  public code: string;
  public statusCode?: number;

  constructor(message: string, code: string, statusCode?: number) {
    super(message);
    this.name = "OAuth2Error";
    this.code = code;
    this.statusCode = statusCode;
  }
}

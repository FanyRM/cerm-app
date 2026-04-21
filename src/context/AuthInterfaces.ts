export interface AuthUser {
  id: number;
  username: string;
  name: string;
  lastName: string;
  roles: string[];
  exp: number;
  iat: number;
}

export interface SessionData {
  accessToken: string;
  loggedIn: boolean;
}

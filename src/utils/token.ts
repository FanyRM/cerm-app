let _token: string | null = null;

export const tokenStore = {
  set: (t: string) => { _token = t; },
  get: () => _token,
  clear: () => { _token = null; },
};

export interface JwtPayload {
  id: number;
  username: string;
  name: string;
  lastName: string;
  roles: string[];
  exp: number;
  iat: number;
}

export const decodeToken = (token: string): JwtPayload | null => {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)) as JwtPayload;
  } catch {
    return null;
  }
};

export const isTokenExpired = (token: string): boolean => {
  const p = decodeToken(token);
  return !p || Date.now() >= p.exp * 1000;
};

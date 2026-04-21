import { http } from '@api/http';
import { decodeToken, type JwtPayload } from '@utils/token';

interface AuthTokens { access_token: string; refresh_token: string; }
export interface AuthResult { payload: JwtPayload; accessToken: string; }

export const authService = {
  async login(username: string, password: string): Promise<AuthResult> {
    const { data } = await http.post<AuthTokens>('/api/auth/login', { username, password });
    const payload = decodeToken(data.access_token);
    if (!payload) throw new Error('Token inválido recibido del servidor.');
    return { payload, accessToken: data.access_token };
  },
};

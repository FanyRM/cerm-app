import { validateUsername } from '@utils/sanitize';

export interface LoginErrors {
  username?: string;
  password?: string;
}

export const validateLoginForm = (username: string, password: string): LoginErrors => {
  const errors: LoginErrors = {};
  if (!validateUsername(username.trim())) errors.username = 'Usuario inválido: 3-100 caracteres alfanuméricos.';
  if (password.length < 3) errors.password = 'La contraseña es demasiado corta.';
  return errors;
};

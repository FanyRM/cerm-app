import DOMPurify from 'dompurify';

export const sanitizeHtml = (dirty: string): string =>
  DOMPurify.sanitize(dirty, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });

export const sanitizeText = (value: string): string =>
  value.replace(/[<>"'`]/g, '');

export const validateLength = (value: string, max: number, min = 1): boolean => {
  const trimmed = value.trim();
  return trimmed.length >= min && trimmed.length <= max;
};

export const validateUsername = (username: string): boolean =>
  /^[a-zA-Z0-9_-]{3,100}$/.test(username);

export const validatePassword = (password: string): string | null => {
  if (password.length < 8 || password.length > 16) return 'Debe tener entre 8 y 16 caracteres.';
  if (!/[A-Z]/.test(password)) return 'Debe incluir al menos una mayúscula.';
  if (!/[a-z]/.test(password)) return 'Debe incluir al menos una minúscula.';
  if (!/[0-9]/.test(password)) return 'Debe incluir al menos un número.';
  if (!/[!@#$%^&*()_+\-={}[\]|;:'",.<>?/`~]/.test(password)) return 'Debe incluir al menos un carácter especial.';
  return null;
};

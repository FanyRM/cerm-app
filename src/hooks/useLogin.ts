import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addToast } from '@heroui/react';
import { useAuth } from '@context/AuthContext';
import { validateLoginForm, type LoginErrors } from '@utils/validators/auth.validators';
import { parseApiErrors } from '@utils/apiErrors';
import { logger } from '@utils/logger';

export const useLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginErrors, setLoginErrors] = useState<LoginErrors>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateLoginForm(username, password);
    if (Object.keys(errors).length > 0) { setLoginErrors(errors); return; }
    setLoginErrors({});

    setLoading(true);
    try {
      await login(username.trim(), password);
      addToast({ title: '¡Bienvenido!', description: 'Sesión iniciada correctamente.', color: 'success' });
      navigate('/tasks', { replace: true });
    } catch (err) {
      logger.warn('Login failed', { username });
      const msg = err instanceof Error ? err.message : 'Credenciales incorrectas.';
      const mapped = parseApiErrors(msg);
      const fieldErrors = Object.fromEntries(Object.entries(mapped).filter(([k]) => k !== '_general')) as LoginErrors;
      if (Object.keys(fieldErrors).length > 0) setLoginErrors(fieldErrors);
      else addToast({ title: 'Error al iniciar sesión', description: mapped['_general'] ?? msg, color: 'danger' });
    } finally {
      setLoading(false);
    }
  };

  return { username, setUsername, password, setPassword, loginErrors, loading, handleSubmit };
};

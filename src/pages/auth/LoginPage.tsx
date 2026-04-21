import { Link } from 'react-router-dom';
import { Button } from '@heroui/react';
import { useLogin } from '@hooks/useLogin';
import { Input } from '@components/Input';

export const LoginPage = () => {
  const { username, setUsername, password, setPassword, loginErrors, loading, handleSubmit } = useLogin();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: "url('/backgound.png')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/40 dark:bg-black/60 z-0" />

      <div className="relative z-10 w-full max-w-3xl bg-white dark:bg-zinc-800 rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        {/* Bienvenida + Icono */}
        <div className="md:w-1/2 flex flex-col items-center justify-center gap-4 p-8 bg-gradient-to-br from-sky-600 to-pink-500 text-white">
          <img src="/Icono.png" alt="Logo" className="w-20 h-20 object-contain" />
          <h1 className="text-2xl font-black tracking-tight text-center">¡Bienvenido!</h1>
          <p className="text-sm text-white/80 text-center">Gestiona tus tareas de forma simple y eficiente.</p>
        </div>

        {/* Formulario */}
        <div className="md:w-1/2 flex flex-col gap-6 p-8">
          <div>
            <h2 className="text-2xl font-black text-gray-900 dark:text-zinc-100 tracking-tight">Iniciar sesión</h2>
            <p className="text-gray-500 dark:text-zinc-500 text-sm mt-1">Ingresa para comenzar a gestionar tus tareas</p>
          </div>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
            <Input id="username" label="Usuario" type="text" value={username} onChange={e => setUsername(e.target.value)} error={loginErrors.username} autoComplete="username" maxLength={100} required />
            <Input id="password" label="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} error={loginErrors.password} autoComplete="current-password" maxLength={100} required />
            <Button type="submit" isLoading={loading} fullWidth size="lg" className="bg-gradient-to-r from-sky-600 to-pink-500 text-white font-bold shadow-lg shadow-sky-900/40 mt-1">
              {loading ? 'Ingresando...' : 'Iniciar sesión →'}
            </Button>
          </form>
          <p className="text-center text-sm text-gray-500 dark:text-zinc-500">
            <Link to="/" className="text-sky-500 dark:text-sky-400 font-semibold hover:underline">← Volver al inicio</Link>
          </p>
        </div>
      </div>
    </div>
  );
};


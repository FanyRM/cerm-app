import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: 'mdi:checkbox-marked-outline',
    title: 'Gestión de tareas',
    desc: 'Crea, edita y organiza tus tareas con prioridades de forma simple e intuitiva.',
    accent: 'from-sky-500 to-sky-400',
    iconBg: 'bg-gradient-to-br from-sky-100 to-sky-200',
    iconColor: 'text-sky-600',
    hoverShadow: 'hover:shadow-[0_12px_36px_rgba(14,165,233,0.18),0_2px_8px_rgba(14,165,233,0.10)]',
  },
  {
    icon: 'mdi:lock-outline',
    title: 'Acceso seguro',
    desc: 'Autenticación con JWT que protege tus datos en cada sesión.',
    accent: 'from-purple-500 to-purple-400',
    iconBg: 'bg-gradient-to-br from-purple-100 to-purple-200',
    iconColor: 'text-purple-600',
    hoverShadow: 'hover:shadow-[0_12px_36px_rgba(168,85,247,0.18),0_2px_8px_rgba(168,85,247,0.10)]',
  },
  {
    icon: 'mdi:shield-check-outline',
    title: 'Roles y permisos',
    desc: 'Administradores con control total; usuarios enfocados en sus propias tareas.',
    accent: 'from-pink-500 to-pink-400',
    iconBg: 'bg-gradient-to-br from-pink-100 to-pink-200',
    iconColor: 'text-pink-600',
    hoverShadow: 'hover:shadow-[0_12px_36px_rgba(236,72,153,0.18),0_2px_8px_rgba(236,72,153,0.10)]',
  },
];

const chips = [
  { label: 'Diseño landing page', color: 'bg-sky-100 border-sky-200 text-sky-700', dot: 'bg-sky-400' },
  { label: 'Revisar pull requests', color: 'bg-purple-100 border-purple-200 text-purple-700', dot: 'bg-purple-500' },
  { label: 'Llamada con cliente', color: 'bg-pink-100 border-pink-200 text-pink-700', dot: 'bg-pink-500' },
];

const stats = [
  { value: '100%', label: 'Tuyas' },
  { value: 'JWT', label: 'Autenticación' },
  { value: 'Roles', label: 'Control de acceso' },
];

export function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* Background blobs */}
      <div className="absolute -top-20 -right-15 w-[360px] h-[360px] rounded-full pointer-events-none bg-[radial-gradient(circle,_#bae6fd88_0%,_#f9a8d444_60%,_transparent_80%)]" />
      <div className="absolute top-[180px] -left-20 w-[260px] h-[260px] rounded-full pointer-events-none bg-[radial-gradient(circle,_#e0f2fe66_0%,_#fbcfe855_60%,_transparent_80%)]" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,_#7dd3fc18_1px,_transparent_1px)] [background-size:28px_28px]" />

      <div className="relative z-10 max-w-[760px] mx-auto px-5">
        {/* Hero */}
        <section className="pt-13 sm:pt-16 pb-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-br from-sky-100 to-pink-100 border border-sky-200 text-sky-700 text-xs font-bold tracking-wide mb-5"
          >
            <span className="w-[7px] h-[7px] rounded-full bg-gradient-to-br from-sky-400 to-pink-400 animate-pulse" />
            Gestor de tareas personal
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[clamp(36px,6vw,58px)] font-black leading-[1.1] tracking-tight text-gray-900 dark:text-zinc-100 mb-4"
            style={{ fontFamily: "'Nunito', sans-serif" }}
          >
            Tu día, siempre<br />
            <span className="bg-gradient-to-r from-sky-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              bajo control
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base text-gray-500 dark:text-zinc-400 max-w-[480px] mx-auto leading-relaxed mb-8"
          >
            Organiza, prioriza y completa todo lo que importa. Task-ip App te da acceso seguro, roles claros y una experiencia que da gusto usar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link
              to="/login"
              className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-[14px] bg-gradient-to-r from-sky-500 via-purple-500 to-pink-500 text-white font-bold text-[15px] overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_8px_32px_#a855f740] transition-all"
            >
              <span className="absolute top-0 -left-[60%] w-[40%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-15deg] animate-[shine_3.5s_infinite_1s]" />
              Comenzar ahora
              <span className="text-lg transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
          </motion.div>
        </section>

        {/* Chips */}
        <div className="flex justify-center gap-2.5 flex-wrap mb-9">
          {chips.map((chip, i) => (
            <motion.span
              key={chip.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 + i * 0.1 }}
              className={`inline-flex items-center gap-[7px] px-3.5 py-1.5 rounded-full text-xs font-semibold border ${chip.color}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${chip.dot}`} />
              {chip.label}
            </motion.span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-8 flex-wrap mb-12">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="text-[22px] font-black leading-none mb-0.5 bg-gradient-to-r from-sky-500 to-pink-500 bg-clip-text text-transparent"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              >
                {s.value}
              </div>
              <div className="text-[11px] text-gray-500 dark:text-zinc-400 font-medium uppercase tracking-wider">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <hr className="border-gray-200 dark:border-zinc-800 mb-10" />

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pb-13">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
              className={`group relative bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800/60 rounded-2xl p-5 overflow-hidden hover:-translate-y-1 hover:border-gray-300 dark:hover:border-zinc-700 ${f.hoverShadow} transition-all cursor-default`}
            >
              <div className={`absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl bg-gradient-to-r ${f.accent}`} />
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3.5 ${f.iconBg}`}>
                <Icon icon={f.icon} className={`text-[21px] ${f.iconColor}`} />
              </div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100 mb-1.5">{f.title}</h3>
              <p className="text-[13px] text-gray-500 dark:text-zinc-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

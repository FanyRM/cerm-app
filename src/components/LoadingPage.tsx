import { motion } from 'framer-motion';

export function LoadingPage() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-[#0b0d0c]">
      <div className="text-center">
        <motion.span
          className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-sky-500 to-pink-400"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          TASK-IP
        </motion.span>
        <motion.p
          className="text-gray-500 dark:text-gray-400 text-sm mt-8 tracking-widest font-medium uppercase"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          Cargando...
        </motion.p>
      </div>
    </div>
  );
}

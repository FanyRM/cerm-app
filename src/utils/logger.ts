export const logger = {
  error: (msg: string, ctx?: Record<string, unknown>) => {
    console.error(`[${new Date().toISOString()}] [ERROR]`, msg, ctx ?? '');
  },
  warn: (msg: string, ctx?: Record<string, unknown>) => {
    console.warn(`[${new Date().toISOString()}] [WARN]`, msg, ctx ?? '');
  },
};

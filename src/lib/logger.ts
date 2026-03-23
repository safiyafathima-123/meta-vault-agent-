export type LogLevel = 'DEBUG' | 'INFO' | 'SUCCESS' | 'WARN' | 'ERROR';

const COLORS = {
  DEBUG: '\x1b[90m', // Gray
  INFO: '\x1b[36m', // Cyan
  SUCCESS: '\x1b[32m', // Green
  WARN: '\x1b[33m', // Yellow
  ERROR: '\x1b[31m', // Red
  RESET: '\x1b[0m'
};

const LOG_LEVELS: Record<LogLevel, number> = {
  DEBUG: 0,
  INFO: 1,
  SUCCESS: 2,
  WARN: 3,
  ERROR: 4
};

/**
 * Creates a logger instance for a specific module.
 * Outputs colorful terminal logs or structured JSON based on LOG_FORMAT env.
 */
export function createLogger(moduleName: string) {
  const format = process.env.LOG_FORMAT === 'json' ? 'json' : 'pretty';
  const minLevel: number = process.env.LOG_LEVEL 
    ? (LOG_LEVELS[process.env.LOG_LEVEL.toUpperCase() as LogLevel] ?? 1) 
    : 1;

  const log = (level: LogLevel, message: string, meta?: any) => {
    if (LOG_LEVELS[level] < minLevel) return;

    if (format === 'json') {
      console.log(JSON.stringify({
        timestamp: new Date().toISOString(),
        level,
        module: moduleName,
        message,
        ...meta
      }));
    } else {
      const ts = new Date().toISOString();
      const color = COLORS[level] || COLORS.RESET;
      let metaStr = '';
      if (meta && Object.keys(meta).length > 0) {
        metaStr = typeof meta === 'object' ? JSON.stringify(meta) : ` ${meta}`;
      }
      console.log(`${COLORS.DEBUG}[${ts}]${COLORS.RESET} ${color}[${level}]${COLORS.RESET} [${moduleName}] ${message} ${metaStr}`);
    }
  };

  return {
    debug: (msg: string, meta?: any) => log('DEBUG', msg, meta),
    info: (msg: string, meta?: any) => log('INFO', msg, meta),
    success: (msg: string, meta?: any) => log('SUCCESS', msg, meta),
    warn: (msg: string, meta?: any) => log('WARN', msg, meta),
    error: (msg: string, meta?: any) => log('ERROR', msg, meta),
  };
}

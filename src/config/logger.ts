import pino, { type Bindings } from 'pino';
import { appConfig } from './env.js';

const isDev = appConfig.NODE_ENV === 'development';

export const logger = pino({
    level: appConfig.LOG_LEVEL,
    base: {
        service: appConfig.SERVICE_NAME,
        env: appConfig.NODE_ENV,
    },
    timestamp: pino.stdTimeFunctions.isoTime,
    ...(isDev
        ? {
              transport: {
                  target: 'pino-pretty',
                  options: {
                      colorize: true,
                      translateTime: 'SYS:standard',
                      ignore: 'pid,hostname,context,module,service,env',
                      singleLine: true,
                      messageFormat: '[{context}]:[{module}] {msg}',
                  },
              },
          }
        : {}),
    redact: {
        paths: [
            'password',
            'token',
            'authorization',
            'req.headers.authorization',
        ],
        censor: '[REDACTED]',
    },
});

export function createLogger(context: string, bindings: Bindings = {}) {
    return logger.child({
        context,
        ...bindings,
    });
}

import { appConfig } from './config/env.js';
import { createLogger } from './config/logger.js';

const logger = createLogger('index', { module: 'main' });
const message: string = 'Hello, TypeScript 7!';

logger.info(message);
logger.debug(
    {
        env: appConfig.NODE_ENV,
        port: appConfig.PORT,
        logLevel: appConfig.LOG_LEVEL,
    },
    'Application configuration loaded successfully',
);
logger.warn('This is a warning message');
logger.error('This is an error message');

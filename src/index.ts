import { appConfig } from './config/env.js';

const message: string = 'Hello, TypeScript 7!';

console.log(message);
console.log(appConfig.NODE_ENV, appConfig.PORT, appConfig.LOG_LEVEL);

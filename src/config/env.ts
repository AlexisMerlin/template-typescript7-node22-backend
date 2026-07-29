import { z } from 'zod';

const envSchema = z.object({
    NODE_ENV: z
        .enum(['development', 'production', 'test'])
        .default('development'),
    PORT: z.coerce.number().int().positive().default(3000),
    LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
    SERVICE_NAME: z.string().default('my-service'),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
    console.log(
        '//================== Invalid environment variables ==================//',
    );
    for (const issue of result.error.issues) {
        console.log(`- ${issue.path.join('.')}: ${issue.message}`);
    }
    process.exit(1);
}

export const appConfig = result.data;

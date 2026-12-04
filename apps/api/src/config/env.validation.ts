import { z } from 'zod';

/** The API refuses to start with missing or invalid configuration (Section 18). */
export const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),
  SESSION_SECRET: z.string().min(32),
  AI_ENABLED: z.coerce.boolean().default(false),
  AI_ALLOW_REAL_DATA: z.coerce.boolean().default(false),
});

export type Env = z.infer<typeof EnvSchema>;
export const validateEnv = (config: Record<string, unknown>) => EnvSchema.parse(config);

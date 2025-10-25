import 'dotenv/config';
import type { Config } from 'drizzle-kit';

export default {
    schema: './config/schema.tsx',
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL!,
    },
} as Config;

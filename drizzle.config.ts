import type { Config } from 'drizzle-kit';

export default {
  schema: './lib/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: 'postgresql://sandbox:2WfeB5GtD1Amywj9msqMaKr5@localhost:5432/thepiyushlabs',
  },
} satisfies Config;

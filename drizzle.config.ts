import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'sqlite', // <--- Make sure this says 'sqlite'
  dbCredentials: {
    url: 'file:local.db', // This tells it to use a local file
  },
});
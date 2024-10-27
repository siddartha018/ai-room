import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './config/schema.js',
  dialect: 'postgresql',
  dbCredentials: {
    url: 'postgresql://neondb_owner:msiCE1fwqgl0@ep-lingering-meadow-a4869cf2.us-east-1.aws.neon.tech/neondb?sslmode=require',
  },
});
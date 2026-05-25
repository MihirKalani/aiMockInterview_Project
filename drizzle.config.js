/** @type { import("drizzle-kit").Config } */
export default {
    schema: './utils/schema.js',
    dialect: 'postgresql',
    dbCredentials: {
      url: 'postgresql://ai-interview-mocker_owner:9BFwDCGpxl6v@ep-white-violet-a5b3k42h.us-east-2.aws.neon.tech/ai-interview-mocker?sslmode=require',
    },
  };
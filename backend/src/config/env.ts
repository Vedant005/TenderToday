import { z } from "zod";

const EnvSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  PORT: z.string().optional(),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(16),
  JWT_EXPIRES_IN: z.string().default("1h"),
  ALLOWED_ORIGIN: z.string().optional(),
  SUPABASE_URL: z.string().url(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(10),
  SUPABASE_BUCKET: z.string().default("company-images"),
});

const parsed = EnvSchema.safeParse(process.env);
if (!parsed.success) {
  console.error(
    "❌ Invalid environment variables:",
    parsed.error.flatten().fieldErrors
  );
  process.exit(1);
}

export const ENV = parsed.data;

// import dotenv from "dotenv";
// import path from "path";
// import { z } from "zod";

// // Load .env file based on environment
// dotenv.config({ path: path.resolve(__dirname, "../../.env") });

// const envSchema = z.object({
//   NODE_ENV: z
//     .enum(["development", "test", "production"])
//     .default("development"),
//   PORT: z.preprocess(Number, z.number().int().positive().default(5000)),
//   DATABASE_URL: z
//     .string()
//     .url("Invalid DATABASE_URL format")
//     .nonempty("DATABASE_URL is required"),
//   JWT_SECRET: z
//     .string()
//     .min(32, "JWT_SECRET must be at least 32 characters long")
//     .nonempty("JWT_SECRET is required"),
//   // Supabase
//   SUPABASE_URL: z
//     .string()
//     .url("Invalid SUPABASE_URL format")
//     .nonempty("SUPABASE_URL is required"),
//   SUPABASE_KEY: z.string().nonempty("SUPABASE_KEY is required"),
//   SUPABASE_BUCKET_NAME: z.string().nonempty("SUPABASE_BUCKET_NAME is required"),
// });

// type EnvConfig = z.infer<typeof envSchema>;

// let config: EnvConfig;

// try {
//   config = envSchema.parse(process.env);
//   console.log("Environment variables validated successfully.");
// } catch (error: any) {
//   console.error("Environment variable validation error:", error.errors);
//   process.exit(1); // Exit process if config is invalid
// }

// export default config;

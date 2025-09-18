import dotenv from "dotenv";
import path from "path";
import Joi from "joi";

// Load environment variables
dotenv.config({ path: path.join(__dirname, "../../.env") });

// Define the schema for validation
const envVarsSchema = Joi.object({
  PORT: Joi.number().required(),
  MONGODB_URL: Joi.string().required().description("Mongo DB url"),
  JWT_SECRET: Joi.string().required().description("JWT secret key"),
  JWT_ACCESS_EXPIRATION_MINUTES: Joi.number()
    .default(30)
    .description("minutes after which access tokens expire"),
  JWT_REFRESH_EXPIRATION_DAYS: Joi.number()
    .default(30)
    .description("days after which refresh tokens expire"),
  JWT_RESET_PASSWORD_EXPIRATION_MINUTES: Joi.number()
    .default(10)
    .description("minutes after which reset password token expires"),
  JWT_VERIFY_EMAIL_EXPIRATION_MINUTES: Joi.number()
    .default(10)
    .description("minutes after which verify email token expires"),
  EMAIL: Joi.string().description("username for email server"),
  PASSWORD: Joi.string().description("password for email server"),
  PROJECT_NAME: Joi.string().description("Name of project"),
  API_BASE_URL: Joi.string().description("Api base url"),
  ADMIN_BASE_URL: Joi.string().description("Admin panel base url"),
  STRIPE_SECRET_KEY: Joi.string().description("Stripe secret key"),
  STRIPE_PUBLISHABLE_KEY: Joi.string().description("Stripe publishable key"),
  FCM_SERVER_KEY: Joi.string().description("FCM Server Key"),
  ONESIGNAL_API_KEY: Joi.string().description("OneSignal API key"),
  ONESIGNAL_APP_KEY: Joi.string().description("OneSignal App key"),
})
  .unknown()
  .required();

// Validate the env vars
const { value: envVars, error } = envVarsSchema
  .prefs({ errors: { label: "key" } })
  .validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

// Define a TypeScript type for strongly-typed access
interface Config {
  port: number;
  mongoose: {
    url: string;
    options: {
      useNewUrlParser: boolean;
      useUnifiedTopology: boolean;
    };
  };
  jwt: {
    secret: string;
    accessExpirationMinutes: number;
    refreshExpirationDays: number;
    resetPasswordExpirationMinutes: number;
    verifyEmailExpirationMinutes: number;
  };
  smtp: {
    email?: string;
    password?: string;
  };
  baseurl: string;
  projectName: string;
  panelurl?: string;
  stripe: {
    publishableKey?: string;
    secretKey?: string;
  };
  onesignal_api_key?: string;
  onesignal_app_key?: string;
  fcmServerKey?: string;
}

// Export the validated and typed config
const config: Config = {
  port: envVars.PORT,
  mongoose: {
    url: envVars.MONGODB_URL,
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    },
  },
  jwt: {
    secret: envVars.JWT_SECRET,
    accessExpirationMinutes: envVars.JWT_ACCESS_EXPIRATION_MINUTES,
    refreshExpirationDays: envVars.JWT_REFRESH_EXPIRATION_DAYS,
    resetPasswordExpirationMinutes:
      envVars.JWT_RESET_PASSWORD_EXPIRATION_MINUTES,
    verifyEmailExpirationMinutes:
      envVars.JWT_VERIFY_EMAIL_EXPIRATION_MINUTES,
  },
  smtp: {
    email: envVars.EMAIL,
    password: envVars.PASSWORD,
  },
  baseurl: envVars.API_BASE_URL,
  projectName: envVars.PROJECT_NAME,
  panelurl: envVars.ADMIN_BASE_URL,
  stripe: {
    publishableKey: envVars.STRIPE_PUBLISHABLE_KEY,
    secretKey: envVars.STRIPE_SECRET_KEY,
  },
  onesignal_api_key: envVars.ONESIGNAL_API_KEY,
  onesignal_app_key: envVars.ONESIGNAL_APP_KEY,
  fcmServerKey: envVars.FCM_SERVER_KEY,
};

export default config;

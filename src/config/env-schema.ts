import * as Joi from 'joi';

export const envSchema = Joi.object({
  // MongoDB
  MONGO_URI: Joi.string().required(),

  // Frontend
  FRONTEND_URL: Joi.string().uri().required(),

  // PostgreSQL
  DB_HOST: Joi.string().required(),
  DB_PORT: Joi.number().default(5432),
  DB_USER: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),
  DB_NAME: Joi.string().required(),
});

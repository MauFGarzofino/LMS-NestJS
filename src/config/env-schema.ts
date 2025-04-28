import * as Joi from 'joi';

export const envSchema = Joi.object({
	MONGO_URI: Joi.string().required(),
	FRONTEND_URL: Joi.string().uri().required(),
});

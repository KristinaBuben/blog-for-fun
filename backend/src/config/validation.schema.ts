import Joi from 'joi';

const DURATION = /^\d+(ms|s|m|h|d|w|y)$/;

export const validationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'local', 'production', 'test')
    .default('development'),
  NEST_PORT: Joi.number().default(3001),
  LOG_LEVEL: Joi.string()
    .valid('fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent')
    .default('info'),
  DATABASE_URL: Joi.string().uri().required(),
  FRONTEND_URL: Joi.string().uri().required(),

  JWT_ACCESS_SECRET: Joi.string().min(32).required(),
  JWT_REFRESH_SECRET: Joi.string()
    .min(32)
    .required()
    .invalid(Joi.ref('JWT_ACCESS_SECRET'))
    .messages({
      'any.invalid': 'JWT_REFRESH_SECRET must differ from JWT_ACCESS_SECRET',
    }),

  JWT_ACCESS_EXPIRES_IN: Joi.string().pattern(DURATION).default('15m'),
  JWT_REFRESH_EXPIRES_IN: Joi.string().pattern(DURATION).default('7d'),
});

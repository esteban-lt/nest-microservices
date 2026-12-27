import 'dotenv/config';
import joi from 'joi';

interface EnvVars {
  PORT: number;
  PRODUCTS_MICROSERVICE_HOST: string;
  PRODUCTS_MICROSERVICE_PORT: number;
  ORDERS_MICROSERVICE_HOST: string;
  ORDERS_MICROSERVICE_PORT: number;
}

const envSchema = joi
  .object<EnvVars>({
    PORT: joi.number().required(),
    PRODUCTS_MICROSERVICE_HOST: joi.string().required(),
    PRODUCTS_MICROSERVICE_PORT: joi.number().required(),
    ORDERS_MICROSERVICE_HOST: joi.string().required(),
    ORDERS_MICROSERVICE_PORT: joi.number().required(),
  })
  .unknown(true);

const { error, value } = envSchema.validate(process.env);

if (error) throw new Error(`Config validation error: ${error.message}`);

export const env = {
  port: value.PORT,
  productsMicroserviceHost: value.PRODUCTS_MICROSERVICE_HOST,
  productsMicroservicePort: value.PRODUCTS_MICROSERVICE_PORT,
  ordersMicroserviceHost: value.ORDERS_MICROSERVICE_HOST,
  ordersMicroservicePort: value.ORDERS_MICROSERVICE_PORT,
};

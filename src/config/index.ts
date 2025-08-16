/**
 * Node modules
 */
import dotenv from 'dotenv';
dotenv.config();

const config = {
  PORT: process.env.PORT || 8000,
  HOST: process.env.HOST || 'localhost',
};

export default config;

/**
 * Node modules
 */
import express, { Application, Request, Response } from 'express';
import cors from 'cors';

/**
 * Custom modules
 */
import config from '@/config';

/**
 * Env variables
 */
import dotenv from 'dotenv';
dotenv.config();

/**
 * Express app initial
 */
const app: Application = express();

/**
 * Express app middlewares
 */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: ['http://localhost:3000'],
  }),
);

/**
 * Express app routes
 */
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Hello World!' });
});

/**
 * Express app listening
 */
app.listen(config.PORT, () => {
  console.log(`Server is running on: http://${config.HOST}:${config.PORT}`);
});

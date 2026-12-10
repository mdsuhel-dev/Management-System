import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { errorHandler, AppError } from './middlewares/error.middleware.js';
// import authRoutes from './modules/auth/auth.routes.js'; // Uncomment once created

const app = express();

// Security & Parsing Middlewares
app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true, // Required for sending/receiving HTTP-only cookies
  })
);
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health Check Route
app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Feature Routes
// app.use('/api/auth', authRoutes); // Uncomment once created

// Catch-all 404 Handler
app.use((req: Request, _res: Response, next: NextFunction) => {
  next(new AppError(`Cannot find ${req.originalUrl} on this server`, 404));
});

// Global Error Handler (Must be registered last)
app.use(errorHandler);

export default app;

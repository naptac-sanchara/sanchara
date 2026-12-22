import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import { config } from '../config/env';

// Rate limiting middleware
export const rateLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.maxRequests,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => {
    // Skip rate limiting for auth endpoints (they have their own stricter limits)
    return req.path.startsWith('/api/auth/signup') || req.path.startsWith('/api/auth/signin');
  },
});

// Auth-specific rate limiting (more restrictive)
export const authRateLimiter = rateLimit({
  windowMs: config.authRateLimit.windowMs, // 15 minutes
  max: config.authRateLimit.maxRequests, // attempts per window
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// OTP verification limiter keyed by email (the per-IP limiter alone allows
// distributed guessing of a 6-digit code). In-memory, so best-effort per instance.
export const otpVerifyRateLimiter = rateLimit({
  windowMs: config.otp.expiryMinutes * 60 * 1000,
  max: 5,
  keyGenerator: (req) => String(req.body?.email || '').toLowerCase() || 'unknown',
  message: {
    success: false,
    message: 'Too many OTP attempts, please request a new code later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Security headers middleware
export const securityHeaders = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
  crossOriginEmbedderPolicy: false,
});

// CORS configuration
export const corsOptions = cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin) return callback(null, true);
    
    if (config.cors.origin === '*') {
      return callback(null, true);
    }
    
    const allowedOrigins = config.cors.origin.split(',');
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: config.cors.credentials,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});

// Request logging middleware
export const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} - ${res.statusCode} - ${duration}ms`);
  });
  
  next();
};

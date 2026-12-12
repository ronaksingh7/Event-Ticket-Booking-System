import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../utils/AppError';

interface ErrorResponseBody {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

interface SyntaxErrorWithStatus extends SyntaxError {
  status?: number;
}

/**
 * Fallback middleware for unmatched routes.
 */
export function notFoundMiddleware(req: Request, _res: Response, next: NextFunction): void {
  next(new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404, 'ROUTE_NOT_FOUND'));
}

/**
 * Centralized Express error handler ensuring consistent JSON error responses.
 */
export function errorMiddleware(
  err: Error,
  _req: Request,
  res: Response<ErrorResponseBody>,
  _next: NextFunction,
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      error: {
        code: err.code,
        message: err.message,
        ...(err.details !== undefined ? { details: err.details } : {}),
      },
    });
    return;
  }

  const syntaxErr = err as SyntaxErrorWithStatus;
  if (err instanceof SyntaxError && syntaxErr.status === 400) {
    res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: 'Malformed JSON request body',
      },
    });
    return;
  }

  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred',
    },
  });
}

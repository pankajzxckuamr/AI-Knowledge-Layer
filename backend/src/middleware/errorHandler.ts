/**
 * Error handling middleware
 */

import { Request, Response, NextFunction } from 'express';

export interface ApiError extends Error {
    status?: number;
    code?: string;
}

export function errorHandler(
    err: ApiError,
    req: Request,
    res: Response,
    next: NextFunction
) {
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';

    console.error(`[${status}] ${message}`, err);

    res.status(status).json({
        error: {
            message,
            code: err.code || 'UNKNOWN_ERROR',
            timestamp: new Date().toISOString(),
        },
    });
}

export function asyncHandler(fn: Function) {
    return (req: Request, res: Response, next: NextFunction) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
}

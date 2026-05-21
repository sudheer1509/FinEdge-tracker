const { AppError } = require('../errors/AppError');

// Global error-handling middleware
module.exports = (err, req, res, next) => {
    // Unwrap known operational errors; treat everything else as 500
    const isOperational = err instanceof AppError;
    const status = isOperational ? err.status : 500;
    const message = isOperational ? err.message : 'Internal Server Error';
    // Log full stack for unexpected server errors; warn for known client errors
    if (status >= 500) {
        console.error(`[ERROR] ${req.method} ${req.originalUrl} — ${err.stack}`);
    } else {
        console.warn(`[WARN] ${req.method} ${req.originalUrl} — ${err.message}`);
    }
    res.status(status).json({
        error: {
            message,
            ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
        }
    });
};

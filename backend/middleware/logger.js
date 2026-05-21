// Logging middleware — captures method, URL, status code, and response time
const colors = {
    reset: '\x1b[0m',
    method: { GET: '\x1b[36m', POST: '\x1b[32m', PATCH: '\x1b[33m', DELETE: '\x1b[31m' },
    status: (code) => {
        if (code < 300) return '\x1b[32m';  // green  — 2xx
        if (code < 400) return '\x1b[36m';  // cyan   — 3xx
        if (code < 500) return '\x1b[33m';  // yellow — 4xx
        return '\x1b[31m';                  // red    — 5xx
    }
};

module.exports = (req, res, next) => {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;
        const time = new Date().toISOString().replace('T', ' ').substring(0, 19);
        const method = req.method;
        const methodColor = colors.method[method] || '\x1b[37m';
        const statusColor = colors.status(res.statusCode);
        const r = colors.reset;

        console.log(
            `[${time}] ${methodColor}${method}${r} ${req.originalUrl} | status=${statusColor}${res.statusCode}${r} | ${duration}ms`
        );
    });

    next();
};

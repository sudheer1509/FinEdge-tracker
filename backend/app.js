require('dotenv').config();
const express = require('express');
const cors = require('cors');
const healthRoute = require('./routes/healthRoute');
const usersRoute = require('./routes/usersRoute');
const transactionsRoute = require('./routes/transactionsRoute');
const summaryRoute = require('./routes/summaryRoute');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const { globalLimiter } = require('./middleware/rateLimiter');

const app = express();

const corsOptions = {
    origin: process.env.ALLOWED_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(logger);
app.use(globalLimiter);

app.use('/api/v1/health', healthRoute);
app.use('/api/v1/', usersRoute);
app.use('/api/v1/transactions', transactionsRoute);
app.use('/api/v1/summary', summaryRoute);

app.use(errorHandler);

module.exports = app;
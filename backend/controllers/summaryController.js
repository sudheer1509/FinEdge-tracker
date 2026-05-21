const summaryService = require('../services/summaryService');

const getSummary = async (req, res, next) => {
    try {
        const { month, year } = req.query;
        const summary = await summaryService.getMonthlySummary(
            month ? parseInt(month, 10) : undefined,
            year ? parseInt(year, 10) : undefined
        );
        res.json(summary);
    } catch (err) {
        next(err);
    }
};

// GET /summary/analytics?category=food&startDate=2026-01-01&endDate=2026-04-30
const getAnalytics = async (req, res, next) => {
    try {
        const { category, startDate, endDate } = req.query;
        const data = await summaryService.getAnalytics({ category, startDate, endDate });
        res.json(data);
    } catch (err) {
        next(err);
    }
};

// GET /summary/trends?year=2026
const getMonthlyTrends = async (req, res, next) => {
    try {
        const { year } = req.query;
        const data = await summaryService.getMonthlyTrends(year ? parseInt(year, 10) : undefined);
        res.json(data);
    } catch (err) {
        next(err);
    }
};

module.exports = { getSummary, getAnalytics, getMonthlyTrends };


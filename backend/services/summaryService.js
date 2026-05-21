const Transaction = require('../models/transactionModel');

const getMonthlySummary = async (month, year) => {
    const now = new Date();
    const resolvedYear = year ?? now.getFullYear();
    const resolvedMonth = month != null ? month - 1 : now.getMonth(); // month is 1-based from caller
    const firstDay = new Date(resolvedYear, resolvedMonth, 1);
    const lastDay = new Date(resolvedYear, resolvedMonth + 1, 0, 23, 59, 59, 999);

    const transactions = await Transaction.find({
        date: { $gte: firstDay, $lte: lastDay }
    });

    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    return { income, expense, savings: income - expense };
};

const getAnalytics = async ({ category, startDate, endDate } = {}) => {
    const filter = {};
    if (category) filter.category = category;
    if (startDate || endDate) {
        filter.date = {};
        if (startDate) filter.date.$gte = new Date(startDate);
        if (endDate) {
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            filter.date.$lte = end;
        }
    }

    const transactions = await Transaction.find(filter);

    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    // Breakdown by category
    const byCategory = transactions.reduce((acc, t) => {
        if (!acc[t.category]) acc[t.category] = { income: 0, expense: 0 };
        acc[t.category][t.type] += t.amount;
        return acc;
    }, {});

    return { income, expense, balance: income - expense, byCategory };
};

/**
 * Monthly trends for a given year (defaults to current year).
 * Returns an array of 12 objects, one per month.
 */
const getMonthlyTrends = async (year) => {
    const resolvedYear = year ?? new Date().getFullYear();
    const firstDay = new Date(resolvedYear, 0, 1);
    const lastDay = new Date(resolvedYear, 12, 0, 23, 59, 59, 999);

    const transactions = await Transaction.find({
        date: { $gte: firstDay, $lte: lastDay }
    });

    const months = Array.from({ length: 12 }, (_, i) => ({
        month: i + 1,
        income: 0,
        expense: 0,
        savings: 0,
    }));

    for (const t of transactions) {
        const m = new Date(t.date).getMonth(); // 0-based
        if (t.type === 'income') months[m].income += t.amount;
        else months[m].expense += t.amount;
    }

    for (const m of months) m.savings = m.income - m.expense;

    return { year: resolvedYear, trends: months };
};

module.exports = { getMonthlySummary, getAnalytics, getMonthlyTrends };

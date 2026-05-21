// Transaction validation middleware
module.exports = (req, res, next) => {
    const { type, category, amount } = req.body;

    if (!type || !['income', 'expense'].includes(type)) {
        return res.status(400).json({ error: 'Invalid or missing transaction type. Must be "income" or "expense".' });
    }

    if (!category || typeof category !== 'string' || category.trim() === '') {
        return res.status(400).json({ error: 'Invalid or missing category.' });
    }

    if (typeof amount !== 'number' || amount <= 0) {
        return res.status(400).json({ error: 'Amount must be a positive number.' });
    }
    next();
};

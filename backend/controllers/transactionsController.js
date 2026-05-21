const transactionService = require('../services/transactionService');
const { NotFoundError } = require('../errors/AppError');

// Add income/expense
const addTransaction = async (req, res, next) => {
    try {
        const transaction = await transactionService.createTransaction(req.body);
        res.status(201).json(transaction);
    } catch (err) {
        next(err);
    }
};

// Fetch all transactions
const getAllTransactions = async (req, res, next) => {
    try {
        const transactions = await transactionService.getAllTransactions();
        res.json(transactions);
    } catch (err) {
        next(err);
    }
};

// View single transaction
const getTransactionById = async (req, res, next) => {
    try {
        const transaction = await transactionService.getTransactionById(req.params.id);
        if (!transaction) throw new NotFoundError('Transaction not found');
        res.json(transaction);
    } catch (err) {
        next(err);
    }
};

// Update transaction
const updateTransaction = async (req, res, next) => {
    try {
        const transaction = await transactionService.updateTransactionById(req.params.id, req.body);
        if (!transaction) throw new NotFoundError('Transaction not found');
        res.json(transaction);
    } catch (err) {
        next(err);
    }
};

// Delete transaction
const deleteTransaction = async (req, res, next) => {
    try {
        const transaction = await transactionService.deleteTransactionById(req.params.id);
        if (!transaction) throw new NotFoundError('Transaction not found');
        res.json({ message: 'Transaction deleted' });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    addTransaction,
    getAllTransactions,
    getTransactionById,
    updateTransaction,
    deleteTransaction
};

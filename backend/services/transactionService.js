const Transaction = require('../models/transactionModel');

const createTransaction = async (data) => {
    return await Transaction.create(data);
};

const getAllTransactions = async () => {
    return await Transaction.find();
};

const getTransactionById = async (id) => {
    return await Transaction.findById(id);
};

const updateTransactionById = async (id, data) => {
    return await Transaction.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

const deleteTransactionById = async (id) => {
    return await Transaction.findByIdAndDelete(id);
};

module.exports = {
    createTransaction,
    getAllTransactions,
    getTransactionById,
    updateTransactionById,
    deleteTransactionById
};

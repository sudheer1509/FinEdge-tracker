const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const validateTransaction = require('../middleware/validateTransaction');
const {
    addTransaction,
    getAllTransactions,
    getTransactionById,
    updateTransaction,
    deleteTransaction
} = require('../controllers/transactionsController');

router.use(auth);
router.post('/', validateTransaction, addTransaction);
router.get('/', getAllTransactions);
router.get('/:id', getTransactionById);
router.patch('/:id', updateTransaction);
router.delete('/:id', deleteTransaction);

module.exports = router;

const request = require('supertest');
const app = require('../app');
const transactionService = require('../services/transactionService');
const jwt = require('jsonwebtoken');

// Mock the entire transactionService so no real DB calls are made
jest.mock('../services/transactionService');

// Generate token in beforeAll so dotenv has already loaded JWT_KEY
let authToken;
beforeAll(() => {
    authToken = jwt.sign(
        { id: 'user123', email: 'test@test.com', role: 'user' },
        process.env.JWT_KEY,
        { expiresIn: '1h' }
    );
});

const validBody = { type: 'expense', category: 'Food', amount: 100 };

const mockTransaction = {
    _id: 'txn123',
    type: 'expense',
    category: 'Food',
    amount: 100,
};

describe('Transactions API', () => {

    afterEach(() => {
        jest.clearAllMocks();
    });

    // ─── POST /api/v1/transactions ───────────────────────────────────────────

    describe('POST /api/v1/transactions', () => {
        it('should create a transaction and return 201', async () => {
            transactionService.createTransaction.mockResolvedValue(mockTransaction);

            const res = await request(app)
                .post('/api/v1/transactions')
                .set('Authorization', `Bearer ${authToken}`)
                .send(validBody);

            expect(res.statusCode).toBe(201);
            expect(res.body.category).toBe('Food');
            expect(transactionService.createTransaction).toHaveBeenCalledTimes(1);
        });

        it('should return 400 if type is invalid', async () => {
            const res = await request(app)
                .post('/api/v1/transactions')
                .set('Authorization', `Bearer ${authToken}`)
                .send({ type: 'invalid', category: 'Food', amount: 100 });

            expect(res.statusCode).toBe(400);
        });

        it('should return 400 if amount is missing', async () => {
            const res = await request(app)
                .post('/api/v1/transactions')
                .set('Authorization', `Bearer ${authToken}`)
                .send({ type: 'expense', category: 'Food' });

            expect(res.statusCode).toBe(400);
        });

        it('should return 401 if no auth token provided', async () => {
            const res = await request(app)
                .post('/api/v1/transactions')
                .send(validBody);

            expect(res.statusCode).toBe(401);
        });
    });

    // ─── GET /api/v1/transactions ────────────────────────────────────────────

    describe('GET /api/v1/transactions', () => {
        it('should return all transactions', async () => {
            transactionService.getAllTransactions.mockResolvedValue([mockTransaction]);

            const res = await request(app)
                .get('/api/v1/transactions')
                .set('Authorization', `Bearer ${authToken}`);

            expect(res.statusCode).toBe(200);
            expect(Array.isArray(res.body)).toBe(true);
            expect(res.body).toHaveLength(1);
        });

        it('should return 401 without token', async () => {
            const res = await request(app).get('/api/v1/transactions');
            expect(res.statusCode).toBe(401);
        });
    });

    // ─── GET /api/v1/transactions/:id ────────────────────────────────────────

    describe('GET /api/v1/transactions/:id', () => {
        it('should return a transaction by id', async () => {
            transactionService.getTransactionById.mockResolvedValue(mockTransaction);

            const res = await request(app)
                .get('/api/v1/transactions/txn123')
                .set('Authorization', `Bearer ${authToken}`);

            expect(res.statusCode).toBe(200);
            expect(res.body._id).toBe('txn123');
        });

        it('should return 404 if transaction not found', async () => {
            transactionService.getTransactionById.mockResolvedValue(null);

            const res = await request(app)
                .get('/api/v1/transactions/nonexistent')
                .set('Authorization', `Bearer ${authToken}`);

            expect(res.statusCode).toBe(404);
        });
    });

    // ─── PATCH /api/v1/transactions/:id ──────────────────────────────────────

    describe('PATCH /api/v1/transactions/:id', () => {
        it('should update and return the transaction', async () => {
            const updated = { ...mockTransaction, amount: 200 };
            transactionService.updateTransactionById.mockResolvedValue(updated);

            const res = await request(app)
                .patch('/api/v1/transactions/txn123')
                .set('Authorization', `Bearer ${authToken}`)
                .send({ amount: 200 });

            expect(res.statusCode).toBe(200);
            expect(res.body.amount).toBe(200);
        });

        it('should return 404 if transaction not found', async () => {
            transactionService.updateTransactionById.mockResolvedValue(null);

            const res = await request(app)
                .patch('/api/v1/transactions/nonexistent')
                .set('Authorization', `Bearer ${authToken}`)
                .send({ amount: 200 });

            expect(res.statusCode).toBe(404);
        });
    });

    // ─── DELETE /api/v1/transactions/:id ─────────────────────────────────────

    describe('DELETE /api/v1/transactions/:id', () => {
        it('should delete a transaction and return success message', async () => {
            transactionService.deleteTransactionById.mockResolvedValue(mockTransaction);

            const res = await request(app)
                .delete('/api/v1/transactions/txn123')
                .set('Authorization', `Bearer ${authToken}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.message).toBe('Transaction deleted');
        });

        it('should return 404 if transaction not found', async () => {
            transactionService.deleteTransactionById.mockResolvedValue(null);

            const res = await request(app)
                .delete('/api/v1/transactions/nonexistent')
                .set('Authorization', `Bearer ${authToken}`);

            expect(res.statusCode).toBe(404);
        });
    });
});

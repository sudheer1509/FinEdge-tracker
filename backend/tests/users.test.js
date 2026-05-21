const request = require('supertest');
const app = require('../app');
const userService = require('../services/userService');
const { NotFoundError, UnauthorizedError } = require('../errors/AppError');

// Mock the entire userService so no real DB calls are made
jest.mock('../services/userService');

describe('Users API', () => {

    afterEach(() => {
        jest.clearAllMocks();
    });

    // ─── POST /api/v1/register ───────────────────────────────────────────────

    describe('POST /api/v1/register', () => {
        it('should register a new user and return 201', async () => {
            const mockUser = {
                _id: 'user123',
                name: 'John Doe',
                email: 'john@example.com',
                role: 'user',
            };
            userService.registerUser.mockResolvedValue(mockUser);

            const res = await request(app)
                .post('/api/v1/register')
                .send({ name: 'John Doe', email: 'john@example.com', password: 'secret123' });

            expect(res.statusCode).toBe(201);
            expect(res.body.email).toBe('john@example.com');
            expect(userService.registerUser).toHaveBeenCalledTimes(1);
        });

        it('should return 500 if registration fails', async () => {
            userService.registerUser.mockRejectedValue(new Error('DB error'));

            const res = await request(app)
                .post('/api/v1/register')
                .send({ name: 'John Doe', email: 'john@example.com', password: 'secret123' });

            expect(res.statusCode).toBe(500);
        });
    });

    // ─── POST /api/v1/login ──────────────────────────────────────────────────

    describe('POST /api/v1/login', () => {
        it('should return a JWT token on valid credentials', async () => {
            userService.loginUser.mockResolvedValue({ token: 'mock.jwt.token' });

            const res = await request(app)
                .post('/api/v1/login')
                .send({ email: 'john@example.com', password: 'secret123' });

            expect(res.statusCode).toBe(200);
            expect(res.body).toHaveProperty('token');
            expect(res.body.token).toBe('mock.jwt.token');
        });

        it('should return 404 if user is not found', async () => {
            userService.loginUser.mockRejectedValue(new NotFoundError('User not found'));

            const res = await request(app)
                .post('/api/v1/login')
                .send({ email: 'unknown@example.com', password: 'wrong' });

            expect(res.statusCode).toBe(404);
        });

        it('should return 401 on invalid password', async () => {
            userService.loginUser.mockRejectedValue(new UnauthorizedError('Invalid password'));

            const res = await request(app)
                .post('/api/v1/login')
                .send({ email: 'john@example.com', password: 'wrongpass' });

            expect(res.statusCode).toBe(401);
        });
    });

    // ─── POST /api/v1/logout ─────────────────────────────────────────────────

    describe('POST /api/v1/logout', () => {
        it('should return 200 with logout message', async () => {
            const res = await request(app).post('/api/v1/logout');

            expect(res.statusCode).toBe(200);
            expect(res.body.message).toBe('Logged out successfully');
        });
    });
});

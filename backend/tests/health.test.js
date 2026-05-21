const request = require('supertest');
const app = require('../app');

describe('Health API', () => {
    describe('GET /api/v1/health', () => {
        it('should return 200 with status ok', async () => {
            const res = await request(app).get('/api/v1/health');
            expect(res.statusCode).toBe(200);
        });
    });
});

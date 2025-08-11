import app from '#src/app.js';
import request from 'supertest';
import { describe, it, expect } from 'vitest';

describe('GET /', () => {
    it('should return Hello world', async () => {
        const res = await request(app).get('/');
        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({ message: 'Hello World!' });
    });
});
import request from "supertest";
import app from "#src/app.js";
import { describe, it, expect, afterAll } from 'vitest';
import fs from 'fs';

describe('GET /world', () => {

    afterAll(async () => {
        fs.rmSync('data/world', { recursive: true, force: true });
    });

    it('should post to /world', async () => {
        const res = await request(app).post('/world').send({
            _id: 'frodo-baggins',
            name: 'Frodo',
            surname: 'Baggins',
            age: 33,
        });

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({
            _id: expect.any(String),
            path: expect.any(String),
        });
        expect(res.body._id).toBe('frodo-baggins');
        expect(res.body.path.includes('data/world/frodo-baggins.json')).toBe(true);
    });

    it('should get from /world', async () => {
        const res = await request(app).get('/world');
        expect(res.statusCode).toBe(200);
        expect(res.body.items instanceof Array).toBe(true);
        expect(res.body.items.length).toBe(1);
        expect(res.body.items[0]._id).toBe('frodo-baggins');
        expect(res.body.items[0].name).toBe('Frodo');
        expect(res.body.items[0].surname).toBe('Baggins');
        expect(res.body.items[0].age).toBe(33);
    });

    it('should get from /world/:fileId', async () => {
        const res = await request(app).get('/world/frodo-baggins');
        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({
            item: {
                _id: 'frodo-baggins',
                name: 'Frodo',
                surname: 'Baggins',
                age: 33,
                stats: expect.any(Object),
            }
        });
    });

    it('should put to /world/:fileId', async () => {
        const res = await request(app).put('/world/frodo-baggins').send({
            name: 'Bilbo',
            surname: 'Baggins',
            age: 112,
        });
        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({
            _id: 'frodo-baggins',
            path: expect.any(String),
        });

        const res2 = await request(app).get('/world/frodo-baggins');
        expect(res2.statusCode).toBe(200);
        expect(res2.body.item.name).toBe('Bilbo');
        expect(res2.body.item.age).toBe(112);
    });

    it('should delete from /world/:fileId', async () => {
        const res = await request(app).delete('/world/frodo-baggins');
        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({
            deleted: true,
            _id: 'frodo-baggins',
        });

        const res2 = await request(app).get('/world/frodo-baggins');
        expect(res2.body.error.code).toBe('ENOENT');
    });
});
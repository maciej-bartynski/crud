import JSONStoragePackage from "@bartek01001/json-storage";
import { Router } from "express";

const helloRouter = Router();

const jsonStorage = JSONStoragePackage.getInstance({ directory: 'data' });
const connection = await jsonStorage.connect({ directory: 'hello' });

helloRouter.get('/', async (req, res) => {
    try {
        const allHellos = await connection.filter({
            limit: 10,
            offset: 0,
        });
        res.json({ items: allHellos })
    } catch (e) {
        res.status(500).json({ error: e })
    }
});

helloRouter.get('/:fileId', async (req, res) => {
    try {
        const { fileId } = req.params;
        const file = await connection.read(fileId);
        res.json({ item: file });
    } catch (e) {
        res.status(500).json({ error: e })
    }
});

helloRouter.post('/', async (req, res) => {
    try {
        const { name, surname, age, _id } = req.body;
        const { _id: id, path } = await connection.create({
            _id,
            name,
            surname,
            age,
        });
        res.json({
            _id: id,
            path,
        });
    } catch (e) {
        res.status(500).json({ error: e })
    }
});

helloRouter.put('/:fileId', async (req, res) => {
    try {
        const { fileId } = req.params;
        const { name, surname, age } = req.body;
        const { _id, path } = await connection.update(fileId, {
            name,
            surname,
            age,
        });
        res.json({
            _id,
            path,
        });
    } catch (e) {
        res.status(500).json({ error: e })
    }
});

helloRouter.delete('/:fileId', async (req, res) => {
    try {
        const { fileId } = req.params;
        await connection.delete(fileId);
        res.json({
            deleted: true,
            _id: fileId,
        });
    } catch (e) {
        res.status(500).json({ error: e })
    }
});

export default helloRouter;
import JSONStoragePackage from "@bartek01001/json-storage";
import { Router } from "express";

const worldRouter = Router();

const jsonStorage = JSONStoragePackage.getInstance({ directory: 'data' });
const connection = await jsonStorage.connect({ directory: 'world' });

worldRouter.get('/', async (req, res) => {
    try {
        const allWorlds = await connection.filter({
            limit: 10,
            offset: 0,
        });
        res.json({ items: allWorlds })
    } catch (e) {
        res.status(500).json({ error: e })
    }
});

worldRouter.get('/:fileId', async (req, res) => {
    try {
        const { fileId } = req.params;
        const file = await connection.read(fileId);
        res.json({ item: file });
    } catch (e) {
        res.status(500).json({ error: e })
    }
});

worldRouter.post('/', async (req, res) => {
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

worldRouter.put('/:fileId', async (req, res) => {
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

worldRouter.delete('/:fileId', async (req, res) => {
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

export default worldRouter;
import JSONStoragePackage from "@bartek01001/json-storage";
import { Router, Request, Response } from "express";
import { CRUDPathConfig, CRUDResponse, CRUDDeleteResponse, CRUDListResponse, CRUDItemResponse } from "./types.js";

export class CRUDRouterFactory {
    private static async createCRUDRouter(config: CRUDPathConfig): Promise<Router> {
        const router = Router();
        const jsonStorage = JSONStoragePackage.getInstance({ directory: config.dataDirectory || 'data' });

        const connection = await jsonStorage.connect({ directory: config.path });

        router.get('/', async (req: Request, res: Response) => {
            try {
                const allItems = await connection.filter({
                    limit: 10,
                    offset: 0,
                });
                res.json({ items: allItems } as CRUDListResponse<any>);
            } catch (e) {
                res.status(500).json({ error: e });
            }
        });

        router.get('/:fileId', async (req: Request, res: Response) => {
            try {
                const { fileId } = req.params;
                const file = await connection.read(fileId);
                res.json({ item: file } as CRUDItemResponse<any>);
            } catch (e) {
                res.status(500).json({ error: e });
            }
        });

        router.post('/', async (req: Request, res: Response) => {
            try {
                const { _id, ...data } = req.body;
                const { _id: id, path } = await connection.create({
                    _id,
                    ...data,
                });
                res.json({
                    _id: id,
                    path,
                } as CRUDResponse);
            } catch (e) {
                res.status(500).json({ error: e });
            }
        });

        router.put('/:fileId', async (req: Request, res: Response) => {
            try {
                const { fileId } = req.params;
                const updateData = req.body;

                const { _id, path } = await connection.update(fileId, updateData);

                res.json({
                    _id,
                    path,
                } as CRUDResponse);
            } catch (e) {
                console.error('PUT request - error:', e);
                res.status(500).json({ error: e });
            }
        });

        router.delete('/:fileId', async (req: Request, res: Response) => {
            try {
                const { fileId } = req.params;
                await connection.delete(fileId);
                res.json({
                    deleted: true,
                    _id: fileId,
                } as CRUDDeleteResponse);
            } catch (e) {
                res.status(500).json({ error: e });
            }
        });

        return router;
    }

    static async generateRouter(config: CRUDPathConfig): Promise<Router> {
        return await this.createCRUDRouter(config);
    }
}

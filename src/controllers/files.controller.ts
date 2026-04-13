import { Request, Response } from "express";
import { FileService } from "../services/files.Service";
import { FileRepository } from "../Repository/fileRepository";
import { File } from "../types/File";

export class FilesController {
    private fileService: FileService;

    constructor() {
        this.fileService = new FileService(new FileRepository());
    }

    async uploadFile(req: Request, res: Response) {
        try {
            const file: File = req.file;
            const uploadedFile = await this.fileService.uploadFile(file);
            res.status(201).json(uploadedFile);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async getFile(req: Request, res: Response) {
        try {
            const fileId: string = req.params.id;
            const file = await this.fileService.getFile(fileId);
            if (!file) {
                res.status(404).json({ error: "File not found" });
            } else {
                res.status(200).json(file);
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async deleteFile(req: Request, res: Response) {
        try {
            const fileId: string = req.params.id;
            await this.fileService.deleteFile(fileId);
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

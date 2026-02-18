import type { Request, Response } from "express";
import { CustomError } from "../errors/custom.errors";
import { PhotoService } from "../services/photo.service";
import { CreatePhotoDto } from "../dtos/photo.dto";

const photoService = new PhotoService();

export class PhotoController {
    static addPhoto = async (req: Request, res: Response) => {
        try {
            const dto: CreatePhotoDto = req.body;
            const result = await photoService.addPhoto(dto);
            res.status(201).json(result);
        } catch (error) {
            if (error instanceof CustomError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            console.error("[PhotoController.addPhoto]", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    };

    static deletePhoto = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const result = await photoService.deletePhoto(id);
            res.status(200).json(result);
        } catch (error) {
            if (error instanceof CustomError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            console.error("[PhotoController.deletePhoto]", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    };
}

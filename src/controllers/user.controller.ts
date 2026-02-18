import type { Request, Response } from "express";
import { CustomError } from "../errors/custom.errors";
import { UserService } from "../services/user.service";
import { CreateUserDto, UpdateUserDto } from "../dtos/user.dto";

const userService = new UserService();

export class UserController {
    static getAll = async (_req: Request, res: Response) => {
        try {
            const users = await userService.getAll();
            res.status(200).json(users);
        } catch (error) {
            if (error instanceof CustomError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            console.error("[UserController.getAll]", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    };

    static getById = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const user = await userService.getById(id);
            res.status(200).json(user);
        } catch (error) {
            if (error instanceof CustomError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            console.error("[UserController.getById]", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    };

    static create = async (req: Request, res: Response) => {
        try {
            const dto: CreateUserDto = req.body;
            const result = await userService.create(dto);
            res.status(201).json(result);
        } catch (error) {
            if (error instanceof CustomError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            console.error("[UserController.create]", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    };

    static update = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const dto: UpdateUserDto = req.body;
            const result = await userService.update(id, dto);
            res.status(200).json(result);
        } catch (error) {
            if (error instanceof CustomError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            console.error("[UserController.update]", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    };

    static toggleActive = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const result = await userService.toggleActive(id);
            res.status(200).json(result);
        } catch (error) {
            if (error instanceof CustomError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            console.error("[UserController.toggleActive]", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    };
}

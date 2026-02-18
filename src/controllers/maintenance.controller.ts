import type { Request, Response } from "express";
import { CustomError } from "../errors/custom.errors";
import { MaintenanceService } from "../services/maintenance.service";
import { CreateMaintenanceDto, UpdateMaintenanceDto, MaintenanceFiltersDto } from "../dtos/maintenance.dto";

const maintenanceService = new MaintenanceService();

export class MaintenanceController {
    static getAll = async (req: Request, res: Response) => {
        try {
            const filters: MaintenanceFiltersDto = req.query as MaintenanceFiltersDto;
            const result = await maintenanceService.getAll(filters);
            res.status(200).json(result);
        } catch (error) {
            if (error instanceof CustomError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            console.error("[MaintenanceController.getAll]", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    };

    static getById = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const result = await maintenanceService.getById(id);
            res.status(200).json(result);
        } catch (error) {
            if (error instanceof CustomError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            console.error("[MaintenanceController.getById]", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    };

    static create = async (req: Request, res: Response) => {
        try {
            const dto: CreateMaintenanceDto = req.body;
            const userId = req.user!.id;
            const result = await maintenanceService.create(dto, userId);
            res.status(201).json(result);
        } catch (error) {
            if (error instanceof CustomError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            console.error("[MaintenanceController.create]", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    };

    static update = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const dto: UpdateMaintenanceDto = req.body;
            const result = await maintenanceService.update(id, dto);
            res.status(200).json(result);
        } catch (error) {
            if (error instanceof CustomError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            console.error("[MaintenanceController.update]", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    };

    static cancel = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const result = await maintenanceService.cancel(id);
            res.status(200).json(result);
        } catch (error) {
            if (error instanceof CustomError) {
                res.status(error.statusCode).json({ error: error.message });
                return;
            }
            console.error("[MaintenanceController.cancel]", error);
            res.status(500).json({ error: "Error interno del servidor" });
        }
    };
}

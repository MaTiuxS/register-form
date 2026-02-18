import { Prisma } from "@prisma/client";
import { prisma } from "../config/db";
import { CustomError } from "../errors/custom.errors";
import {
    CreateMaintenanceDto,
    MaintenanceFiltersDto,
    UpdateMaintenanceDto,
} from "../dtos/maintenance.dto";

export class MaintenanceService {
    /**
     * Generates a unique internal code: MNT-YYYYMMDD-NNN
     */
    private async generateInternalCode(): Promise<string> {
        const today = new Date();
        const datePart = today.toISOString().slice(0, 10).replace(/-/g, "");

        const count = await prisma.maintenance.count({
            where: {
                entryDate: {
                    gte: new Date(today.getFullYear(), today.getMonth(), today.getDate()),
                    lt: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1),
                },
            },
        });

        const seq = String(count + 1).padStart(3, "0");
        return `MNT-${datePart}-${seq}`;
    }

    async getAll(filters: MaintenanceFiltersDto) {
        const { status, branch, dateFrom, dateTo } = filters;

        return prisma.maintenance.findMany({
            where: {
                ...(status && { status }),
                ...(branch && { branch: { contains: branch } }),
                ...(dateFrom || dateTo
                    ? {
                        entryDate: {
                            ...(dateFrom && { gte: new Date(dateFrom) }),
                            ...(dateTo && { lte: new Date(dateTo) }),
                        },
                    }
                    : {}),
            },
            select: {
                id: true,
                internalCode: true,
                status: true,
                entryDate: true,
                exitDate: true,
                responsible: true,
                ci: true,
                branch: true,
                equipmentType: true,
                brandModel: true,
                serialNumber: true,
                description: true,
                user: { select: { id: true, name: true } },
            },
            orderBy: { entryDate: "desc" },
        });
    }

    async getById(id: number) {
        const maintenance = await prisma.maintenance.findUnique({
            where: { id },
            include: {
                user: { select: { id: true, name: true, email: true } },
                photos: { orderBy: { createdAt: "asc" } },
            },
        });

        if (!maintenance) throw new CustomError("Mantenimiento no encontrado", 404);
        return maintenance;
    }

    async create(dto: CreateMaintenanceDto, userId: number) {
        const internalCode = await this.generateInternalCode();

        const maintenance = await prisma.maintenance.create({
            data: {
                internalCode,
                responsible: dto.responsible,
                ci: dto.ci,
                branch: dto.branch,
                phone: dto.phone,
                assetCode: dto.assetCode,
                equipmentType: dto.equipmentType,
                brandModel: dto.brandModel,
                serialNumber: dto.serialNumber,
                description: dto.description,
                entryNotes: dto.entryNotes,
                clientSignatureInUrl: dto.clientSignatureInUrl,
                techSignatureInUrl: dto.techSignatureInUrl,
                specifications: dto.specifications
                    ? (dto.specifications as Prisma.InputJsonValue)
                    : undefined,
                userId,
            },
            include: {
                user: { select: { id: true, name: true } },
            },
        });

        return { message: "Mantenimiento creado correctamente", data: maintenance };
    }

    async update(id: number, dto: UpdateMaintenanceDto) {
        await this.getById(id); // throws 404 if not found

        const maintenance = await prisma.maintenance.update({
            where: { id },
            data: {
                ...(dto.status && { status: dto.status }),
                ...(dto.exitDate && { exitDate: new Date(dto.exitDate) }),
                ...(dto.techDiagnosis !== undefined && { techDiagnosis: dto.techDiagnosis }),
                ...(dto.specifications !== undefined && {
                    specifications: dto.specifications as Prisma.InputJsonValue,
                }),
                ...(dto.exitNotes !== undefined && { exitNotes: dto.exitNotes }),
                ...(dto.clientSignatureOutUrl !== undefined && {
                    clientSignatureOutUrl: dto.clientSignatureOutUrl,
                }),
                ...(dto.techSignatureOutUrl !== undefined && {
                    techSignatureOutUrl: dto.techSignatureOutUrl,
                }),
            },
        });

        return { message: "Mantenimiento actualizado correctamente", data: maintenance };
    }

    async cancel(id: number) {
        const maintenance = await this.getById(id);

        if (maintenance.status === "ENTREGADO") {
            throw new CustomError("No se puede anular un mantenimiento ya entregado", 400);
        }

        const updated = await prisma.maintenance.update({
            where: { id },
            data: { status: "ANULADO" },
            select: { id: true, internalCode: true, status: true },
        });

        return { message: "Mantenimiento anulado correctamente", data: updated };
    }
}

import { Prisma } from "@prisma/client";
import { prisma } from "../config/db";
import { CustomError } from "../errors/custom.errors";
import { CreatePhotoDto } from "../dtos/photo.dto";


export class PhotoService {
    async addPhoto(dto: CreatePhotoDto) {
        // Verify maintenance exists
        const maintenance = await prisma.maintenance.findUnique({
            where: { id: dto.maintenanceId },
        });

        if (!maintenance) throw new CustomError("Mantenimiento no encontrado", 404);

        if (maintenance.status === "ANULADO") {
            throw new CustomError("No se pueden agregar fotos a un mantenimiento anulado", 400);
        }

        const photo = await prisma.photo.create({
            data: {
                url: dto.url,
                phase: dto.phase,
                annotations: dto.annotations
                    ? (dto.annotations as Prisma.InputJsonValue)
                    : undefined,
                maintenanceId: dto.maintenanceId,
            },
        });


        return { message: "Foto agregada correctamente", data: photo };
    }

    async deletePhoto(id: number) {
        const photo = await prisma.photo.findUnique({ where: { id } });
        if (!photo) throw new CustomError("Foto no encontrada", 404);

        await prisma.photo.delete({ where: { id } });
        return { message: "Foto eliminada correctamente" };
    }
}

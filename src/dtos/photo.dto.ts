import { PhotoPhase } from "@prisma/client";

export interface CreatePhotoDto {
    url: string;
    phase: PhotoPhase;
    annotations?: Record<string, unknown>;
    maintenanceId: number;
}

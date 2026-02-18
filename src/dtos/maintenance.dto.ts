import { MaintenanceStatus } from "@prisma/client";

export interface CreateMaintenanceDto {
    // Client info
    responsible: string;
    ci: string;
    branch: string;
    phone?: string;

    // Equipment info
    assetCode?: string;
    equipmentType: string;
    brandModel: string;
    serialNumber: string;
    description: string;

    // Entry
    entryNotes?: string;
    clientSignatureInUrl?: string;
    techSignatureInUrl?: string;

    // Specs
    specifications?: Record<string, unknown>;
}

export interface UpdateMaintenanceDto {
    status?: MaintenanceStatus;
    exitDate?: string;

    // Diagnosis & repair
    techDiagnosis?: string;
    specifications?: Record<string, unknown>;

    // Exit
    exitNotes?: string;
    clientSignatureOutUrl?: string;
    techSignatureOutUrl?: string;
}

export interface MaintenanceFiltersDto {
    status?: MaintenanceStatus;
    branch?: string;
    dateFrom?: string;
    dateTo?: string;
}

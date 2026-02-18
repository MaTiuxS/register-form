import { UserRole } from "@prisma/client";

export interface CreateUserDto {
    name: string;
    email: string;
    password: string;
    role: UserRole;
}

export interface UpdateUserDto {
    name?: string;
    email?: string;
    isActive?: boolean;
}

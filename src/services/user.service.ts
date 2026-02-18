import { prisma } from "../config/db";
import { CustomError } from "../errors/custom.errors";
import { hashPassword } from "../utils/auth";
import { CreateUserDto, UpdateUserDto } from "../dtos/user.dto";

export class UserService {
    async getAll() {
        return prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isActive: true,
                createdAt: true,
            },
            orderBy: { createdAt: "desc" },
        });
    }

    async getById(id: number) {
        const user = await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isActive: true,
                createdAt: true,
                updatedAt: true,
            },
        });

        if (!user) throw new CustomError("Usuario no encontrado", 404);
        return user;
    }

    async create(dto: CreateUserDto) {
        const { name, email, password, role } = dto;

        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing) throw new CustomError("El correo electrónico ya está en uso", 409);

        const hashedPassword = await hashPassword(password);

        const user = await prisma.user.create({
            data: { name, email, password: hashedPassword, role },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isActive: true,
                createdAt: true,
            },
        });

        return { message: "Usuario creado correctamente", data: user };
    }

    async update(id: number, dto: UpdateUserDto) {
        await this.getById(id); // throws 404 if not found

        if (dto.email) {
            const existing = await prisma.user.findFirst({
                where: { email: dto.email, NOT: { id } },
            });
            if (existing) throw new CustomError("El correo electrónico ya está en uso", 409);
        }

        const user = await prisma.user.update({
            where: { id },
            data: dto,
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isActive: true,
                updatedAt: true,
            },
        });

        return { message: "Usuario actualizado correctamente", data: user };
    }

    async toggleActive(id: number) {
        const user = await this.getById(id);

        const updated = await prisma.user.update({
            where: { id },
            data: { isActive: !user.isActive },
            select: { id: true, name: true, isActive: true },
        });

        return {
            message: `Usuario ${updated.isActive ? "activado" : "desactivado"} correctamente`,
            data: updated,
        };
    }
}

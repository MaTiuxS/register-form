-- CreateTable
CREATE TABLE `usuarios` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `rol` ENUM('ADMIN', 'TECNICO') NOT NULL DEFAULT 'TECNICO',
    `activo` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `usuarios_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mantenimientos` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `codigoInterno` VARCHAR(20) NOT NULL,
    `estado` ENUM('RECIBIDO', 'EN_DIAGNOSTICO', 'EN_ESPERA_REPUESTO', 'FINALIZADO', 'ENTREGADO', 'ANULADO') NOT NULL DEFAULT 'RECIBIDO',
    `fechaIngreso` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `fechaSalida` DATETIME(3) NULL,
    `updatedAt` DATETIME(3) NOT NULL,
    `responsable` VARCHAR(150) NOT NULL,
    `ci` VARCHAR(20) NOT NULL,
    `sucursal` VARCHAR(50) NOT NULL,
    `telefono` VARCHAR(20) NULL,
    `codigoActivo` VARCHAR(50) NULL,
    `tipoEquipo` VARCHAR(50) NOT NULL,
    `marcaModelo` VARCHAR(100) NOT NULL,
    `nSerie` VARCHAR(100) NOT NULL,
    `descripcion` VARCHAR(255) NOT NULL,
    `obsIngreso` TEXT NULL,
    `firmaClienteInUrl` VARCHAR(255) NULL,
    `firmaTecnicoInUrl` VARCHAR(255) NULL,
    `especificaciones` JSON NULL,
    `diagnosticoTecnico` TEXT NULL,
    `obsSalida` TEXT NULL,
    `firmaClienteOutUrl` VARCHAR(255) NULL,
    `firmaTecnicoOutUrl` VARCHAR(255) NULL,
    `usuarioId` INTEGER NOT NULL,

    UNIQUE INDEX `mantenimientos_codigoInterno_key`(`codigoInterno`),
    INDEX `mantenimientos_nSerie_idx`(`nSerie`),
    INDEX `mantenimientos_fechaIngreso_idx`(`fechaIngreso`),
    INDEX `mantenimientos_estado_idx`(`estado`),
    INDEX `mantenimientos_sucursal_idx`(`sucursal`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fotos` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `url` VARCHAR(500) NOT NULL,
    `fase` ENUM('INGRESO', 'PROCESO', 'SALIDA') NOT NULL,
    `anotaciones` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `mantenimientoId` INTEGER NOT NULL,

    INDEX `fotos_mantenimientoId_idx`(`mantenimientoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `mantenimientos` ADD CONSTRAINT `mantenimientos_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fotos` ADD CONSTRAINT `fotos_mantenimientoId_fkey` FOREIGN KEY (`mantenimientoId`) REFERENCES `mantenimientos`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

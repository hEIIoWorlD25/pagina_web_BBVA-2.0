-- =====================================================
-- SCRIPT SQL PARA CREAR BASE DE DATOS BBVA BANCO
-- Base de Datos: BancoDB
-- =====================================================

-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS BancoDB;
USE BancoDB;

-- =====================================================
-- TABLA: usuarios (para Login)
-- =====================================================
CREATE TABLE usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    tipo_documento VARCHAR(50) NOT NULL,
    numero_documento VARCHAR(20) UNIQUE NOT NULL,
    contraseña VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT TRUE,
    INDEX idx_numero_documento (numero_documento)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLA: afiliaciones (para Registro de Afiliación)
-- =====================================================
CREATE TABLE afiliaciones (
    id INT PRIMARY KEY AUTO_INCREMENT,
    tipo_documento VARCHAR(50) NOT NULL,
    numero_documento VARCHAR(20) NOT NULL,
    nombre_completo VARCHAR(150) NOT NULL,
    tipo_cuenta VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    contraseña VARCHAR(255) NOT NULL,
    acepta_terminos BOOLEAN DEFAULT FALSE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estado VARCHAR(50) DEFAULT 'pendiente', -- pendiente, aprobado, rechazado
    INDEX idx_numero_documento (numero_documento),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLA: cuentas (Información de Cuentas del Usuario)
-- =====================================================
CREATE TABLE cuentas (
    id INT PRIMARY KEY AUTO_INCREMENT,
    usuario_id INT NOT NULL,
    tipo_cuenta VARCHAR(100) NOT NULL,
    numero_cuenta VARCHAR(50) UNIQUE NOT NULL,
    saldo_contable DECIMAL(15, 2) DEFAULT 0.00,
    saldo_disponible DECIMAL(15, 2) DEFAULT 0.00,
    estado VARCHAR(50) DEFAULT 'activa',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    INDEX idx_usuario_id (usuario_id),
    INDEX idx_numero_cuenta (numero_cuenta)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLA: transacciones (Registro de Movimientos)
-- =====================================================
CREATE TABLE transacciones (
    id INT PRIMARY KEY AUTO_INCREMENT,
    cuenta_id INT NOT NULL,
    tipo_transaccion VARCHAR(100) NOT NULL,
    monto DECIMAL(15, 2) NOT NULL,
    descripcion VARCHAR(255),
    fecha_transaccion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cuenta_id) REFERENCES cuentas(id) ON DELETE CASCADE,
    INDEX idx_cuenta_id (cuenta_id),
    INDEX idx_fecha_transaccion (fecha_transaccion)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- DATOS DE EJEMPLO (Opcional)
-- =====================================================

-- Usuario de ejemplo (DNI: 12345678, Password: 123456789)
INSERT INTO usuarios (tipo_documento, numero_documento, contraseña) 
VALUES ('DNI', '12345678', '$2b$10$9L7L9L7L9L7L9L7L9L7L9'); -- Hash bcrypt de ejemplo

-- Afiliación de ejemplo
INSERT INTO afiliaciones (tipo_documento, numero_documento, nombre_completo, tipo_cuenta, email, telefono, contraseña, acepta_terminos, estado)
VALUES ('DNI', '87654321', 'Juan Pérez García', 'CORRIENTE', 'juan.perez@example.com', '912345678', '$2b$10$9L7L9L7L9L7L9L7L9L7L9', TRUE, 'aprobado');

-- Cuentas de ejemplo
INSERT INTO cuentas (usuario_id, tipo_cuenta, numero_cuenta, saldo_contable, saldo_disponible, estado)
VALUES 
    (1, 'Cuenta Corriente', '0011-0579-0242528408', 0.00, 0.00, 'activa'),
    (1, 'Cuenta Digital', '0011-0814-0268395933', 494.71, 361.21, 'activa');

-- =====================================================
-- VERIFICAR LA ESTRUCTURA CREADA
-- =====================================================
-- SELECT * FROM usuarios;
-- SELECT * FROM afiliaciones;
-- SELECT * FROM cuentas;
-- SELECT * FROM transacciones;

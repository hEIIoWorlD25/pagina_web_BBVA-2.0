import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

const {
  DB_HOST,
  DB_PORT,
  DB_USER,
  DB_PASSWORD,
  DB_NAME
} = process.env

export const createDatabaseIfNeeded = async () => {
  const connection = await mysql.createConnection({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD
  })

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`)
  await connection.query(`USE \`${DB_NAME}\``)

  await connection.query(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INT PRIMARY KEY AUTO_INCREMENT,
      tipo_documento VARCHAR(50) NOT NULL,
      numero_documento VARCHAR(20) UNIQUE NOT NULL,
      contraseña VARCHAR(255) NOT NULL,
      fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      activo BOOLEAN DEFAULT TRUE,
      INDEX idx_numero_documento (numero_documento)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `)

  await connection.query(`
    CREATE TABLE IF NOT EXISTS afiliaciones (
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
      estado VARCHAR(50) DEFAULT 'pendiente',
      INDEX idx_numero_documento (numero_documento),
      INDEX idx_email (email)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `)

  await connection.query(`
    CREATE TABLE IF NOT EXISTS cuentas (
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
  `)

  await connection.query(`
    CREATE TABLE IF NOT EXISTS transacciones (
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
  `)

  await connection.end()
}

const pool = mysql.createPool({
  host: DB_HOST,
  port: DB_PORT,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
})

export default pool;

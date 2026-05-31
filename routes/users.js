import express from 'express'
import jwt from 'jsonwebtoken'
import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

const router = express.Router()

// Crear pool de conexiones
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
})

// Middleware para verificar token
const verificarToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Token requerido' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Token inválido', details: error.message });
  }
};

// GET: Obtener cuentas del usuario
router.get('/cuentas', verificarToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [cuentas] = await connection.query(
      'SELECT * FROM cuentas WHERE usuario_id = ? ORDER BY fecha_creacion DESC',
      [req.usuario.id]
    );
    connection.release();

    res.json({
      success: true,
      total: cuentas.length,
      cuentas
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      error: 'Error al obtener cuentas',
      details: error.message
    });
  }
});

// GET: Obtener detalles de una cuenta
router.get('/cuentas/:cuenta_id', verificarToken, async (req, res) => {
  try {
    const { cuenta_id } = req.params;

    const connection = await pool.getConnection();
    const [cuentas] = await connection.query(
      'SELECT * FROM cuentas WHERE id = ? AND usuario_id = ?',
      [cuenta_id, req.usuario.id]
    );

    if (cuentas.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Cuenta no encontrada' });
    }

    // Obtener transacciones de la cuenta
    const [transacciones] = await connection.query(
      'SELECT * FROM transacciones WHERE cuenta_id = ? ORDER BY fecha_transaccion DESC LIMIT 10',
      [cuenta_id]
    );

    connection.release();

    res.json({
      success: true,
      cuenta: cuentas[0],
      transacciones
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      error: 'Error al obtener detalles de cuenta',
      details: error.message
    });
  }
});

// GET: Obtener perfil del usuario
router.get('/perfil', verificarToken, async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [usuarios] = await connection.query(
      'SELECT id, tipo_documento, numero_documento FROM usuarios WHERE id = ?',
      [req.usuario.id]
    );

    if (usuarios.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    const usuario = usuarios[0];

    // Obtener cuentas del usuario
    const [cuentas] = await connection.query(
      'SELECT id, numero_cuenta, tipo_cuenta, saldo_disponible FROM cuentas WHERE usuario_id = ?',
      [req.usuario.id]
    );

    connection.release();

    res.json({
      success: true,
      usuario: {
        ...usuario,
        cuentas
      }
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      error: 'Error al obtener perfil',
      details: error.message
    });
  }
});

// POST: Crear transacción
router.post('/transacciones', verificarToken, async (req, res) => {
  try {
    const { cuenta_id, tipo_transaccion, monto, descripcion } = req.body;

    if (!cuenta_id || !tipo_transaccion || !monto) {
      return res.status(400).json({
        error: 'Campos requeridos: cuenta_id, tipo_transaccion, monto'
      });
    }

    const connection = await pool.getConnection();

    // Verificar que la cuenta pertenece al usuario
    const [cuentas] = await connection.query(
      'SELECT * FROM cuentas WHERE id = ? AND usuario_id = ?',
      [cuenta_id, req.usuario.id]
    );

    if (cuentas.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Cuenta no encontrada' });
    }

    // Insertar transacción
    const [resultado] = await connection.query(
      'INSERT INTO transacciones (cuenta_id, tipo_transaccion, monto, descripcion) VALUES (?, ?, ?, ?)',
      [cuenta_id, tipo_transaccion, monto, descripcion || null]
    );

    connection.release();

    res.status(201).json({
      success: true,
      message: 'Transacción registrada',
      transaccion_id: resultado.insertId
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      error: 'Error al registrar transacción',
      details: error.message
    });
  }
});

export default router

import express from 'express'
import bcryptjs from 'bcryptjs'
import jwt from 'jsonwebtoken'
import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

const router = express.Router()
const bcrypt = bcryptjs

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

// Generar JWT
const generateToken = (id, tipo_documento, numero_documento) => {
  return jwt.sign(
    { id, tipo_documento, numero_documento },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

// POST: Login
router.post('/login', async (req, res) => {
  try {
    const { tipo_documento, numero_documento, contraseña } = req.body;

    // Validación
    if (!tipo_documento || !numero_documento || !contraseña) {
      return res.status(400).json({ 
        error: 'Faltan campos requeridos' 
      });
    }

    const connection = await pool.getConnection();

    // Buscar usuario
    const [usuarios] = await connection.query(
      'SELECT * FROM usuarios WHERE tipo_documento = ? AND numero_documento = ?',
      [tipo_documento, numero_documento]
    );

    if (usuarios.length === 0) {
      connection.release();
      return res.status(401).json({ 
        error: 'Documento o contraseña incorrectos' 
      });
    }

    const usuario = usuarios[0];

    // Comparar contraseña (en producción usar bcrypt)
    const passwordMatch = contraseña === usuario.contraseña; // Simplificado para demo
    
    if (!passwordMatch) {
      connection.release();
      return res.status(401).json({ 
        error: 'Documento o contraseña incorrectos' 
      });
    }

    // Obtener cuentas del usuario
    const [cuentas] = await connection.query(
      'SELECT * FROM cuentas WHERE usuario_id = ?',
      [usuario.id]
    );

    connection.release();

    // Generar token
    const token = generateToken(usuario.id, usuario.tipo_documento, usuario.numero_documento);

    res.json({
      success: true,
      message: 'Login exitoso',
      token,
      usuario: {
        id: usuario.id,
        tipo_documento: usuario.tipo_documento,
        numero_documento: usuario.numero_documento,
        cuentas
      }
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ 
      error: 'Error al procesar el login',
      details: error.message 
    });
  }
});

// POST: Verificar token
router.post('/verify', async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ error: 'Token requerido' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.json({
      success: true,
      usuario: decoded
    });

  } catch (error) {
    res.status(401).json({ 
      error: 'Token inválido o expirado',
      details: error.message 
    });
  }
});

export default router

import express from 'express'
import bcryptjs from 'bcryptjs'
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

// Validar email
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// POST: Crear nueva afiliación
router.post('/registrar', async (req, res) => {
  try {
    const {
      tipo_documento,
      numero_documento,
      nombre_completo,
      tipo_cuenta,
      email,
      telefono,
      contraseña,
      confirmar_contraseña,
      acepta_terminos
    } = req.body;

    // Validaciones
    if (!tipo_documento || !numero_documento || !nombre_completo || !tipo_cuenta || 
        !email || !telefono || !contraseña || !confirmar_contraseña) {
      return res.status(400).json({
        error: 'Todos los campos son requeridos'
      });
    }

    if (contraseña !== confirmar_contraseña) {
      return res.status(400).json({
        error: 'Las contraseñas no coinciden'
      });
    }

    if (contraseña.length < 8) {
      return res.status(400).json({
        error: 'La contraseña debe tener al menos 8 caracteres'
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({
        error: 'Email inválido'
      });
    }

    if (!acepta_terminos) {
      return res.status(400).json({
        error: 'Debes aceptar los términos y condiciones'
      });
    }

    const connection = await pool.getConnection();

    try {
      // Verificar si el usuario ya existe
      const [usuariosExistentes] = await connection.query(
        'SELECT * FROM afiliaciones WHERE numero_documento = ? OR email = ?',
        [numero_documento, email]
      );

      if (usuariosExistentes.length > 0) {
        return res.status(400).json({
          error: 'El documento o email ya está registrado'
        });
      }

      // Hashear contraseña (simplificado para demo, usar bcrypt en producción)
      const contraseñaHasheada = contraseña; // En producción: await bcrypt.hash(contraseña, 10)

      // Insertar nueva afiliación
      const [afiliacionResultado] = await connection.query(
        `INSERT INTO afiliaciones 
        (tipo_documento, numero_documento, nombre_completo, tipo_cuenta, email, telefono, contraseña, acepta_terminos, estado)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pendiente')`,
        [tipo_documento, numero_documento, nombre_completo, tipo_cuenta, email, telefono, contraseñaHasheada, acepta_terminos ? 1 : 0]
      );

      // Crear usuario en tabla usuarios para poder iniciar sesión
      const [usuarioResultado] = await connection.query(
        `INSERT INTO usuarios 
        (tipo_documento, numero_documento, contraseña, activo)
        VALUES (?, ?, ?, 1)`,
        [tipo_documento, numero_documento, contraseñaHasheada]
      );

      res.status(201).json({
        success: true,
        message: 'Registro completado exitosamente. Ya puedes iniciar sesión.',
        afiliacion_id: afiliacionResultado.insertId,
        usuario_id: usuarioResultado.insertId,
        datos: {
          tipo_documento,
          numero_documento,
          nombre_completo,
          email,
          estado: 'pendiente'
        }
      });

    } finally {
      connection.release();
    }

  } catch (error) {
    console.error('Error en registro de afiliación:', error);
    res.status(500).json({
      error: 'Error al procesar el registro',
      details: error.message
    });
  }
});

// GET: Obtener estado de afiliación
router.get('/estado/:numero_documento', async (req, res) => {
  try {
    const { numero_documento } = req.params;

    const connection = await pool.getConnection();
    const [afiliaciones] = await connection.query(
      'SELECT id, estado, email, nombre_completo FROM afiliaciones WHERE numero_documento = ?',
      [numero_documento]
    );
    connection.release();

    if (afiliaciones.length === 0) {
      return res.status(404).json({
        error: 'Afiliación no encontrada'
      });
    }

    res.json({
      success: true,
      afiliacion: afiliaciones[0]
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      error: 'Error al obtener estado de afiliación',
      details: error.message
    });
  }
});

// GET: Listar todas las afiliaciones (admin)
router.get('/listar', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [afiliaciones] = await connection.query(
      'SELECT id, tipo_documento, numero_documento, nombre_completo, email, estado, fecha_registro FROM afiliaciones ORDER BY fecha_registro DESC'
    );
    connection.release();

    res.json({
      success: true,
      total: afiliaciones.length,
      afiliaciones
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      error: 'Error al listar afiliaciones',
      details: error.message
    });
  }
});

export default router

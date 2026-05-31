import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import afiliacionRoutes from './routes/afiliacion.js'
import usersRoutes from './routes/users.js'
import { createDatabaseIfNeeded } from './config/database.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

await createDatabaseIfNeeded()

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(','),
  credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Rutas
app.use('/api/auth', authRoutes)
app.use('/api/afiliacion', afiliacionRoutes)
app.use('/api/users', usersRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Servidor BBVA API activo' })
})

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ 
    error: 'Error en el servidor',
    message: err.message 
  })
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log('\n=====================================')
  console.log('🚀 BBVA API Server iniciado')
  console.log(`📍 http://localhost:${PORT}`)
  console.log(`📊 Salud: http://localhost:${PORT}/api/health`)
  console.log('=====================================\n')
})

//modulos
import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import EstudianteRoutes from './routers/estudiantes_routes.js'
//inicializaciones
const app = express()
dotenv.config()
//middlewares
app.use(express.json())
app.use(cors())
//variables globales
app.set('port',process.env.PORT || 3000)
//rutas
app.get('/',(req,res)=> res.send("SERVER ON"))
//ruta-estudiante
app.use('/api/Estudiante', EstudianteRoutes)
//exportar instancia express - app
export default app
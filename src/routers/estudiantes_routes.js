import { Router } from "express";
import { crearEstudiantes, listarEstudiantes } from "../controllers/estudiantes_controller.js";
const router = Router()

router.post('/Estudiantes', crearEstudiantes)
router.get('/listarEs', listarEstudiantes)
export default router
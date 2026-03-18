import Estudiantes from "../models/Estudiantes.js";

const crearEstudiantes = async (req,res) =>{
    try {
        if (!req.body || !req.body.nombre || !req.body.apellido) {
            return res.status(400).json({
                message: "Nombre y apellido son requeridos"
            })
        }

        const { nombre, apellido } = req.body
        const nuevoEstudiante = new Estudiantes({
            nombre,
            apellido
        })
         await nuevoEstudiante.save()
        res.json({message: "Estudiante creado correctamente", nuevoEstudiante})
    } catch (error) {
         res.status(500).json({message: "Error al crear el estudiante", error:error.message})
    }
}

const listarEstudiantes = async (req,res) =>{
    try {
        const estudiantes = await Estudiantes.find().sort({createdAt: -1})
        res.json({message: "Estudiantes", estudiantes})
    } catch (error) {
        res.status(500).json({message: "Error al obtener estudiantes", error:error.message})
    }
}

export {
    crearEstudiantes,
    listarEstudiantes
}
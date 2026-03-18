import { Schema, model } from "mongoose";

const EstudiantesSchema = new Schema({
    nombre:{
        type:String,
        required:true
    },
    apellido:{
        type:String,
        required:true
    },
    hora:{
        type:Date,
        default:Date.now
    }
},{
    timestamps:true
})

export default model('Estudiantes', EstudiantesSchema)
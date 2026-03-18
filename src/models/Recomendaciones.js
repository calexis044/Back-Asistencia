import { Schema, model } from "mongoose";

const RecomendacionSchema = new Schema({
    nombre:{
        type:String,
        required:true
    }
},{
    timestamps:true
})

export default model('Recomendaciones', EstudiantesSchema)
//permite usarlo en local
const mongoose= require("mongoose");

const Schema = mongoose.Schema;

const libroSchema= new Schema({
    id: Number,
    autor: String,
    titulo: String,
    editorial: String,
    numero_paginas:Number
});
//permite que otros programas accedan a libroSchema
module.exports = mongoose.model("libro", libroSchema);
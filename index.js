require("dotenv").config();
const express = require("express");

const mongoose=require("mongoose");

const app=express();

//Trae el schema de libros.js
const libros = require("./modelo/libros");

//middlewares
//paquetes que entran en .json
app.use(express.json()); 

//conectamos la base de datos con el dotenv del principio
mongoose.connect(process.env.DB_PATH); 

//Establece que el contenido viajara en formato json el formato original es xml
app.use((req, res, next)=>{
   res.header("Content-type", "application/json", "charset=utf8");
   next();
});

//endpoint get para buscar todos los libros
app.get("/api/libros",async(req,res)=>{
    //async await para evitar problemas al buscar los datos
    //Buscamos la base de datos actual de libros con libros.find();
    // y res.json(libro), muestra lo que nos trajo el libros.find()
    const libro=await libros.find();
    res.json(libro);
    });
    
let idLibro=1;
//Endpoint post para agregar libros
app.post("/api/libros", async(req,res)=>{
    //Traigo el modelo de datos 
    const libro=libros.find();
    //creo una id que aumenta cada vez que entra un dato
    const id_libro=idLibro++;
    //aqui pedimos los datos marcados en el schema, en este caso la id va por defecto con id_libro=idLibro++
    const datos_libro={
        id:id_libro,...req.body,
       
    };
    //Guardamos en libro1 los datos que le pasamos al libro
   const libro1= new libros(datos_libro);
   //Await para que le de tiempo a guardar los datos a libro1.save();
   await libro1.save();
    res.status(201).send(JSON.stringify(libro1));
});

 //Endpoint get para buscar libros por autor
 //Recordar darle mas especificidad al momento de los endpoints o pueden aparecer errores entre ellos
 //por ejemplo el endpoint get por id y el de autores tenia conflictos entre ellos al solo ser /api/libros/:autor 
app.get("/api/libros/autor/:autor", async (req, res) => {
    const autor = req.params.autor;
 // Buscar libros por el autor especificado
        const libro = await libros.find({ autor: autor });

        // Verificar si se encontraron libros
        if (libro.length === 0) {
            return res.status(404).json("No se encontraron libros para el autor especificado:"+autor);
        }

        // Si se encontraron libros, enviar la respuesta
        res.json(libro);
});


//endpoint get para buscar libro x id
app.get("/api/libros/:id", async (req, res)=>{
    const idlibro= req.params.id;
    const libro= await libros.findOne({id: idlibro});
    if(!libro){
        return res.status(404).send("No se encontro el libro id:"+idlibro);
    }
    else{
    res.status(200).send(JSON.stringify(libro));
    }
    });

    //endpoint PUT para editar un libro x id
app.put("/api/libros/:id", async (req, res)=>{
    const idlibro= req.params.id;
    const libro= await libros.findOne({id: idlibro});
    //si no encuentra el libro tira error.
    if(!libro){
        return res.status(404).send("No se encontro el libro id:"+idlibro);
    }
      else{
        //si encuentra el libro, lo edita
        libro.nombre=req.body.nombre;
        libro.autor=req.body.autor;
        libro.editorial=req.body.editorial;
        libro.numero_paginas=req.body.numero_paginas;
        await libro.save();
        res.json(libro);
      }
        });



//Endpoint DELETE para borrar un libro x id
app.delete("/api/libros/:id", async (req, res) => {
const idlibro = req.params.id;
//Sin el async await antes de encontrarlo no le da el tiempo y pasa como status 200 aunque no exista
const delete1 = await libros.findOneAndDelete({ id: idlibro }); // Espera a que se borre el documento
        if (delete1) {
            res.status(200).send("Eliminado");
        } else {
            res.status(404).send("No se encontro el libro id:"+idlibro);
        }
});

const PORT= process.env.PORT || 3000;
const server=app.listen(PORT,()=>{
    console.log(`servidor corriendo en puerto ${PORT}`);
});

//instalar express
//npm init -y




/* //importar express
const { request } = require('express')
const express= require('express')

//creamos la app con express
const app = express()

//definir ruta basica
app.get('/', (request,res)=>{
res.send("hola desde el servidor express")
}  )

//levantamos el server
app.listen(3000, ()=>{
    console.log('servidor corriendo en http://localhost:3000')
}) */




//servidor

import express from 'express'

const app = express();
const PORT= 3000;
//para poder leer json.
app.use(express.json());

//simulamos una base de datos

let usuarios =[
    {id:1, nombre:"javi"},
    {id:2, nombre:"mateo"},
]



//ruta principal
app.get('/', (request,res)=>{
    res.send("servidor funcionando y listo para trabajar")
});

//obtener todos los usuarios
app.get('/usuarios', (request,res)=>{
    res.json(usuarios)
})

//crear un nuevo usuario

app.post('/usuarios', (request,res)=>{
    const{nombre}= request.body;

    if(!nombre){
        return res.status(400).json({error:"el nombre esta vacio"})
    }

    const nuevo= {
        id:usuarios.length? usuarios[usuarios.length -1].id +1:1, nombre,
    };

    usuarios.push(nuevo)

    return res.status(201).json({mensaje:"usuario creado exitosamente", usuario:nuevo})

})


app.listen(PORT, ()=>{
    console.log(`SERVIDOR ESTA CORRIENDO EN http://localhost:${PORT}`)
})






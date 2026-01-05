import express from "express"
import mongoose from "mongoose"
import dontenv from "dotenv"
import productsRouter from "./routes/products.routes.js"




dontenv.config()

const app= express()



app.use(express.json())


mongoose.connect(process.env.MONGO_URL)
.then( ()=> console.log("mongoose conectado"))
.catch( err=> console.log("Error en la conexion"))



app.use("/api/products", productsRouter)


app.listen(8080, ()=>{
    console.log("servidor escuchando el puerto 8080")
})
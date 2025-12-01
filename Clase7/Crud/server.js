const express = require("express"); // importamos express
const { connectDB, client } = require("./db"); // importamos la función de conexión y el client

const app = express(); // creamos la instancia de Express
const PORT = process.env.PORT || 3000; // puerto donde corre el servidor

app.use(express.json()); // middleware para parsear JSON en el body de las requests

// GET /usuarios -> leer todos o filtrar por query
app.get("/usuarios", async (req, res) => {
  try {
    const db = await connectDB(); // obtenemos la instancia de la DB
    const filtro = {}; // filtro por defecto vacío para traer todos
    // si vienen queries, las podríamos mapear (ej: ?ciudad=BA)
    if (req.query.ciudad) { // si en la URL se pasó ?ciudad=...
      filtro.ciudad = req.query.ciudad; // agregamos la condición al filtro
    }
    const usuarios = await db.collection("usuarios").find(filtro).toArray(); // ejecutamos find y convertimos a array
    res.json(usuarios); // respondemos con el array de usuarios en formato JSON
  } catch (err) {
    res.status(500).json({ error: "Error al leer usuarios", detalle: err.message }); // manejo de error
  }
});
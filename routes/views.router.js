const {Router} = require('express')

const router = Router()

const productos=[
    {id:1,nombre:"remera",precio:2000},
    {id:2,nombre:"pantalon",precio:3000},
    {id:3,nombre:"zapatillas",precio:4000},
]


//rutas de vista

router.get('/hola', (req, res)=>{
    const datosUsuario={
        nombre:"leonardo",
        curso: "back-end",
        esAdmin: true
    }
    res.render("saludo",datosUsuario)
})

//nueva ruta para ver los productos

router.get('/productos', (req, res)=>{
    res.render('productos',{
        titulo:"listado de productos",
        //usamos el helper #each en la plantilla para iterar
        productos:productos,
        hayProductos: productos.length>0
    })
})

module.exports = router
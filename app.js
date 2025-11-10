const express = require('express')
const handlebars = require('express-handlebars')
const viewsRouter = require('./routes/views.router')


const app= express()
const PORT= 8080

//configuracion de handlebars

app.engine('handlebars', handlebars.engine())
app.set('views', './views')
app.set('view engine','handlebars');


app.use(express.json())
app.use(express.urlencoded({extended:true}));


//aca montamos las rutas
app.use('/',viewsRouter)






app.listen(PORT,()=>{
    console.log(`servidor corriendo en http://localhost:${PORT}`)
})
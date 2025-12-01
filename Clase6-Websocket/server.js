import express from 'express'              
import { Server } from 'socket.io'        
import http from 'http'                    

const app = express()                      
app.use(express.static('/public'))         

const server = http.createServer(app)      
const io = new Server(server)             

let usuarios = []                          

io.on('connection', socket => {           
  console.log('Nuevo cliente conectado')

  socket.on('registro', usuario => {       
    socket.usuario = usuario               
    usuarios.push(usuario)                 
    console.log('Usuario registrado:', usuario)
  })

  socket.on('mensaje', data => {           
    console.log('Mensaje recibido:', data)
    io.emit('mensaje', data)               
  })

  socket.on('disconnect', () => {          
    console.log('Usuario desconectado:', socket.usuario)
    usuarios = usuarios.filter(u => u !== socket.usuario)
  })
})


server.listen(3000, () => {
  console.log(`Servidor escuchando en http://localhost:3000`)
})

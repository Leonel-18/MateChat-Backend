import express from "express";
import { PORT } from "./config.js";
import router from "./routes/index.js";
import http from "http"
import { Server } from 'socket.io'

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin:"http://localhost:5173"
    }
})

app.use(express.json());
app.use(router) 

io.on('connection', socket => {
    socket.on('mensaje', data => {
        console.log(socket)
        socket.broadcast.emit('data', data)
    })
    console.log('Cliente conectado')
})

server.listen(PORT, () => {
    console.log('Server iniciado en el puerto:', PORT)
})
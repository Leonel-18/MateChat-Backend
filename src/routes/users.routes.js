import { Router } from "express";
const router = Router();

router.get('/users', (req, res) => {
    res.send('Obteniendo usuarios')
})

router.get('/users/:id', (req, res) => {
    res.send('Obteniendo un solo usuario')
})

router.post('/users', (req, res) => {
    res.send('Guardando Usuarios')
})

router.put('/users/:id', (req, res) => {
    res.send(`Actualizando usuario tanto`)
})

router.delete('/users/:id', (req, res) => {
    const {id} = req.params
    res.send(`Borrando usuario ${id}`)
})

export default router
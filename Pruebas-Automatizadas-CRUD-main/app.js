import express from 'express'
import cors from 'cors'
import router from './routes/producto.js'

const app = express()

app.use(express.json())
app.use(cors())

app.use('/api/productos', router)

export default app
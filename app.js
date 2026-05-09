require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mascotaRoutes = require('./src/routes/mascota.routes')

const app = express()

app.use(cors())
app.use(express.json())
app.use('/mascotas', mascotaRoutes)

module.exports = app

require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const mascotaRoutes = require('./src/routes/mascota.routes')

const app = express()

app.use(express.json())
app.use('/mascotas', mascotaRoutes)

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB')
    app.listen(process.env.PORT, () => {
      console.log(`Servidor corriendo en puerto ${process.env.PORT}`)
    })
  })
  .catch(err => console.error('Error conectando a MongoDB:', err))

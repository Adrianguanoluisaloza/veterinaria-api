const Mascota = require('../models/mascota.model')

const getAll = async (req, res) => {
  try {
    const mascotas = await Mascota.find()
    res.status(200).json(mascotas)
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener mascotas', error })
  }
}

const getById = async (req, res) => {
  try {
    const mascota = await Mascota.findById(req.params.id)
    if (!mascota) return res.status(404).json({ mensaje: 'Mascota no encontrada' })
    res.status(200).json(mascota)
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al buscar mascota', error })
  }
}

const create = async (req, res) => {
  try {
    const nueva = new Mascota(req.body)
    await nueva.save()
    res.status(201).json(nueva)
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear mascota', error })
  }
}

const update = async (req, res) => {
  try {
    const actualizada = await Mascota.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!actualizada) return res.status(404).json({ mensaje: 'Mascota no encontrada' })
    res.status(200).json(actualizada)
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar mascota', error })
  }
}

const remove = async (req, res) => {
  try {
    const eliminada = await Mascota.findByIdAndDelete(req.params.id)
    if (!eliminada) return res.status(404).json({ mensaje: 'Mascota no encontrada' })
    res.status(200).json({ mensaje: 'Mascota eliminada correctamente' })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar mascota', error })
  }
}

module.exports = { getAll, getById, create, update, remove }

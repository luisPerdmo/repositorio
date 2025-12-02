const mongoose = require('mongoose');

const ProyectoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  descripcion: { type: String, required: true },
  fecha: { type: Date, default: Date.now },
  imagen: { type: String }
});

module.exports = mongoose.model('Proyecto', ProyectoSchema);

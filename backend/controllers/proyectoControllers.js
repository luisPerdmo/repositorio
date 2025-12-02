const Proyecto = require('../models/proyecto');

exports.getProyectos = async (req, res) => {
    try {
        const proyectos = [
            {
                id: 1,
                titulo: "Proyecto 1",
                descripcion: "Descripción del proyecto 1",
                tecnologias: ["HTML", "CSS", "JavaScript"],
                imagen: "proyecto1.jpg",
                link: "#"
            },
            {
                id: 2,
                titulo: "Proyecto 2",
                descripcion: "Descripción del proyecto 2",
                tecnologias: ["React", "Node.js"],
                imagen: "proyecto2.jpg",
                link: "#"
            }
        ];
        res.json(proyectos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener proyecto por ID
exports.getProyectoById = (req, res) => {
    res.json({ message: "getProyectoById funcionando" });
};

// Crear proyecto
exports.createProyecto = (req, res) => {
    res.json({ message: "createProyecto funcionando" });
};

// Actualizar proyecto
exports.updateProyecto = (req, res) => {
    res.json({ message: "updateProyecto funcionando" });
};

// Eliminar proyecto
exports.deleteProyecto = (req, res) => {
    res.json({ message: "deleteProyecto funcionando" });
};

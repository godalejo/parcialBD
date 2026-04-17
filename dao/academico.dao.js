const { dbAcademico } = require('../services/mysql.service');

// Obtener todos los profesores
const getProfesores = async (req, res) => {
  try {
    const [rows] = await dbAcademico.query('SELECT * FROM profesores');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear profesor
const createProfesor = async (req, res) => {
  try {
    const { nombre, apellidos, identificacion, estado } = req.body;

    if (!nombre || !apellidos || !identificacion || !estado) {
      return res.status(400).json({ error: "Bad Request" });
    }

    const [result] = await dbAcademico.query(
      `INSERT INTO profesores (nombre, apellidos, identificacion, estado)
       VALUES (?, ?, ?, ?)`,
      [nombre, apellidos, identificacion, estado]
    );

    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Obtener títulos de un profesor
const getTitulosByProfesor = async (req, res) => {
  try {
    const [rows] = await dbAcademico.query(
      `SELECT * FROM titulos_academicos WHERE id_profesor = ?`,
      [req.params.id]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear título académico
const createTitulo = async (req, res) => {
  try {
    const { id_profesor, nombre_titulo, institucion, nivel, fecha_obtencion } = req.body;

    if (!id_profesor || !nombre_titulo || !institucion || !nivel) {
      return res.status(400).json({ error: "Bad Request" });
    }

    const [result] = await dbAcademico.query(
      `INSERT INTO titulos_academicos 
       (id_profesor, nombre_titulo, institucion, nivel, fecha_obtencion)
       VALUES (?, ?, ?, ?, ?)`,
      [id_profesor, nombre_titulo, institucion, nivel, fecha_obtencion]
    );

    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getProfesores,
  createProfesor,
  getTitulosByProfesor,
  createTitulo
};
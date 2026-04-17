const { dbRepositorio } = require('../services/mysql.service');

// Obtener todas las tesis
const getTesis = async (req, res) => {
  try {
    const [rows] = await dbRepositorio.query('SELECT * FROM tesis');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear tesis con validación de máximo 3 activas
const createTesis = async (req, res) => {
  try {
    const { titulo, resumen, estado, id_tutor_principal, id_cotutor } = req.body;

    if (!titulo || !estado || !id_tutor_principal) {
      return res.status(400).json({ error: "Bad Request" });
    }

    const [count] = await dbRepositorio.query(
      `SELECT COUNT(*) as total 
       FROM tesis 
       WHERE id_tutor_principal = ? AND estado = 'ACTIVA'`,
      [id_tutor_principal]
    );

    if (count[0].total >= 3) {
      return res.status(400).json({ error: "El profesor ya tiene 3 tesis activas" });
    }

    const [result] = await dbRepositorio.query(
      `INSERT INTO tesis 
       (titulo, resumen, estado, id_tutor_principal, id_cotutor)
       VALUES (?, ?, ?, ?, ?)`,
      [titulo, resumen, estado, id_tutor_principal, id_cotutor]
    );

    res.status(201).json({ id: result.insertId, ...req.body });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Obtener estado de una tesis
const getEstadoTesis = async (req, res) => {
  try {
    const [rows] = await dbRepositorio.query(
      `SELECT estado FROM tesis WHERE id_tesis = ?`,
      [req.params.id]
    );

    if (!rows[0]) return res.status(404).json({ error: 'No encontrada' });

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear autor
const createAutor = async (req, res) => {
  try {
    const { id_tesis, nombre, apellidos, codigo_estudiantil } = req.body;

    const [result] = await dbRepositorio.query(
      `INSERT INTO autores 
       (id_tesis, nombre, apellidos, codigo_estudiantil)
       VALUES (?, ?, ?, ?)`,
      [id_tesis, nombre, apellidos, codigo_estudiantil]
    );

    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear archivo adjunto
const createArchivo = async (req, res) => {
  try {
    const { id_tesis, nombre_archivo, ruta_acceso } = req.body;

    const [result] = await dbRepositorio.query(
      `INSERT INTO archivos_adjuntos 
       (id_tesis, nombre_archivo, ruta_acceso)
       VALUES (?, ?, ?)`,
      [id_tesis, nombre_archivo, ruta_acceso]
    );

    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getTesis,
  createTesis,
  getEstadoTesis,
  createAutor,
  createArchivo
};
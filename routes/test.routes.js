const express = require("express");
const router = express.Router();

const academicoDao = require("../dao/academico.dao");
const repositorioDao = require("../dao/repositorio.dao");

/* =========================
   ACADEMICO (db_academico)
   ========================= */

// Profesores
router.get('/profesores', academicoDao.getProfesores);
router.post('/profesores', academicoDao.createProfesor);

// Títulos académicos
router.get('/profesores/:id/titulos', academicoDao.getTitulosByProfesor);
router.post('/titulos', academicoDao.createTitulo);


/* =========================
   REPOSITORIO (db_repositorio)
   ========================= */

// Tesis
router.get('/tesis', repositorioDao.getTesis);
router.post('/tesis', repositorioDao.createTesis);

// Estado de tesis
router.get('/tesis/:id/estado', repositorioDao.getEstadoTesis);

// Autores
router.post('/autores', repositorioDao.createAutor);

// Archivos adjuntos
router.post('/archivos', repositorioDao.createArchivo);

module.exports = router;
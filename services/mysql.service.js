const mysql = require('mysql2/promise');
const config = require('../env/mysqlConfig');

// Connection for db_academico
const dbAcademico = mysql.createPool(config.academico);

// Connection for db_repositorio
const dbRepositorio = mysql.createPool(config.repositorio);

// Debug connections
dbAcademico.query('SELECT DATABASE()')
  .then(([rows]) => {
    console.log('Connected to Academico DB:', rows[0]['DATABASE()']);
  })
  .catch(err => console.error('Academico DB error:', err.message));

dbRepositorio.query('SELECT DATABASE()')
  .then(([rows]) => {
    console.log('Connected to Repositorio DB:', rows[0]['DATABASE()']);
  })
  .catch(err => console.error('Repositorio DB error:', err.message));

module.exports = {
  dbAcademico,
  dbRepositorio
};
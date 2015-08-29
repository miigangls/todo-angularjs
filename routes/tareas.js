/*=============================================
Rutas REST de las tareas
=============================================*/

var express = require('express');
var router = express.Router();

var db = require('../config/db');

// Listar las tareas
router.get('/', function(req, res){

	db.query('SELECT * FROM tareas ORDER BY id DESC', function(err, rows){

		if(err){
			return res.status(500).json({ error: err.message });
		}

		res.json(rows);

	});

});

// Crear una tarea
router.post('/', function(req, res){

	if(!req.body.texto){
		return res.status(400).json({ error: 'El texto es obligatorio' });
	}

	db.query('INSERT INTO tareas SET ?', { texto: req.body.texto, hecha: 0 }, function(err, result){

		if(err){
			return res.status(500).json({ error: err.message });
		}

		res.status(201).json({
			id: result.insertId,
			texto: req.body.texto,
			hecha: 0
		});

	});

});

// Marcar como hecha o pendiente, o editar el texto
router.put('/:id', function(req, res){

	var campos = {};

	if(req.body.hecha !== undefined){
		campos.hecha = req.body.hecha ? 1 : 0;
	}

	if(req.body.texto){
		campos.texto = req.body.texto;
	}

	if(Object.keys(campos).length === 0){
		return res.status(400).json({ error: 'No hay nada que actualizar' });
	}

	db.query('UPDATE tareas SET ? WHERE id = ?', [campos, req.params.id], function(err, result){

		if(err){
			return res.status(500).json({ error: err.message });
		}

		if(result.affectedRows === 0){
			return res.status(404).json({ error: 'Tarea no encontrada' });
		}

		res.json({ mensaje: 'Tarea actualizada' });

	});

});

// Eliminar una tarea
router.delete('/:id', function(req, res){

	db.query('DELETE FROM tareas WHERE id = ?', [req.params.id], function(err, result){

		if(err){
			return res.status(500).json({ error: err.message });
		}

		if(result.affectedRows === 0){
			return res.status(404).json({ error: 'Tarea no encontrada' });
		}

		res.json({ mensaje: 'Tarea eliminada' });

	});

});

module.exports = router;

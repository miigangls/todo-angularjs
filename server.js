/*=============================================
Servidor de la app de tareas
=============================================*/

var express = require('express');
var bodyParser = require('body-parser');

var tareas = require('./routes/tareas');

var app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static('public'));

app.use('/api/tareas', tareas);

var puerto = process.env.PORT || 3000;

app.listen(puerto, function(){
	console.log('App de tareas corriendo en el puerto ' + puerto);
});

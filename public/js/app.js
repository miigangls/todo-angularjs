/*=============================================
App de tareas con AngularJS
=============================================*/

var app = angular.module('tareasApp', []);

// Enfoca el input cuando aparece en pantalla
app.directive('focusMe', function($timeout){

	return {
		link: function(scope, elemento){

			$timeout(function(){
				elemento[0].focus();
			});

		}
	};

});

app.controller('TareasController', function($scope, $http){

	$scope.tareas = [];
	$scope.nueva = '';
	$scope.filtro = 'todas';

	// Filtra las tareas según el estado elegido
	$scope.visibles = function(tarea){

		if($scope.filtro === 'pendientes'){
			return tarea.hecha == 0;
		}

		if($scope.filtro === 'hechas'){
			return tarea.hecha == 1;
		}

		return true;

	};

	// Carga las tareas del servidor
	function cargar(){

		$http.get('/api/tareas').success(function(datos){
			$scope.tareas = datos;
		});

	}

	cargar();

	// Agrega una tarea
	$scope.agregar = function(){

		if(!$scope.nueva){
			return;
		}

		$http.post('/api/tareas', { texto: $scope.nueva }).success(function(){

			$scope.nueva = '';
			cargar();

		});

	};

	// Marca la tarea como hecha o pendiente
	$scope.cambiar = function(tarea){

		$http.put('/api/tareas/' + tarea.id, { hecha: tarea.hecha == 1 ? 0 : 1 }).success(function(){
			cargar();
		});

	};

	// Guarda el texto editado con doble clic
	$scope.editando = null;

	$scope.guardar = function(tarea){

		$http.put('/api/tareas/' + tarea.id, { texto: tarea.texto }).success(function(){

			$scope.editando = null;
			cargar();

		});

	};

	// Elimina la tarea
	$scope.eliminar = function(tarea){

		$http.delete('/api/tareas/' + tarea.id).success(function(){
			cargar();
		});

	};

	// Cuenta las tareas pendientes
	$scope.pendientes = function(){

		var total = 0;

		$scope.tareas.forEach(function(tarea){
			if(tarea.hecha == 0){
				total++;
			}
		});

		return total;

	};

});

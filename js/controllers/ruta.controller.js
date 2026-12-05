app.controller("RutaControlador", function ($scope, RutaServicio, TipoServicio) {
    $scope.rutas = [];
    $scope.tipos = [];
    $scope.mostrarFormulario = false;
    $scope.formRuta = {};

    TipoServicio.listar().then(data => {
        $scope.tipos = data;
    })

    $scope.cargarRutas = (idCiudad) => {
        RutaServicio.listarporCiudad(idCiudad).then((data) => {
            $scope.rutas = data.map(rutaJson => new Ruta(rutaJson));
        })
    }

    $scope.abrirFormulario = () => {
        $scope.formRuta = {};
        $scope.mostrarFormulario = true;
    }

    $scope.cancelar = () => {
        $scope.mostrarFormulario = false;
    }

    $scope.agregar = () => {
        $scope.formRuta.ciudad = $scope.ciudadSeleccionada;
        var rutaGuardar = new Ruta($scope.formRuta);

        const recargar = () => {
            $scope.mostrarFormulario = false;
            $scope.cargarRutas($scope.ciudadSeleccionada.id)
        }

        if ($scope.formRuta.id) {
            RutaServicio.modificar(rutaGuardar).then(recargar);
        } else {
            RutaServicio.agregar(rutaGuardar).then(recargar);
        }
        $scope.formRuta = {};
    }

    $scope.modificar = (ruta) => {
        $scope.formRuta = angular.copy(ruta);
        $scope.mostrarFormulario = true;
    }

    $scope.eliminar = (ruta) => {
        if (!confirm(`Desea eliminar la ruta "${ruta.nombre}"?`)) {
            return;
        }
        RutaServicio.eliminar(ruta.id).then(eliminada => {
            if (!eliminada) {
                alert("No se pudo eliminar la ruta");
            }
            if ($scope.rutaSeleccionada && $scope.rutaSeleccionada.id === ruta.id) {
                $scope.seleccionarRuta(null);
            }
            $scope.cargarRutas($scope.ciudadSeleccionada.id);
        })
    }
})
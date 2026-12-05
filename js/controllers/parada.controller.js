app.controller("ParadaControlador", function ($scope, ParadaServicio) {
    $scope.mostrarFormulario = false;
    $scope.formParada = {};

    $scope.abrirFormulario = () => {
        $scope.formParada = {};
        $scope.mostrarFormulario = true;
    }

    $scope.cancelar = () => {
        $scope.mostrarFormulario = false;
    }

    $scope.agregar = () => {
        $scope.formParada.ruta = $scope.rutaSeleccionada;
        var paradaGuardar = new Parada($scope.formParada);

        const recargar = () => {
            $scope.mostrarFormulario = false;
            $scope.cargarParadas($scope.rutaSeleccionada.id)
        }

        if ($scope.formParada.id) {
            ParadaServicio.modificar(paradaGuardar).then(recargar);
        } else {
            ParadaServicio.agregar(paradaGuardar).then(recargar);
        }
        $scope.formParada = {};
    }

    $scope.modificar = (parada) => {
        $scope.formParada = angular.copy(parada);
        $scope.mostrarFormulario = true;
    }

    $scope.eliminar = (parada) => {
    if (!confirm(`Desea eliminar la parada "${parada.nombre}"?`)) {
        return;
    }
    ParadaServicio.eliminar(parada.id).then(eliminada => {
        if (!eliminada) {
            alert("No se pudo eliminar la parada");
        }
        $scope.cargarParadas($scope.rutaSeleccionada.id);
    })
}
})
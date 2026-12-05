app.controller("RutasTuristicasControlador", function ($scope, ParadaServicio, $timeout) {
    $scope.ciudadSeleccionada = null;
    $scope.rutaSeleccionada = null;
    $scope.paradas = [];
    
    let miMapa = null;
    let marcadores = [];
    let lineaRuta = null;

    $scope.seleccionarCiudad = (ciudad) => {
        $scope.ciudadSeleccionada = ciudad;
        $scope.rutaSeleccionada = null;
        $scope.paradas = [];
    };

    $scope.seleccionarRuta = (ruta) => {
        $scope.rutaSeleccionada = ruta;
        if (ruta) {
            $scope.cargarParadas(ruta.id);
        } else {
            $scope.paradas = [];
        }
    };

    $scope.cargarParadas = (idRuta) => {
        ParadaServicio.listarporRuta(idRuta).then(data => {
            $scope.paradas = data.map(paradaJson => new Parada(paradaJson));
            $scope.actualizarMapa();
        });
    };

    $scope.actualizarMapa = () => {
    $timeout(() => {
        const contenedorMapa = document.getElementById('mapa-rutas');
        if (!contenedorMapa) return;

        if (!miMapa) {
            miMapa = L.map('mapa-rutas').setView([6.2442, -75.5812], 13);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(miMapa);
        } else {
            marcadores.forEach(m => miMapa.removeLayer(m));
            if (lineaRuta) miMapa.removeLayer(lineaRuta);
            marcadores = [];
        }

        const puntos = [];
        $scope.paradas.forEach(p => {
            const punto = [p.latitud, p.longitud];
            puntos.push(punto);
            const marcador = L.marker(punto).addTo(miMapa).bindPopup(p.nombre);
            marcadores.push(marcador);
        });

        if (puntos.length > 1) {
            lineaRuta = L.polyline(puntos, { color: 'blue', dashArray: '5, 10' }).addTo(miMapa);
        }
        if (puntos.length > 0) {
            miMapa.fitBounds(puntos);
        }

        miMapa.invalidateSize();
    }, 100);
};
});
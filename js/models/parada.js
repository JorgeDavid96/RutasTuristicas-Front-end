class Parada {
    constructor(json) {
        this.id = json ? json.id || 0 : 0;
        this.nombre = json ? json.nombre : "";
        this.orden = json ? json.orden : "";
        this.ruta = json ? new Ruta(json.ruta) : null;
        this.longitud = json ? json.longitud : "";
        this.latitud = json ? json.latitud : "";
        this.tiempo = json ? json.tiempo : "";
        this.descripcion = json ? json.descripcion : "";
    }
}
// storage.js: único archivo que usa localStorage.
// Guarda y recupera las visitas (cada visita incluye su campo "favorita").

// Clave con la que se guarda el pasaporte en localStorage.
const CLAVE_VISITAS = "pasaporte-gallo-pinto-visitas";

// Guarda el array de visitas. Si el navegador no permite guardar, no rompe la página.
function guardarVisitas(visitas) {
    try {
        localStorage.setItem(CLAVE_VISITAS, JSON.stringify(visitas));
    } catch (error) {
        console.warn("No se pudieron guardar las visitas:", error.message);
    }
}

// Recupera las visitas guardadas.
// Si no hay nada, o si el contenido está dañado, devuelve un array vacío (valor por defecto).
function recuperarVisitas() {
    try {
        const guardadas = localStorage.getItem(CLAVE_VISITAS);
        if (guardadas === null) {
            return [];
        }

        const visitas = JSON.parse(guardadas);
        if (Array.isArray(visitas)) {
            // Descarta cualquier elemento que no sea una visita válida (por ejemplo null o datos incompletos)
            return visitas.filter(visita =>
                typeof visita === "object" && visita !== null &&
                typeof visita.id === "number" && typeof visita.nombre === "string"
            );
        }
    } catch (error) {
        console.warn("Los datos guardados no se pudieron leer:", error.message);
    }

    return [];
}

// app.js: estado de la aplicación, validación del formulario, eventos y arranque.
// Coordina storage.js (guardar), api.js (compas) y ui.js (mostrar en pantalla).

// ----- Estado de la aplicación -----
const PROVINCIAS = ["San José", "Alajuela", "Cartago", "Heredia", "Guanacaste", "Puntarenas", "Limón"];
let visitas = [];   // cada visita: { id, nombre, provincia, plato, calificacion, fecha, compa, volveria, favorita }

// ----- Elementos del formulario y de la lista -----
const formulario = document.querySelector("#formulario-visita");
const campoNombre = document.querySelector("#soda-nombre");
const campoProvincia = document.querySelector("#soda-provincia");
const campoPlato = document.querySelector("#soda-plato");
const campoCalificacion = document.querySelector("#soda-calificacion");
const campoFecha = document.querySelector("#soda-fecha");
const campoCompa = document.querySelector("#soda-compa");
const campoVolveria = document.querySelector("#soda-volveria");
const filtroProvincia = document.querySelector("#filtro-provincia");
const listaVisitas = document.querySelector("#lista-visitas");

// ----- Ayudas -----

// Fecha de hoy en formato AAAA-MM-DD, igual que el valor de un campo date.
function obtenerFechaHoy() {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");
    return `${hoy.getFullYear()}-${mes}-${dia}`;
}

// Genera un id que no se repite entre las visitas guardadas.
function generarId() {
    return visitas.length === 0 ? 1 : Math.max(...visitas.map(visita => visita.id)) + 1;
}

// ----- Validaciones: cada una devuelve true o false y muestra u oculta su error -----

function validarNombre() {
    const texto = campoNombre.value.trim();
    if (texto === "") {
        mostrarErrorCampo("soda-nombre", "error-nombre", "El nombre de la soda es obligatorio.");
        return false;
    }
    if (texto.length < 3 || texto.length > 40) {
        mostrarErrorCampo("soda-nombre", "error-nombre", "El nombre debe tener entre 3 y 40 caracteres.");
        return false;
    }
    limpiarErrorCampo("soda-nombre", "error-nombre");
    return true;
}

function validarProvincia() {
    if (campoProvincia.value === "") {
        mostrarErrorCampo("soda-provincia", "error-provincia", "Elegí una provincia.");
        return false;
    }
    limpiarErrorCampo("soda-provincia", "error-provincia");
    return true;
}

function validarPlato() {
    if (campoPlato.value.trim().length < 3) {
        mostrarErrorCampo("soda-plato", "error-plato", "Escribí el plato con al menos 3 caracteres.");
        return false;
    }
    limpiarErrorCampo("soda-plato", "error-plato");
    return true;
}

function validarCalificacion() {
    const numero = Number(campoCalificacion.value);
    if (campoCalificacion.value === "" || !Number.isInteger(numero) || numero < 1 || numero > 5) {
        mostrarErrorCampo("soda-calificacion", "error-calificacion", "La calificación debe ser un número entero de 1 a 5.");
        return false;
    }
    limpiarErrorCampo("soda-calificacion", "error-calificacion");
    return true;
}

function validarFecha() {
    if (campoFecha.value === "") {
        mostrarErrorCampo("soda-fecha", "error-fecha", "La fecha de la visita es obligatoria.");
        return false;
    }
    if (campoFecha.value > obtenerFechaHoy()) {
        mostrarErrorCampo("soda-fecha", "error-fecha", "La fecha no puede ser futura.");
        return false;
    }
    limpiarErrorCampo("soda-fecha", "error-fecha");
    return true;
}

// Ejecuta TODAS las validaciones (no se detiene en el primer error).
function validarFormulario() {
    const resultados = [
        validarNombre(),
        validarProvincia(),
        validarPlato(),
        validarCalificacion(),
        validarFecha()
    ];
    return resultados.every(resultado => resultado === true);
}

// Vuelve a validar un campo solo si ya tenía un error visible (para que el error desaparezca al corregirlo).
function revalidarSiHayError(idError, validar) {
    if (document.querySelector(`#${idError}`).textContent !== "") {
        validar();
    }
}

// ----- Visitas: guardar, favorita, borrar -----

// Pinta de nuevo las tarjetas, el resumen y los sellos según el estado actual.
function renderizarTodo() {
    renderizarVisitas(visitas, filtroProvincia.value);
    renderizarResumen(visitas, PROVINCIAS.length);
    renderizarSellos(PROVINCIAS, visitas);
}

// Envío del formulario: valida, guarda la visita y limpia el formulario.
function enviarVisita(evento) {
    evento.preventDefault();

    if (validarFormulario() === false) {
        // Enfoca el primer campo con error
        const primerError = document.querySelector('[aria-invalid="true"]');
        if (primerError !== null) {
            primerError.focus();
        }
        return;
    }

    // Si la lista de compas todavía carga, se registra como "Fui solo"
    const compa = campoCompa.disabled ? "Fui solo" : campoCompa.value;

    const visita = {
        id: generarId(),
        nombre: campoNombre.value.trim(),
        provincia: campoProvincia.value,
        plato: campoPlato.value.trim(),
        calificacion: Number(campoCalificacion.value),
        fecha: campoFecha.value,
        compa: compa,
        volveria: campoVolveria.checked,
        favorita: false
    };

    visitas.push(visita);
    guardarVisitas(visitas);

    formulario.reset();
    limpiarTodosLosErrores();
    renderizarTodo();
    campoNombre.focus();
}

// Quita los mensajes de error de todos los campos del formulario.
function limpiarTodosLosErrores() {
    limpiarErrorCampo("soda-nombre", "error-nombre");
    limpiarErrorCampo("soda-provincia", "error-provincia");
    limpiarErrorCampo("soda-plato", "error-plato");
    limpiarErrorCampo("soda-calificacion", "error-calificacion");
    limpiarErrorCampo("soda-fecha", "error-fecha");
}

// Delegación: un solo listener en la lista para los botones de todas las tarjetas.
function manejarClicTarjetas(evento) {
    const tarjeta = evento.target.closest(".tarjeta");
    if (tarjeta === null) {
        return;
    }
    const id = Number(tarjeta.dataset.id);

    if (evento.target.closest(".btn-favorita") !== null) {
        const visita = visitas.find(v => v.id === id);
        if (visita !== undefined) {
            visita.favorita = !visita.favorita;
            guardarVisitas(visitas);
            renderizarTodo();
        }
        return;
    }

    if (evento.target.closest(".btn-borrar") !== null) {
        const confirmado = window.confirm("¿Borrar esta visita del pasaporte?");
        if (confirmado) {
            visitas = visitas.filter(v => v.id !== id);
            guardarVisitas(visitas);
            renderizarTodo();
        }
    }
}

// ----- Compas de viaje (API) -----

// Pide los compas a la API y llena el select. Si falla, deja "Fui solo" con un mensaje.
async function cargarCompas() {
    mostrarCargandoCompas();
    try {
        const nombres = await obtenerCompas();
        mostrarCompas(nombres);
    } catch (error) {
        console.warn("No se pudieron cargar los compas:", error.message);
        mostrarFalloCompas();
    }
}

// ----- Eventos (todos con addEventListener) -----
formulario.addEventListener("submit", enviarVisita);

campoNombre.addEventListener("input", () => revalidarSiHayError("error-nombre", validarNombre));
campoProvincia.addEventListener("change", () => revalidarSiHayError("error-provincia", validarProvincia));
campoPlato.addEventListener("input", () => revalidarSiHayError("error-plato", validarPlato));
campoCalificacion.addEventListener("input", () => revalidarSiHayError("error-calificacion", validarCalificacion));
campoFecha.addEventListener("input", () => revalidarSiHayError("error-fecha", validarFecha));

filtroProvincia.addEventListener("change", renderizarTodo);
listaVisitas.addEventListener("click", manejarClicTarjetas);

// ----- Arranque: restaurar datos y cargar compas -----
visitas = recuperarVisitas();
renderizarTodo();
cargarCompas();

// ui.js: crea y actualiza elementos de la página.
// No guarda datos ni pide datos. Muestra los datos de usuario solo con createElement y textContent.

// ----- Mensajes de error junto a cada campo -----

// Muestra un error debajo de un campo y marca el campo como inválido para accesibilidad.
function mostrarErrorCampo(idCampo, idError, mensaje) {
    const campo = document.querySelector(`#${idCampo}`);
    const error = document.querySelector(`#${idError}`);
    campo.setAttribute("aria-invalid", "true");
    error.textContent = mensaje;
}

// Quita el error de un campo cuando ya está corregido.
function limpiarErrorCampo(idCampo, idError) {
    const campo = document.querySelector(`#${idCampo}`);
    const error = document.querySelector(`#${idError}`);
    campo.setAttribute("aria-invalid", "false");
    error.textContent = "";
}

// ----- Lista de compas (select) -----

// Mientras la API responde: el select dice "Cargando compas..." y queda deshabilitado.
function mostrarCargandoCompas() {
    const select = document.querySelector("#soda-compa");
    select.textContent = "";

    const opcion = document.createElement("option");
    opcion.textContent = "Cargando compas...";
    select.appendChild(opcion);

    select.disabled = true;
}

// Llena el select con "Fui solo" y los nombres que llegaron de la API.
function mostrarCompas(nombres) {
    const select = document.querySelector("#soda-compa");
    select.textContent = "";

    agregarOpcion(select, "Fui solo");
    nombres.forEach(nombre => agregarOpcion(select, nombre));

    select.disabled = false;
    document.querySelector("#mensaje-compas").textContent = "";
}

// Si la API falla: se deja solo "Fui solo" y se avisa con un mensaje visible.
function mostrarFalloCompas() {
    const select = document.querySelector("#soda-compa");
    select.textContent = "";
    agregarOpcion(select, "Fui solo");
    select.disabled = false;

    document.querySelector("#mensaje-compas").textContent =
        "No se pudieron cargar los compas; podés registrar la visita como 'Fui solo'.";
}

// Crea una opción y la agrega al select.
function agregarOpcion(select, texto) {
    const opcion = document.createElement("option");
    opcion.value = texto;
    opcion.textContent = texto;
    select.appendChild(opcion);
}

// ----- Tarjetas de visitas -----

// Crea una tarjeta con todos los datos de la visita.
// Cada tarjeta lleva data-id para que la delegación de eventos sepa de qué visita se trata.
function crearTarjeta(visita) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");
    if (visita.favorita) {
        tarjeta.classList.add("favorita");
    }
    tarjeta.dataset.id = visita.id;

    const titulo = document.createElement("h3");
    titulo.textContent = visita.nombre;
    tarjeta.appendChild(titulo);

    tarjeta.appendChild(crearDato("Provincia", visita.provincia));
    tarjeta.appendChild(crearDato("Plato", visita.plato));
    tarjeta.appendChild(crearDato("Calificación", "★".repeat(visita.calificacion) + "☆".repeat(5 - visita.calificacion)));
    tarjeta.appendChild(crearDato("Fecha", visita.fecha));
    tarjeta.appendChild(crearDato("Compa", visita.compa));
    tarjeta.appendChild(crearDato("¿Volvería?", visita.volveria ? "Sí" : "No"));

    const acciones = document.createElement("div");
    acciones.classList.add("acciones");

    const botonFavorita = document.createElement("button");
    botonFavorita.type = "button";
    botonFavorita.classList.add("btn-favorita");
    botonFavorita.setAttribute("aria-pressed", visita.favorita ? "true" : "false");
    botonFavorita.textContent = visita.favorita ? "Quitar favorita" : "Favorita ⭐";

    const botonBorrar = document.createElement("button");
    botonBorrar.type = "button";
    botonBorrar.classList.add("btn-borrar");
    botonBorrar.textContent = "Borrar";

    acciones.appendChild(botonFavorita);
    acciones.appendChild(botonBorrar);
    tarjeta.appendChild(acciones);

    return tarjeta;
}

// Crea una línea "Etiqueta: valor" dentro de la tarjeta.
function crearDato(etiqueta, valor) {
    const parrafo = document.createElement("p");
    parrafo.textContent = `${etiqueta}: ${valor}`;
    return parrafo;
}

// Dibuja las visitas que corresponden al filtro. Si no hay ninguna, muestra el mensaje de lista vacía.
function renderizarVisitas(visitas, provinciaFiltro) {
    const contenedor = document.querySelector("#lista-visitas");
    const mensajeVacio = document.querySelector("#lista-vacia");
    const visibles = provinciaFiltro === "Todas"
        ? visitas
        : visitas.filter(visita => visita.provincia === provinciaFiltro);

    contenedor.textContent = "";
    visibles.forEach(visita => contenedor.appendChild(crearTarjeta(visita)));

    mensajeVacio.classList.toggle("oculto", visibles.length > 0);
}

// ----- Resumen del pasaporte -----

// Escribe total de sodas, promedio (un decimal) y provincias selladas.
// Si las siete provincias tienen visita, muestra el mensaje de pasaporte completo.
function renderizarResumen(visitas, totalProvincias) {
    const total = visitas.length;
    const promedio = total === 0
        ? "—"
        : (visitas.reduce((suma, visita) => suma + visita.calificacion, 0) / total).toFixed(1);

    const provinciasSelladas = new Set(visitas.map(visita => visita.provincia)).size;

    document.querySelector("#resumen").textContent =
        `Sodas visitadas: ${total} · Calificación promedio: ${promedio} · Provincias selladas: ${provinciasSelladas} de ${totalProvincias}`;

    document.querySelector("#mensaje-completo")
        .classList.toggle("oculto", provinciasSelladas < totalProvincias);
}

// Dibuja un sello por provincia; los visitados se marcan con la clase "sellada".
function renderizarSellos(provincias, visitas) {
    const lista = document.querySelector("#sellos");
    const visitadas = new Set(visitas.map(visita => visita.provincia));
    lista.textContent = "";

    provincias.forEach(provincia => {
        const sello = document.createElement("li");
        sello.classList.add("sello");
        if (visitadas.has(provincia)) {
            sello.classList.add("sellada");
        }
        sello.textContent = visitadas.has(provincia) ? `✔ ${provincia}` : provincia;
        lista.appendChild(sello);
    });
}

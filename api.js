// api.js: único archivo que usa fetch.
// Pide la lista de compas de viaje a JSONPlaceholder.

const URL_COMPAS = "https://jsonplaceholder.typicode.com/users";

// Pide los usuarios y devuelve solo sus nombres (name).
// Si la respuesta no es correcta (no 2xx), lanza un error con el código de estado.
async function obtenerCompas() {
    const respuesta = await fetch(URL_COMPAS);

    if (!respuesta.ok) {
        throw new Error(`El servidor respondió con código ${respuesta.status}`);
    }

    const usuarios = await respuesta.json();
    return usuarios.map(usuario => usuario.name);
}

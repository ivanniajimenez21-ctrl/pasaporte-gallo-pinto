# Pasaporte Gallo Pinto de Trueno 🦥

Aplicación web para registrar las sodas que Trueno, un perezoso costarricense, visita en las siete provincias. Por cada soda se guarda con quién fue, qué comió, qué nota le puso y si volvería. La página muestra cuántas sodas lleva, su calificación promedio y cuántas provincias ya tienen sello.

## Enlaces
- *Sitio publicado:* [Abrir el Pasaporte](https://ivanniajimenez21-ctrl.github.io/pasaporte-gallo-pinto/)
- *Repositorio:* [Ver el código](https://github.com/ivanniajimenez21-ctrl/pasaporte-gallo-pinto)

## Cómo usar la app

1. Escribí el nombre de la soda, elegí la provincia, escribí el plato que pidió y poné la calificación (de 1 a 5).
2. Elegí la fecha de la visita (no puede ser futura) y el compa de viaje. Si la lista de compas no carga, dejá "Fui solo".
3. Marcá "¿Volvería?" si corresponde y presioná **Guardar visita en el pasaporte**.
4. En cada tarjeta podés marcar una visita como **Favorita** o **Borrar** (la app pide confirmación).
5. Usá el filtro para ver solo las sodas de una provincia.
6. Cuando tengas una visita en cada una de las siete provincias, aparece el mensaje de pasaporte completo.

Las visitas se guardan en el navegador. Si recargás la página, siguen ahí.

## Estructura de archivos

```
pasaporte-gallo-pinto/
├── index.html        Estructura de la página (header, main, footer y el formulario)
├── README.md         Esta documentación
├── css/
│   └── estilos.css   Estilos: paleta en :root, Flexbox y tres breakpoints
└── js/
    ├── storage.js    Guarda y recupera las visitas en localStorage
    ├── api.js        Pide la lista de compas con fetch
    ├── ui.js         Crea y actualiza lo que se ve en pantalla
    └── app.js        Estado, validación, eventos y arranque
```

### Responsabilidad de cada archivo JavaScript

- **storage.js:** es el único archivo que usa `localStorage`. La clave está en una constante y la lectura tiene `try / catch` con un valor por defecto (lista vacía).
- **api.js:** es el único archivo que usa `fetch`. Revisa `response.ok` y, si la respuesta no es correcta, lanza un error con el código de estado.
- **ui.js:** crea y actualiza elementos de la página (mensajes de error, select de compas, tarjetas, resumen y sellos). Las tarjetas se crean con `createElement` y `textContent`.
- **app.js:** guarda el estado (la lista de visitas), valida el formulario, registra los eventos con `addEventListener` y coordina los otros tres archivos al arrancar.

Los cuatro archivos se cargan con `defer` en el orden storage → api → ui → app.

## API utilizada

- **JSONPlaceholder** (sin llave): `GET https://jsonplaceholder.typicode.com/users`
- Se usa solo para llenar el select "Compa de viaje" con el nombre de cada usuario. La opción "Fui solo" siempre está disponible, incluso si la API falla.

Uso de inteligencia artificial

Esta aplicación se desarrolló con apoyo de inteligencia artificial (Claude). La IA colaboró en la propuesta inicial de la estructura del proyecto, las validaciones del formulario, la consulta de datos mediante fetch y el almacenamiento de información en localStorage. Posteriormente, el código fue revisado, probado y ajustado para cumplir con los requisitos de la práctica. También se realizaron pruebas de funcionamiento con la API real de JSONPlaceholder. La inteligencia artificial fue utilizada como herramienta de apoyo durante el desarrollo, y es mi responsabilidad comprender el funcionamiento de cada parte del código y poder explicarlo y modificarlo.

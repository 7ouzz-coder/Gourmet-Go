//SPRINT 2

class Receta {
    constructor(id, nombre, imagen){
        this.id = id;
        this.nombre = nombre;
        this.imagen = imagen;
    }

    generarHTML(){
        return `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100 shadow-sm">
                <img src="${this.imagen}" class="card-img-top" alt="${this.nombre}">
                <div class="card-body">
                    <h5 class="card-title">${this.nombre}</h5>
                    <a href="https://www.themealdb.com/meal/${this.id}" target="_blank" class="btn btn-primary">Ver Receta</a>
                </div>
                </div>
            </div>
            `;
    }
}

//seleccionar elementos del DOM
const formulario = document.querySelector('form');
const inputBusqueda = document.querySelector('#searchInput');
const contenedorResultados = document.querySelector('#contenedorResultados');

// hu-04: Busqueda funcional de recetas
formulario.addEventListener('submit', async (event) => {
    //prevenir recarga de la pagina
    event.preventDefault();

    //capturar texto ingresado
    const ingrediente = inputBusqueda.value.trim();

    //validar que no esté vacio
    if(!ingrediente) {
        mostrarMensaje('Por favor ingresa un término de búsqueda.');
        return;
    }

    //mostrar mensaje de carga
    mostrarMensaje('Por favor, ingresa un ingrediente para buscar recetas.', 'warning');

    await buscarRecetas(ingrediente);
});

//funcion para buscar recetas en la API

async function buscarRecetas(ingrediente) {
    try {
        //URL API con el ingrediente
        const url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingrediente}`;

        //Llamada con fetch y async-await
        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        //manejo de busuqedas sin resultados
        if (datos.meals === null) {
            mostrarMensaje('No se encontraron recetas para el ingrediente ingresado.', 'danger');
            return;
        }

        //renderizado dinamico de resultados
        renderizarRecetas(datos.meals);

    } catch (error) {
        console.error('Error al buscar recetas:', error);
        mostrarMensaje('Ocurrió un error al buscar recetas. Por favor, intenta nuevamente más tarde.', 'danger');
    }
}

// HU-05: Funcion para renderizar recetas dinamicamente
function renderizarRecetas(recetas) {
    //limpiar resultados previos
    contenedorResultados.innerHTML = '';

    //generar cards para cada receta
    recetas.forEach((receta) => {
        //desestructurar datos
        const { idMeal, strMeal, strMealThumb } = receta;

        //crear instancia
        const nuevaReceta = new Receta(idMeal, strMeal, strMealThumb);

        //generar html y agregar al dom
        contenedorResultados.innerHTML += nuevaReceta.generarHTML();
    });
}

//funcion para mostrar mensajes al usuario
function mostrarMensaje(mensaje, tipo = 'info') {
    contenedorResultados.innerHTML = `
        <div class="col-12">
            <div class="alert alert-${tipo}" role="alert">
                ${mensaje}
            </div>
        </div>
    `;
}
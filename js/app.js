import { getPeliculasPopulares, getGeneros, getPeliculasNombre } from "./datos.js";
import { renderPeliculas, renderGeneros } from "./render.js";

async function cargarPeliculasPopulares() {
    const peliculas = await getPeliculasPopulares();   
    renderPeliculas(peliculas);
}

async function cargarGeneros() {
    const generos = await getGeneros();   
    renderGeneros(generos);
}

const inputBusqueda = document.getElementById("inputBusqueda");

inputBusqueda.addEventListener("input",cargarPeliculasNombre)

async function cargarPeliculasNombre() {
    let peliculas = {}
    if(inputBusqueda.value === ""){
        peliculas = await getPeliculasPopulares();
    } else {
        peliculas = await getPeliculasNombre(inputBusqueda.value);
    }   
    renderPeliculas(peliculas);
}

window.addEventListener("load",function(){
    cargarPeliculasPopulares();
    cargarGeneros();
});



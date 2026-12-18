import { getPeliculasPopulares, getGeneros } from "./datos.js";
import { renderPeliculas, renderGeneros } from "./render.js";

async function cargarPeliculasPopulares() {
    const peliculas = await getPeliculasPopulares();   
    renderPeliculas(peliculas);
}

async function cargarGeneros() {
    const generos = await getGeneros();   
    renderGeneros(generos);
}

window.addEventListener("load",function(){
    cargarPeliculasPopulares();
    cargarGeneros();
});



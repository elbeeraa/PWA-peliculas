import { renderDetalles } from "./render.js";
import { getPeliculaId } from "./datos.js";

//window.location.search -> pilla los datos a partir de detalles.html
//URLSearchParams -> pilla esos datos y los transforma en un objeto para acceder a ellos facilmente
const parametros = new URLSearchParams(window.location.search);
const idPelicula = parametros.get("id"); 

async function cargarPeliculaDetalles(idPelicula){
    const pelicula = await getPeliculaId(idPelicula);
    renderDetalles(pelicula);
}

window.addEventListener('load', function(){
    cargarPeliculaDetalles(idPelicula);
});
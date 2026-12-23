import { getDatosGuardados } from "./storage.js";
import { renderPeliculas } from "./render.js";

function cargarPeliculasFavoritas(){
    const peliculas = getDatosGuardados('favoritos');
    renderPeliculas(peliculas, true);
}

window.addEventListener("load", cargarPeliculasFavoritas);
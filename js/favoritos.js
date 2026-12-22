import { getFavoritos } from "./storage.js";
import { renderPeliculas } from "./render.js";

function cargarPeliculasFavoritas(){
    const peliculas = getFavoritos();
    renderPeliculas(peliculas, true);
}

window.addEventListener("load", cargarPeliculasFavoritas);
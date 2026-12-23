import { getDatosGuardados } from "./storage.js";
import { renderPeliculas } from "./render.js";

function cargarVerMasTarde(){
    const peliculas = getDatosGuardados('verMasTarde');
    renderPeliculas(peliculas, false, true);
}

window.addEventListener("load", cargarVerMasTarde);
import { getVerMasTarde } from "./storage.js";
import { renderPeliculas } from "./render.js";

function cargarVerMasTarde(){
    const peliculas = getVerMasTarde();
    renderPeliculas(peliculas, false, true);
}

window.addEventListener("load", cargarVerMasTarde);
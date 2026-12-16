import { getPeliculasPopulares } from "./datos.js";
import { renderPeliculas } from "./render.js";

async function cargarPeliculasPopulares() {
    const peliculas = await getPeliculasPopulares();   
    renderPeliculas(peliculas);
}

cargarPeliculasPopulares();
    


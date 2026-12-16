import { getPeliculasPopulares } from "./datos.js";
import { renderMovies } from "./render.js";

async function cargarPeliculasPopulares() {
    const peliculas = await getPeliculasPopulares();   
    renderMovies(peliculas);
}
    


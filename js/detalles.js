import { renderDetalles } from "./render.js";
import { getPeliculaId } from "./datos.js";
import { alternarFavorito, alternarListaVerMasTarde } from "./storage.js";

//window.location.search -> pilla los datos a partir de detalles.html
//URLSearchParams -> pilla esos datos y los transforma en un objeto para acceder a ellos facilmente
const parametros = new URLSearchParams(window.location.search);
const idPelicula = parametros.get("id");

const botonFavorito = document.getElementById("");
const botonLista = document.getElementById("");

async function cargarPeliculaDetalles(idPelicula){
    const pelicula = await getPeliculaId(idPelicula);
    renderDetalles(pelicula);
}

window.addEventListener('load', function(){
    cargarPeliculaDetalles(idPelicula);
});

botonFavorito.addEventListener("click", alternarFavorito);
botonFavorito.style.border = "none";
    botonFavorito.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.4)";

    const favoritos = getDatosGuardados('favoritos');

    // Comprobar si la película ya es favorita
    const esFavorita = favoritos.some(favorito => favorito.id === pelicula.id);
    //Poner el estilo dependiendo de si es favorita o no
    botonFavorito.innerHTML = iconoFavorito;
    if (esFavorita) {
        botonFavorito.classList.add("favorite");
    }
    // Evento click
    botonFavorito.addEventListener("click", function() {
        const añadido = alternarFavorito(pelicula);
        if (añadido) {
            botonFavorito.classList.add("favorite");
        } else {
            botonFavorito.classList.remove("favorite");
            // Si estamos en favoritos, quitar la tarjeta
            if (esPagFavoritos) {
                tarjeta.remove();
                renderPeliculas(getDatosGuardados('favoritos'), true);
            }
        }
    });



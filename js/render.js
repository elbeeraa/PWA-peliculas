import { getFavoritos, alternarFavorito, getVerMasTarde, alternarListaVerMasTarde } from "./storage.js";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

export function renderPeliculas(peliculas, esPagFavoritos = false, esPagLista = false) {
  // Seleccionar el espacio donde aparecerán las películas
  const container = document.getElementById('peliculas-grid');
  // Limpiar el contenido anterior
  container.innerHTML = "";

  //COMPROBAR SI PELICULAS ESTÁ VACIO

  let contenedorMensaje = document.getElementById("contenedor-vacio");

  if (peliculas.length === 0) {
      contenedorMensaje.hidden = false;
      if (esPagFavoritos) {
          contenedorMensaje.textContent = "Todavía no tienes películas favoritas.";
      } else if (esPagLista) {
          contenedorMensaje.textContent = "Todavía no tienes películas en tu lista.";
      } else {
          contenedorMensaje.textContent = "No se han encontrado películas.";
      }
      return;
  } else {
      contenedorMensaje.hidden = true;
  }

  // Recorrer todas las películas recibidas
  peliculas.forEach((pelicula) => {
    // Crear una tarjeta
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("pelicula-card");

    // Crear el cartel
    const poster = document.createElement("img");

    if (pelicula.poster_path) {
      poster.src = IMAGE_URL + pelicula.poster_path;
    } else {
      poster.alt = "Cartel no disponible";
    }
    poster.alt = `Cartel de ${pelicula.title}`;

    //Crear las acciones
    const acciones = document.createElement("div");
    acciones.classList.add("acciones");

    //BOTON LISTA VER MÁS TARDE
    const botonLista = document.createElement("button");
    botonLista.style.border = "none";
    botonLista.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.4)";
    botonLista.textContent = "+";

     const verMasTardeLista = getVerMasTarde();
     const esListaVerMasTarde = verMasTardeLista.some(peliVerMasTarde => peliVerMasTarde.id === pelicula.id);
     botonLista.textContent = esListaVerMasTarde ? "x" : "+";

     botonLista.addEventListener("click", function() {
        const añadido = alternarListaVerMasTarde(pelicula);
        if (añadido) {
            botonLista.textContent = "x";
        } else {
            botonLista.textContent = "+";
            if (esPagLista) {
                tarjeta.remove();
                renderPeliculas(getVerMasTarde(), false, true);
            }
        }
    });


    //BOTON FAVORITO
    const botonFavoritos = document.createElement("button");
    botonFavoritos.style.border = "none";
    botonFavoritos.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.4)";

    const favoritos = getFavoritos();

    // Comprobar si la película ya es favorita
    const esFavorita = favoritos.some(favorito => favorito.id === pelicula.id);
    //Poner el estilo dependiendo de si es favorita o no
    botonFavoritos.textContent = esFavorita ? "★" : "☆";
    if (esFavorita) {
        botonFavoritos.classList.add("favorite");
    }
    // Evento click
    botonFavoritos.addEventListener("click", function() {
        const añadido = alternarFavorito(pelicula);
        if (añadido) {
            botonFavoritos.textContent = "★";
            botonFavoritos.classList.add("favorite");
        } else {
            botonFavoritos.textContent = "☆";
            botonFavoritos.classList.remove("favorite");
            // Si estamos en favoritos, quitar la tarjeta
            if (esPagFavoritos) {
                tarjeta.remove();
                renderPeliculas(getFavoritos(), true);
            }
        }
    });

    acciones.appendChild(botonLista);
    acciones.appendChild(botonFavoritos);

    //Crear la informacion
    const informacion = document.createElement("div");
    informacion.classList.add("pelicula-info");

    const titulo = document.createElement("h3");
    titulo.textContent = pelicula.title;

    const rating = document.createElement("span");
    rating.classList.add("rating");
    const numeroRating = Number(pelicula.vote_average).toFixed(1);
    if(numeroRating < 5.0){
      rating.classList.add("mal");
    } else if(numeroRating < 7.5 && numeroRating > 5.0){
      rating.classList.add("regular");
    } else {
      rating.classList.add("bien");
    }
    rating.textContent = numeroRating;

    informacion.appendChild(titulo, rating);

    // Introducir los elementos en la tarjeta
    tarjeta.appendChild(poster);
    tarjeta.appendChild(acciones);
    tarjeta.appendChild(informacion);

    // Introducir la tarjeta en la página
    container.appendChild(tarjeta);
  });
}

export function renderGeneros(generos) {
  const contenedorGeneros = document.getElementById("generos");
  contenedorGeneros.innerHTML = "";
  generos.forEach((genero) => {
    const boton = document.createElement("button");
    boton.textContent = genero.name;
    contenedorGeneros.appendChild(boton);
  });
}

function comprobarFavorito(pelicula, favoritos){
  return favoritos.some(favorito => favorito.id === pelicula.id);
}



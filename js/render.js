import { getFavoritos, alternarFavorito, getVerMasTarde, alternarListaVerMasTarde } from "./storage.js";

const iconoAnadir = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"> <path d="M12 5v14"></path> <path d="M5 12h14"></path> </svg>`;
const iconoEliminar = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M3 6h18"></path> <path d="M8 6V4h8v2"></path> <path d="M19 6l-1 14H6L5 6"></path>
<path d="M10 11v6"></path> <path d="M14 11v6"></path> </svg>`;
const iconoFavorito = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star preview-icon">
<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/></svg>`;
const iconoNoFavorito = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-off preview-icon">
<path d="m10.344 4.688 1.181-2.393a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.237 3.152"/><path d="m17.945 17.945.43 2.505a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a8 8 0 0 0 .4-.099"/><path d="m2 2 20 20"/></svg>`;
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

    // Crear el poster
    //Primero el enlace para poder ir a detalles
    const enlacePoster = document.createElement("a");
    enlacePoster.href = "detalles.html?id=" + pelicula.id;
    //Creo la imagen
    const poster = document.createElement("img");
    if (pelicula.poster_path) {
      poster.src = IMAGE_URL + pelicula.poster_path;
    } else {
      poster.alt = "Cartel no disponible";
    }
    poster.alt = `Cartel de ${pelicula.title}`;
    enlacePoster.appendChild(poster);

    //ACCIONES
    const acciones = document.createElement("div");
    acciones.classList.add("acciones");

    //BOTON LISTA VER MÁS TARDE
    const botonLista = document.createElement("button");
    botonLista.style.border = "none";
    botonLista.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.4)";
    botonLista.innerHTML = iconoAnadir;

     const verMasTardeLista = getVerMasTarde();
     const estaEnLista = verMasTardeLista.some(peliVerMasTarde => peliVerMasTarde.id === pelicula.id);
     botonLista.innerHTML = estaEnLista ? iconoEliminar : iconoAnadir;

     botonLista.addEventListener("click", function() {
        const añadido = alternarListaVerMasTarde(pelicula);
        if (añadido) {
            botonLista.innerHTML = iconoEliminar;
        } else {
            botonLista.innerHTML = iconoAnadir;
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
    botonFavoritos.innerHTML = iconoFavorito;
    if (esFavorita) {
        botonFavoritos.classList.add("favorite");
    }
    // Evento click
    botonFavoritos.addEventListener("click", function() {
        const añadido = alternarFavorito(pelicula);
        if (añadido) {
            botonFavoritos.classList.add("favorite");
        } else {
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

    informacion.appendChild(titulo);
    informacion.appendChild(rating);

    // Introducir los elementos en la tarjeta
    tarjeta.appendChild(enlacePoster);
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

export function renderDetalles(pelicula){
  console.log(pelicula);

  //POSTER
  const poster = document.getElementById("detalle-poster");
  if (pelicula.poster_path) {
    poster.src = IMAGE_URL + pelicula.poster_path;
  } else {
    poster.alt = "Cartel no disponible";
  }
  poster.alt = `Cartel de ${pelicula.title}`;
  console.log(poster);

  //TITULO
  const titulo = document.getElementById("detalle-titulo");
  titulo.textContent = pelicula.title;

  //AÑO
  const anio = document.getElementById("detalle-anio");
  anio.textContent = pelicula.release_date.split("-")[0];

  //GENEROS
  const generos = document.getElementById("detalle-generos");
  const genres = pelicula.genres;
  let textoGeneros = "";
  for (let i = 0; i < genres.length; i++) {
    const genero = genres[i];
    if(genero === genres[genres.length - 1]){
      textoGeneros += genero.name;
    } else {
      textoGeneros += genero.name + " - ";
    }
  }
  generos.textContent = textoGeneros;

  //DURACION
  const duracion = document.getElementById("detalle-duracion");
  duracion.textContent = pelicula.runtime + "min";

  //DESCRIPCIÓN
  const descripcion = document.getElementById("detalle-descripcion");
  descripcion.textContent = pelicula.overview;
}



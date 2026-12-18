const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

export function renderPeliculas(peliculas) {
  // Seleccionar el espacio donde aparecerán las películas
  const container = document.getElementById("peliculas-grid");
  // Limpiar el contenido anterior
  container.innerHTML = "";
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
    const botonLista = document.createElement("button");
    botonLista.textContent = "+";
    const botonFavoritos = document.createElement("button");
    botonFavoritos.textContent = "☆";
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

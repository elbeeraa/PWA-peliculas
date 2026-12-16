const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

export function renderMovies(movies) {
  // Seleccionar el espacio donde aparecerán las películas
  const container = document.getElementById("catalogGrid");

  // Limpiar el contenido anterior
  container.innerHTML = "";

  // Recorrer todas las películas recibidas
  movies.forEach((movie) => {
    // Crear una tarjeta
    const card = document.createElement("div");
    card.classList.add("movie-card");

    // Crear el cartel
    const poster = document.createElement("img");

    if (movie.poster_path) {
      poster.src = IMAGE_URL + movie.poster_path;
    } else {
      poster.alt = "Cartel no disponible";
    }

    poster.alt = `Cartel de ${movie.title}`;

    // Crear el título
    const title = document.createElement("h3");
    title.textContent = movie.title;

    // Crear el año
    const year = document.createElement("p");

    year.textContent = movie.release_date
      ? movie.release_date.substring(0, 4)
      : "Sin fecha";

    // Crear la puntuación
    const rating = document.createElement("p");

    rating.textContent = `★ ${Number(movie.vote_average).toFixed(1)}/10`;

    // Introducir los elementos en la tarjeta
    card.appendChild(poster);
    card.appendChild(title);
    card.appendChild(year);
    card.appendChild(rating);

    // Introducir la tarjeta en la página
    container.appendChild(card);
  });
}

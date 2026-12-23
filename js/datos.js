const API_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNzFlMGNkOWNlMzE3YWMxZTEyNjk0MmU2MDJhY2UzNyIsIm5iZiI6MTc5NzQyMzgwNS41NjMsInN1YiI6IjZiMjI4MmJkNDhmOTk2Zjk3MTk1ODYwYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.OHd6vQuowXHqYWc1raePnW_v-OC6i6HooQhgTnCnmkY";
const API_URL = "https://api.themoviedb.org/3";

/*ESTA FUNCIÓN LO QUE HACE ES QUE TE HACE LA CONEXIÓN CON LA API*/
async function conexionApi(endpoint) {
    /*await es que la ejecución espere a que reciba respuesta. */
    const response = await fetch(API_URL + endpoint, {
        headers: {
            Authorization: `Bearer ${API_TOKEN}`
        }
    });
    const data = await response.json();
    return data;
}

export async function getPeliculasPopulares(){
    const peliculasGuardadas = localStorage.getItem("peliculasGuardadas");

    if(!navigator.onLine && peliculasGuardadas){
        return JSON.parse(peliculasGuardadas);
    }
    const data = await conexionApi("/movie/popular?language=es-ES");
    localStorage.setItem("peliculasGuardadas", JSON.stringify(data.results));
    return data.results;
}

export async function getGeneros(){
    const data = await conexionApi("/genre/movie/list?language=es-ES");
    return data.genres;
}

export async function getPeliculasNombre(titulo){
    const data = await conexionApi(`/search/movie?query=${titulo}&language=en-ES`);
    return data.results;
}

export async function getPeliculasGenero(idGenero){
    const data = await conexionApi(`/discover/movie?with_genres=${idGenero}&language=es-ES`);
    return data.results;
}

export async function getPeliculaId(idPelicula) {
    const clave = `detalle_${idPelicula}`;
    const peliculaGuardada = localStorage.getItem(clave);
    if(!navigator.onLine && peliculaGuardada){
        return JSON.parse(peliculaGuardada);
    }
    const data = await conexionApi(`/movie/${idPelicula}?language=es-ES`);
    localStorage.setItem(clave, JSON.stringify(data));
    return data;
}


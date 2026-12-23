
// FAVORITOS----------------------------------------------------------------

function addFavorito(pelicula){
    let favoritos = getDatosGuardados('favoritos');
    favoritos.push(pelicula);
    localStorage.setItem('favoritos',JSON.stringify(favoritos));
}

function deleteFavorito(id){
    let favoritos = getDatosGuardados('favoritos');
    //Con filter vamos a guardar en un array las peliculas que no coincidan con la que queremos eliminar
    let favoritosNuevos = favoritos.filter(pelicula => pelicula.id !== id);
    localStorage.setItem('favoritos', JSON.stringify(favoritosNuevos));
}

//Función para que al darle al botón elimine de favoritos o añada a favoritos dependiendo del estado.
export function alternarFavorito(pelicula){
    let favoritos = getDatosGuardados('favoritos');
    //Con some nos devuelve true o false si favoritos lo contiene o no.
    const existe = favoritos.some(favorito => favorito.id === pelicula.id);
    if(existe){
        deleteFavorito(pelicula.id);
        return false;
    } else {
        addFavorito(pelicula);
        return true;
    }
    //Devolvemos true o false para luego saber si poner estrella blanca o amarilla en el render.
}

// MI LISTA DE VER MAS TARDE----------------------------------------------------------------


function deleteVerMasTarde(id){
    let verMasTarde = getDatosGuardados('verMasTarde');
    //Con filter vamos a guardar en un array las peliculas que no coincidan con la que queremos eliminar
    let verMasTardeNuevo = verMasTarde.filter(pelicula => pelicula.id !== id);
    localStorage.setItem('verMasTarde', JSON.stringify(verMasTardeNuevo));
}

function addVerMasTarde(pelicula){
    let verMasTarde = getDatosGuardados('verMasTarde');
    verMasTarde.push(pelicula);
    localStorage.setItem('verMasTarde',JSON.stringify(verMasTarde));
}

export function alternarListaVerMasTarde(pelicula){
    let verMasTarde = getDatosGuardados('verMasTarde');
    //Con some nos devuelve true o false si favoritos lo contiene o no.
    const existe = verMasTarde.some(peli => peli.id === pelicula.id);
    if(existe){
        deleteVerMasTarde(pelicula.id);
        return false;
    } else {
        addVerMasTarde(pelicula);
        return true;
    }
    //Devolvemos true o false para luego saber si poner x o +.
}

 export function getDatosGuardados(clave) {
    const datos = JSON.parse(localStorage.getItem(clave));
    if (datos === null) {
        return [];
    }
    return datos;
}


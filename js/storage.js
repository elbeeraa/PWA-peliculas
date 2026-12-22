function addFavorito(pelicula){
    let favoritos = getFavoritos();
    favoritos.push(pelicula);
    localStorage.setItem('favoritos',JSON.stringify(favoritos));
}

export function getFavoritos(){
    let favoritos = JSON.parse(localStorage.getItem('favoritos'));
    if(favoritos === null){
        favoritos = [];
    }
    return favoritos;
}

function deleteFavorito(id){
    let favoritos = getFavoritos();
    //Con filter vamos a guardar en un array las peliculas que no coincidan con la que queremos eliminar
    let favoritosNuevos = favoritos.filter(pelicula => pelicula.id !== id);
    localStorage.setItem('favoritos', JSON.stringify(favoritosNuevos));
}

//Función para que al darle al botón elimine de favoritos o añada a favoritos dependiendo del estado.
export function alternarFavorito(pelicula){
    let favoritos = getFavoritos();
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
import { getPeliculasPopulares, getGeneros, getPeliculasNombre, getPeliculasGenero } from "./datos.js";
import { renderPeliculas, renderGeneros } from "./render.js";

let generos = [];
const inputBusqueda = document.getElementById("inputBusqueda");
const contenedorBotonesGenero = document.getElementById("generos");


async function cargarPeliculasPopulares() {
    const peliculas = await getPeliculasPopulares();   
    renderPeliculas(peliculas);
}

async function cargarGeneros() {
    generos = await getGeneros();   
    renderGeneros(generos);
}

async function cargarPeliculasNombre() {
    let peliculas = {}
    if(inputBusqueda.value === ""){
        peliculas = await getPeliculasPopulares();
    } else {
        peliculas = await getPeliculasNombre(inputBusqueda.value);
    }   
    renderPeliculas(peliculas);
}

async function cargarPeliculasGenero(boton){

    const nombreGenero = boton.textContent;
    const genero = generos.find(genero => genero.name === nombreGenero);
    const idGenero = genero.id;

    const peliculas = await getPeliculasGenero(idGenero);
    renderPeliculas(peliculas);
}

//EVENTOS------------------------

window.addEventListener("load",function(){
    cargarPeliculasPopulares();
    cargarGeneros();
});

inputBusqueda.addEventListener("input",cargarPeliculasNombre);

contenedorBotonesGenero.addEventListener("click", function(e){
    const boton = e.target;
    cargarPeliculasGenero(boton);
});

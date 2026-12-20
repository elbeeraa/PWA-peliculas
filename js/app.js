import { getPeliculasPopulares, getGeneros, getPeliculasNombre, getPeliculasGenero } from "./datos.js";
import { renderPeliculas, renderGeneros } from "./render.js";

let generos = [];
const inputBusqueda = document.getElementById("inputBusqueda");
const contenedorBotonesGenero = document.getElementById("generos");
const enunciado = document.getElementById("enunciado");


async function cargarPeliculasPopulares() {
    const peliculas = await getPeliculasPopulares();
    enunciado.textContent = "Películas populares";
    renderPeliculas(peliculas);
}

async function cargarGeneros() {
    generos = await getGeneros();   
    renderGeneros(generos);
}

async function cargarPeliculasNombre() {
    let peliculas = [];
    if(inputBusqueda.value === ""){
       cargarPeliculasPopulares();
    } else {
        peliculas = await getPeliculasNombre(inputBusqueda.value);
        enunciado.textContent = "Películas relacionadas con: " + inputBusqueda.value;
        renderPeliculas(peliculas);
    }
}

async function cargarPeliculasGenero(boton){

    const nombreGenero = boton.textContent;
    const genero = generos.find(genero => genero.name === nombreGenero);
    const idGenero = genero.id;

    const peliculas = await getPeliculasGenero(idGenero);
    enunciado.textContent = "Películas de " + nombreGenero;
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

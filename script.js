import { barcelona, roma, paris, londres } from './ciudades.js';   //asi importamos desde otro archivo 

//OBTENER LOS ELEMENTOS DEL DOM
let enlances = document.querySelectorAll('a');   //con esto hacemos una cosulta a todos 
// los selectores que cumplan con el nombre en este caso el 'a' que en el el html es la lista de las ciudades
let tituloElemento = document.getElementById('titulo');
let subtituloElemento = document.getElementById('subtitulo');
let parrafoElemento = document.getElementById('parrafo');
let precioElemento = document.getElementById('precio');
///////////////--------------------------------------------
// INSERTAR EN EL DOM LOS VALORES 
//agregar un evento clic a cada enlace 
enlances.forEach(function (enlace) {
    enlace.addEventListener('click', function () {     //esto es igual al onClic
        //Remover el activo 
        enlances.forEach(function (enlace) {
            enlace.classList.remove('active');
        });
        //AGREGAR ACTIVE AL QUE CORRESPONDA al enlace actual
        this.classList.add('active');
        //OBTENER EL CONTENIDO CORRESPONDIENTE SEGUN EL ENLACE 
        let contenido = obtenerContenido(this.textContent);
        //MOSTRAR CONTENIDO EN EL DOM
        tituloElemento.innerHTML = contenido.titulo;
        subtituloElemento.innerHTML = contenido.subtitulo;
        parrafoElemento.innerHTML = contenido.parrafo;
        precioElemento.innerHTML = contenido.precio;
    });
});

//FUNCION PARA TRAER LA INFORMACION CORRECTA DESDE ciudades.jS
function obtenerContenido(enlace) {
    let contenido = {
        'Barcelona': barcelona,
        'Roma': roma,
        'París': paris,
        'Londres': londres
    };
    return contenido[enlace];
};
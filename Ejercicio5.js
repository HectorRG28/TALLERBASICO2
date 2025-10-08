function mostrarEnElemento(idElemento, mensaje) {
    // 1. Usa document.getElementById() para seleccionar el elemento por su ID [8-10].
    let elementoDestino = document.getElementById(idElemento); 
    
    // 2. Cambia el contenido usando .innerText o .innerHTML [8].
    if (elementoDestino) { // Verificación para asegurarse de que el elemento existe
        elementoDestino.innerText = mensaje;
    } else {
        console.error(`Error: Elemento con ID "${idElemento}" no encontrado en el DOM.`); // Usado para depuración [11]
    }
}
// Prueba del Ejercicio 5 (Llama a restar, que a su vez llama a mostrarEnElemento) [2].
restar(50, 28);
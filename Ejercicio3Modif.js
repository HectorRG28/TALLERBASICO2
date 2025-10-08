// Función original: sumar(num1, num2) - MODIFICADA para Ejercicio 4
// Ahora llama a escribirEnHtml() en lugar de usar console.log() [3].
function sumar(num1, num2) {
    let resultado = num1 + num2;
    // Pasa el resultado a la función del Ejercicio 4 para escribirlo en HTML [3].
    escribirEnHtml("Resultado de la suma (document.write): " + resultado + "<br>");
}
// Función original: restar(num1, num2) - MODIFICADA para Ejercicio 5
// Ahora llama a mostrarEnElemento() en lugar de usar console.log() [2].
function restar(num1, num2) {
    let resultado = num1 - num2;
    // Pasa el ID "resultado" y el valor calculado a la función del Ejercicio 5 [2].
    mostrarEnElemento("resultado", "Resultado de la resta (DOM): " + resultado);
}

// Nota: Las funciones multiplicar y dividir (del Ejercicio 3 [12]) mantendrían el uso de console.log()
// si solo se modificaron sumar y restar.

function multiplicar(num1, num2) {
    let resultado = num1 * num2;
    console.log("Resultado de la multiplicación: " + resultado); // Uso de console.log() para depuración [11]
}

function dividir(num1, num2) {
    if (num2 === 0) {
        console.log("No se puede dividir entre cero"); // Manejo de caso especial [12]
    } else {
        let resultado = num1 / num2;
        console.log("Resultado de la división: " + resultado);
    }
}
multiplicar(5, 4);
dividir(10, 2);
dividir(10, 0); // Prueba de caso especial
function cuadratica() {
    // Obtenemos los valores y los convertimos a números de punto flotante
    let a = parseFloat(document.getElementById('valorA').value); // Convertimos el valor de A a un número de punto flotante 
    let b = parseFloat(document.getElementById('valorB').value); 
    let c = parseFloat(document.getElementById('valorC').value);
    let display = document.getElementById('resultadoCuadratica'); // Obtenemos el elemento donde se mostrará el resultado
    // Validación: Si A es 0
    if (a === 0) { // Si A es 0, no es una ecuación cuadrática
        display.innerHTML = "Error: Si A es 0, no hay solución (no es cuadrática) intente de nuevo."; // Mostramos un mensaje de error indicando que no es una ecuación cuadrática
        return; 
    }
    // Calculamos el determinante 
    let determinante = (b * b) - (4 * a * c);

    // verificamos si el determinante es menor a 0 para que suelte un mensaje de error, ya que no hay raíces reales en ese caso
    if (determinante < 0) {
        display.innerHTML = "Error: El determinante es negativo (" + determinante + "), no existen raíces reales en la ecuación.";
    } else {
        // Calculamos las dos raíces
        let x1 = (-b + Math.sqrt(determinante)) / (2 * a); // Calculamos la primera raíz usando la fórmula general
        let x2 = (-b - Math.sqrt(determinante)) / (2 * a); // Calculamos la segunda raíz usando la fórmula general
        
        display.innerHTML = "<b>x1:</b> " + x1.toFixed(2) + " | <b>x2:</b> " + x2.toFixed(2); // Mostramos las raíces con dos decimales
    }
}
// Función para el Factorial
function Factorial() { // Obtenemos el valor del número para el cual se calculará el factorial y lo convertimos a un entero
    let n = parseInt(document.getElementById('numFactorial').value); // Obtenemos el elemento donde se mostrará el resultado del factorial
    let display = document.getElementById('resultadoFactorial'); // Validación: Si el número es negativo, mostramos un mensaje de error y salimos de la función
    if (n < 0) {
        display.innerHTML = "No existe factorial de los números negativos."; // Si el número es negativo, mostramos un mensaje de error
        return; 
    }
    let resultado = 1;
    for (let i = 1; i <= n; i++) { // Calculamos el factorial multiplicando el resultado por cada número desde 1 hasta N
        resultado = resultado * i; // Multiplicamos el resultado actual por el número i para obtener el factorial de n
    }
    display.innerHTML = "El factorial de " + n + " es: <b>" + resultado + "</b>"; // Mostramos el resultado del factorial
}
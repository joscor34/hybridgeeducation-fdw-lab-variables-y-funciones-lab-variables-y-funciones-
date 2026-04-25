// Ejercicio 3: Suma de Dos Números
// Declara una función llamada "sumar" que acepte dos parámetros (a y b) y retorne su suma

//Escribe tu función aquí

function sumar(x,y){

    let sum = 'La suma de los valores es: ' + (x + y);
    return sum;

}

let x = 20;
let y = 40;

console.log(sumar(x,y));

// Exporta la función para que pueda ser utilizada en las pruebas
module.exports = {
    sumar
};

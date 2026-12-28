// Ejercicio 3: Suma de Dos Números
// Declara una función llamada "sumar" que acepte dos parámetros (a y b) y retorne su suma

//Escribe tu función aquí
function sumar(a, b) {
    a =3;
    b = 5;
    let suma = a+b;
    let resultado = `La suma de ${a} y ${b} es: ${suma}`;
    return resultado;
}

// Exporta la función para que pueda ser utilizada en las pruebas
module.exports = {
    sumar
};

console.log(sumar());
// Ejercicio 9: Calcular el promedio de 5 números
// Declara una función llamada "calcularPromedio" que acepte 5 parámetros "n1", "n2", "n3", "n4", "n5" y devuelva el promedio de los 5 números.

//escribe tu función aquí. Recuerda que el nombre de la función debe ser exactamente "calcularPromedio" y que debe recibir exactamente 5 parámetros

function calcularPromedio(a,b,c,d,e){

    let sum = (a+b+c+d+e);
    let total= sum / 5;
    let promedio = "El promedio es: " + total;
    return promedio;
}

console.log(calcularPromedio(9,9,9,9,8));


// Exporta la función para que pueda ser utilizada en las pruebas
module.exports = {
    calcularPromedio
};

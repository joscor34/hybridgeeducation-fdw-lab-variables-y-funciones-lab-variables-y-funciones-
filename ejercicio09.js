// Ejercicio 9: Calcular el promedio de 5 números
// Declara una función llamada "calcularPromedio" que acepte 5 parámetros "n1", "n2", "n3", "n4", "n5" y devuelva el promedio de los 5 números.

//escribe tu función aquí. Recuerda que el nombre de la función debe ser exactamente "calcularPromedio" y que debe recibir exactamente 5 parámetros
function calcularPromedio(n1, n2, n3, n4, n5) {
    promedio=(n1 + n2 + n3 + n4 + n5) / 5;
    return promedio;
}
console.log(calcularPromedio(10, 20, 30, 40, 50)); // Debería retornar 30
// Exporta la función para que pueda ser utilizada en las pruebas
module.exports = {
    calcularPromedio
};

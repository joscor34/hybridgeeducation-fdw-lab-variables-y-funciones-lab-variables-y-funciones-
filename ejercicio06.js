// Ejercicio 6: Conversión de Grados Celsius a Fahrenheit
// Declara una función llamada "celsiusAFahrenheit" que acepte un parámetro "celsius" y retorne la conversión a Fahrenheit

function celsiusAFahrenheit(celsius) {
    // Aplicamos la fórmula de conversión
    const fahrenheit = (celsius * 1.8) + 32;
    
    // Retornamos el resultado
    return fahrenheit;
}


// Exporta la función para que pueda ser utilizada en las pruebas
module.exports = {
    celsiusAFahrenheit
};

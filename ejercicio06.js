// Ejercicio 6: Conversión de Grados Celsius a Fahrenheit
// Declara una función llamada "celsiusAFahrenheit" que acepte un parámetro "celsius" y retorne la conversión a Fahrenheit

//escribe tu función aquí. Recuerda que el nombre de la función debe ser exactamente "celsiusAFahrenheit"
function celsiusAFahrenheit(a){

    let celsiusToF = (a * 1.8) + 32;
    let conversion = "La conversion de " + a +"°" + " Celsius a Fahrenheit es: " + celsiusToF +"°";

    return conversion;

}

console.log(celsiusAFahrenheit(40));

// Exporta la función para que pueda ser utilizada en las pruebas
module.exports = {
    celsiusAFahrenheit
};

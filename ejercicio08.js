// Ejercicio 8: Concatenación de Cadenas
// Declara una función llamada "concatenarCadenas" que acepte dos parámetros, "cadena1" y "cadena2", y retorne la concatenación de ambas cadenas

function concatenarCadenas(cadena1, cadena2) {
    let concatenacion = cadena1 + cadena2;
    return concatenacion;
}
//Ejemplos:
// concatenarCadenas("Hola", "Mundo") => "HolaMundo"
// concatenarCadenas("Frase", "de prueba") => "Frasede prueba"

//escribe aquí tu función. Recuerda que el nombre de la función debe ser exactamente "concatenarCadenas"

// Exporta la función para que pueda ser utilizada en las pruebas
module.exports = {
    concatenarCadenas
};

// Ejercicio 10: Inversión de una Cadena
// Declara una función llamada "invertirCadena" que acepte un parámetro "cadena" y retorne la cadena invertida

// Ejemplos:
// invertirCadena("Hola Mundo") // debe retornar "odnuM aloH"
// invertirCadena("anita lava la tina") // debe retornar "anit al aval atina"

function invertirCadena(cadena) {
    let cadenaInvertida = cadena.split("").reverse().join("");
    return cadenaInvertida; 
}

// Exporta la función para que pueda ser utilizada en las pruebas
module.exports = {
    invertirCadena
};

console.log(invertirCadena("nintendo switch lite"));

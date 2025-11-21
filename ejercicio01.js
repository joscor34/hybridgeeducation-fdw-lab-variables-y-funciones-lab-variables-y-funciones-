// Ejercicio 1: Declaración de Función
// Modifica la siguiente función creando una nueva variable llamada nombre y asignándole tu nombre. 
// La función debe retornar esta nueva variable que contiene tu nombre

function obtenerNombre() {
    let nombre = "Esteban Arias";   // Aquí pones tu nombre
    return nombre;                  // Retorna la variable
}

// No modificar.
// Exporta la función para que pueda ser utilizada en otros archivos
module.exports = {
    obtenerNombre
};

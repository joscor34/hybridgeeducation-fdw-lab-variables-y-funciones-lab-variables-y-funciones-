// Ejercicio 1: Declaración de Función
// Modifica la siguiente función creando una nueva variable llamada nombre y asignándole tu nombre. La función debe retornar esta nueva variable que contiene tu nombre

function obtenerNombre(name='Frank Ocean') {
    // Escribe tu código aquí
    let user_name = "Hello, " + name;
    return user_name;
}

console.log(obtenerNombre());

// No modificar.
// Exporta la función para que pueda ser utilizada en otros archivos
module.exports = {
    obtenerNombre
};

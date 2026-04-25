// Ejercicio 2: Uso de Constantes en Funciones
// Declara una función llamada "obtenerPI" que retorne el valor 3.1416

//define tu función aquí
function obtenerPI(pi){

    let context = "Number PI: " + pi;
    return context;
}

//let pi = '3.14159265';

//obtenerPI(pi);


console.log(obtenerPI('3.14159265'));

// No modificar
// Exporta la función para que pueda ser utilizada en otros archivos
// Como ves, tu función debe tener el nombre obtenerPI
module.exports = {
    obtenerPI
};
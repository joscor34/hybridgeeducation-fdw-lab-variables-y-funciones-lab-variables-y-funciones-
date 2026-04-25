// Ejercicio 4: Función que Saluda
// Declara una función llamada "saludar" que acepte un parámetro 
// "nombre" y retorne un mensaje de saludo con la estructura "Hola, nombre!".

// Escribe tu función aquí. El nombre exacto debe ser saludar

function saludar(name){
    let message = "Hello user: " + name;
    return message;
}


console.log(saludar("Tom Yorke"));

// Exporta la función para que pueda ser utilizada en las pruebas
module.exports = {
    saludar
};

// Ejercicio 5: Área de un Rectángulo
// Declara una función llamada "calcularAreaRectangulo" que acepte dos parámetros, "ancho" y "alto", y retorne el área del rectángulo

//escribe tu función aquí. Recuerda que el nombre exacto de la función es "calcularAreaRectangulo"

function calcularAreaRectangulo(b,h){

    let area = b * h;
    let response = "El area del rectangulo es: " + (area);
    return response;
}

console.log(calcularAreaRectangulo(8,5));
// Exporta la función para que pueda ser utilizada en las pruebas
module.exports = {
    calcularAreaRectangulo
};

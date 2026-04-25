// Ejercicio 7: Comprobación de Número Par
// Declara una función llamada "esPar" que acepte un parámetro "numero" y retorne verdadero si el número es par, de lo contrario falso

//escribe tu función aquí. Recuerda que el nombre de la función debe ser exactamente "esPar"
function esPar(number){

    let n = number % 2;

    let correct = 'El numero: ' + number + ', ' + ' es par ya que el residuo es: ' + n;
    let incorrect = "El numero " + number + ', ' + 'es impar ya que el reisiduo es: ' + n;

    if(n == 0){
        return correct;
    }else{
        return incorrect;
    }

}

console.log(esPar(7));

// Exporta la función para que pueda ser utilizada en las pruebas
module.exports = {
    esPar
};

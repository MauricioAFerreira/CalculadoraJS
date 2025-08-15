console.log('Calculadora');

let operador = '*';
let num1 = 10;
let num2 = 5;
let resultado;

switch (operador) {
    case '+':
        resultado = num1 + num2;
        break;
    case '-':
        resultado = num1 - num2;
        break;
    case '*':
        resultado = num1 * num2;
        break;
    case '/':
        if (num2 === 0){
            resultado = 'Erro na divisão'
        } else {
            resultado = num1 / num2;
        }
        break;
    default:
        console.log('Insira os números')
}

console.log(resultado);
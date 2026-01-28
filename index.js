// Crie um programa que solicite a pessoa usuária para inserir números positivos e continue somando esses números até que um numero negativo seja digitado. Ao final, exiba o total da soma.


let numero 
let soma = 0

do {
    numero = parseInt(prompt("Digite um numero inteiro positivo (ou negativo para finalizar)"))

    if (numero > 0) {
        soma += numero
    }

} while (numero >= 0)

console.log(`A soma dos números é: ${soma}`)
const numero1 = document.getElementById('num1')
const numero2 = document.getElementById('num2')
const resultado = document.getElementById('result')

function Somar(){
    resultado.textContent = Number(numero1.value) + Number(numero2.value);
}
function Subtrair(){
    resultado.textContent = Number(numero1.value) - Number(numero2.value);
}
function Mult(){
    resultado.textContent = Number(numero1.value) * Number(numero2.value);
}
function Dividir(){
    resultado.textContent = Number(numero1.value) / Number(numero2.value);
}
function Maior() {
if (Number(numero1.value) > Number(numero2.value)) {
    resultado.textContent = "Número 1 é maior que número 2"
} else if (Number(numero1.value) < Number(numero2.value)){
    resultado.textContent = "Número 2 é maior"
}}
function Par(){
    if (Number(numero1.value) % Number(numero2.value) == 0) {
        resultado.textContent ="O número é Pár"
    } else {
        resultado.textContent ="O número é Ímpar"
    }
}
function Multiplo(){
    if (Number(numero1.value) % Number(numero2.value) == 0) {
        resultado.textContent = `É multiplo de ${numero2.value}`
    } else {
        resultado.textContent = "Não é multiplo"
    }
}
function Igual(){
    if (Number(numero1.value) / Number(numero2.value) == 1) {
        resultado.textContent = `O número é igual`
    } else {
        resultado.textContent = "O número é diferente"
    }
}
function ResPI(){
    if ((Number(numero1.value) + Number(numero2.value)) % 2 == 0) {
        resultado.textContent = `O resultado da soma é Pár`
    } else {
        resultado.textContent = "O resultado da soma é Ímpar"
    }
}
function Res10(){
    if ((Number(numero1.value) + Number(numero2.value)) > 10) {
        resultado.textContent = `O resultado da soma é maior que 10`
    } else {
        resultado.textContent = "O resultado da soma é menor que 10"
    }
}
function nmparimpar(){
    let mensagem1 = ""
    if (Number(numero1.value) % 2 == 1) {
        mensagem1 = 'O primeiro número é Ímpar'
    } else {
        mensagem1 = 'O primeiro número é par'
    }

    let mensagem2 = ""
    if (Number(numero2.value) % 2 == 0) {
        mensagem2 = 'O segundo número é par'
    } else {
        mensagem2 = 'O segundo número é ímpár'
    }
    
    resultado.textContent = `${mensagem1} e ${mensagem2}`
}
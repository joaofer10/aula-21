// declaração de um procedimento chamada 'mostrarMensagem'
function mostrarMensagem(){   
    console.log('Bem vindo')
    console.log('frase generica 2')
    console.log('frase generica 3')
}
mostrarMensagem()
console.log(' ')
mostrarMensagem()
console.log(' ')
mostrarMensagem()

// declaração de uma função chamada "somar"

function calculadora(){
    let n1 = Number(prompt('digite um numero'))
    let n2 = Number(prompt('digite um numero'))
    let pergunta = prompt('digite o numero do que vc deseja: \n1=somar \n2=multiplicação \n3=divisão \n4=subtração')

    if (pergunta === "1") {
       // O "return" envia o resultado de volta para quem chamou a função
        return n1 + n2
    } else if (pergunta === "2"){
        return n1 * n2
    } else if(pergunta === "3"){
        return n1 / n2
    } else if(pergunta === "4"){
        return n1 - n2
    }
     else{
        console.log("erro")
    }
}
let resultado = calculadora()
console.log(resultado)

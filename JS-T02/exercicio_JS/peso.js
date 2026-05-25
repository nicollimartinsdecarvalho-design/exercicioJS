
// Solicita a altura e o peso do usuário
let altura = parseFloat(prompt("Digite sua altura em metros:"));
let peso = parseFloat(prompt("Digite seu peso em quilogramas:"));

// Calcula o IMC
let imc = peso / (altura * altura);

// Exibe o valor do IMC
console.log("Seu IMC é:", imc.toFixed(2));

// Verifica se está dentro do intervalo saudável
if (imc >= 18.5 && imc <= 24.9) {
    console.log("Seu IMC está dentro do intervalo saudável.");
} else {
    console.log("Seu IMC não está dentro do intervalo saudável.");
}



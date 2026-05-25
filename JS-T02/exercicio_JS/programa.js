
// Solicita a idade do usuário
let idade = parseInt(prompt("Digite sua idade: "));

// Verifica a faixa etária
if (idade < 18) {
    console.log("Você é menor de idade.");
} else if (idade >= 18 && idade < 60) {
    console.log("Você é adulto.");
} else {
    console.log("Você é idoso.");
}


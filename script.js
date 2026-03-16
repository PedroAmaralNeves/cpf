function calcularDV(num) {
    let peso = num.length + 1;
    let soma = 0;
    for (let i = 0; i < num.length; i++) {
        soma += num[i] * peso--;
    }
    let resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
}

function gerarCPF() {
    let cpf = [];
    for (let i = 0; i < 9; i++) {
        cpf.push(Math.floor(Math.random() * 10));
    }

    cpf.push(calcularDV(cpf)); // 1º dígito
    cpf.push(calcularDV(cpf)); // 2º dígito

    let formatado = cpf.join('').replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
    document.getElementById('cpf-output').innerText = formatado;
}
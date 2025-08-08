function somar() {
    const num1 = document.querySelector("#n1").value;
    const num2 = document.querySelector("#n2").value;

    const soma = Number(num1) + Number(num2);

    document.querySelector("#resultado").innerText = `Resultado: ${soma}`;
}

function limparInputs() {
    document.querySelector("#n1").value = '';
    document.querySelector("#n2").value = '';
    document.querySelector("#resultado").innerText = '';
}

document.querySelector("#botao-somar").onclick = somar;
document.querySelector("button[onclick='limparInputs()']").onclick = limparInputs;
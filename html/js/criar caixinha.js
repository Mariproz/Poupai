document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("formCaixinha");
    const campoNome = document.getElementById("nome");
    const campoMeta = document.getElementById("meta");
    const campoValorInicial = document.getElementById("valorInicial");
    formulario.addEventListener("submit", function (event) {
        event.preventDefault();
        const nome = campoNome.value.trim();
        const meta = Number(campoMeta.value);
        const valorInicial = Number(campoValorInicial.value);
        if (nome === "") {
            alert("Digite o nome da sua caixinha!");
            return;
        }
        if (!Number.isFinite(meta) || meta <= 0) {
            alert("Digite um valor de meta válido!");
            return;
        }
        if (!Number.isFinite(valorInicial) || valorInicial < 0) {
            alert("Digite um valor inicial válido!");
            return;
        }
        if (valorInicial > meta) {
            alert("O valor inicial não pode ser maior que a meta!");
            return;
        }
        let caixinhas = JSON.parse(
            localStorage.getItem("caixinhas")
        ) || [];
        const novaCaixinha = {
            id: Date.now(),
            nome: nome,
            meta: meta,
            valorGuardado: valorInicial,
            dataDeposito: ""
        };
        caixinhas.push(novaCaixinha);
        localStorage.setItem(
            "caixinhas",
            JSON.stringify(caixinhas)
        );
        alert("Caixinha criada com sucesso! 🎉");
        formulario.reset();
        window.location.href = "investimentos.html";
    });
});
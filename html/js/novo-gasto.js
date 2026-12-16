const formulario = document.getElementById("formGasto");

const campoNome = document.getElementById("nome");
const campoData = document.getElementById("data");
const campoValor = document.getElementById("valor");
const campoCategoria = document.getElementById("categoria");

const campoCategoriaPersonalizada = document.getElementById("categoriaPersonalizada");
const areaOutraCategoria = document.getElementById("outraCategoria");

campoCategoria.addEventListener("change", function() {

    if (campoCategoria.value === "Outros") {
        areaOutraCategoria.style.display = "block";
    } else {
        areaOutraCategoria.style.display = "none";
    }

});

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = campoNome.value;
    const data = campoData.value;
    const valor = Number(campoValor.value);

    let categoria = campoCategoria.value;

    if (nome === "" || data === "" || valor <= 0 || categoria === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (categoria === "Outros") {

        categoria = campoCategoriaPersonalizada.value;

        if (categoria === "") {
            alert("Digite o nome da categoria!");
            return;
        }

    }

    let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

    let saldoInicial = Number(localStorage.getItem("saldoInicial")) || 0;

    let saldoAtual = Number(localStorage.getItem("saldoAtual"));

    if (localStorage.getItem("saldoAtual") === null) {
        saldoAtual = saldoInicial;
    }

    if (valor > saldoAtual) {
        alert("Saldo insuficiente!");
        return;
    }

    const novoGasto = {
        nome: nome,
        data: data,
        valor: valor,
        categoria: categoria
    };

    gastos.push(novoGasto);

    localStorage.setItem("gastos", JSON.stringify(gastos));

    saldoAtual = saldoAtual - valor;

    localStorage.setItem("saldoAtual", saldoAtual);

    alert("Gasto cadastrado com sucesso!");

    window.location.href = "adicionar-gasto.html";

});
const nomeCache = "PouPAI-v1";

const arquivos = [
    "./",
    "./index.html",
    "./adicionar-gasto.html",
    "./adicionar.html",
    "./criar caixinha.html",
    "./novo gasto.html",
    "./extrato.html",
    "./investimentos.html",
    "./manifest/manifest.json",
    "./image/IconePouPai-192.png",
    "./image/IconePouPai-512.png",
    "./css/style.css",
    "./css/gastos.css",
    "./css/extrato.css",
    "./css/investimentos.css",
    "./css/novo-gasto.css",
    "./css/criar caixinha.css",
    "./js/Script.js",
    "./js/gastos.js",
    "./js/extrato.js",
    "./js/investimento.js",
    "./js/novo-gasto.js",
    "./js/adicionar.js",
    "./js/adicionar-gastos.js",
    "./js/criar caixinha.js"
];

self.addEventListener("install", function (evento) {

    evento.waitUntil(
        caches.open(nomeCache).then(function (cache) {
            return cache.addAll(arquivos);
        })
    );

});

self.addEventListener("fetch", function (evento) {

    if (evento.request.method !== "GET") {
        return;
    }

    evento.respondWith(
        caches.match(evento.request).then(function (resposta) {
            return resposta || fetch(evento.request);
        })
    );

});

if ("serviceWorker" in navigator) {

    navigator.serviceWorker.register("./sw.js")

    .then(function () {
        console.log("Service Worker registrado!");
    })

    .catch(function (erro) {
        console.log("Erro ao registrar:", erro);
    });

}
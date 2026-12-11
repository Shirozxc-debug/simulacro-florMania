// 1. Al pasar el cursor sobre "Envía Flores", el texto cambia a "Envía Bouquets"
const linkEnviaFlores = document.getElementById("envia-flores");

linkEnviaFlores.addEventListener("mouseover", function () {
    this.textContent = "Envía Bouquets";
});

linkEnviaFlores.addEventListener("mouseout", function () {
    this.textContent = "Envía Flores";
});

const btnLogin = document.getElementById("btn-login");

btnLogin.addEventListener("click", function () {
    alert("Bienvenido a la tienda de flores");
});

const botonesComprar = document.querySelectorAll(".btn-comprar");

botonesComprar.forEach(function (boton) {
    boton.addEventListener("click", function () {
        this.style.display = "none";
    });
});
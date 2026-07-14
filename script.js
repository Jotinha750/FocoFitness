const botaoComece = document.querySelector("#btnComece");
const secaoContato = document.querySelector("#contato");

botaoComece.addEventListener("click", function () {
    secaoContato.scrollIntoView({
        behavior: "smooth"
    });
});

// MENU HAMBÚRGUER

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

menuToggle.addEventListener("click", () => {
    menu.classList.toggle("ativo");

    if (menu.classList.contains("ativo")) {
        menuToggle.innerHTML = "✕";
    } else {
        menuToggle.innerHTML = "☰";
    }
});

// Fecha o menu ao clicar em um link

document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("ativo");
        menuToggle.innerHTML = "☰";
    });
});
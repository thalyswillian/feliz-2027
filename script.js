const botaoRevelar = document.getElementById('revelar');
const mensagem = document.getElementById('mensagem');

botaoRevelar.addEventListener("click", function () {
    mensagem.classList.remove('escondida');
    botaoRevelar.classList.add('escondida');
});
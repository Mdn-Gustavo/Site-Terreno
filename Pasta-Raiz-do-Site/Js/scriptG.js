const botaoProsseguir = document.querySelector('.prosseguir_botao');
const secaoCards = document.querySelector('#cards');

if (botaoProsseguir && secaoCards){

  botaoProsseguir.addEventListener('click', () =>{
  secaoCards.scrollIntoView({
    behavior: 'smooth'
  });
});
}
const botoesCards = document.querySelectorAll('.acessar_botao');

botoesCards.forEach(botao =>{
  botao.addEventListener('click', () => {
    window.location.href = "contato.html";
  });
});
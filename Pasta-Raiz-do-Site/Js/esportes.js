document .addEventListener('DOMContentLoaded', () => {
  const saibaMaisBotao = document.querySelector('.saiba_mais_esportes_botao');
  const proximaSecao = document.querySelector('#detalhes_esportes');

  if (saibaMaisBotao && proximaSecao){
    saibaMaisBotao.addEventListener('click', () => {
      proximaSecao.scrollIntoView({
        behavior: 'smooth'
      })
    })
  }
})
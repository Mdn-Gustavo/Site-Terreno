const botaoPressionar = document.querySelector('.participar_botao');
const secaoDestino = document.querySelector('#festa_sexta');

if (botaoPressionar && secaoDestino){

  botaoPressionar.addEventListener('click', () =>{
    secaoDestino.scrollIntoView({
      behavior: 'smooth'
    })
  })
}

const botaoRegulamento = document.querySelector('.detalhes_evento_verde .botao saiba_mais');

if (botaoRegulamento){
  botaoRegulamento.addEventListener('click', () => {
    window.location.href = 'contato.html';
  });
}
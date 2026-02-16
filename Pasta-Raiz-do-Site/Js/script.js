document.addEventListener('DOMContentLoaded', () => {
  const btnReceber = document.getElementById('btn-receber')

  const tituloCpf = document.querySelector('.login-title')
  const inputCpf = document.querySelector('.cpf-input')
  const tituloChave = document.querySelector('.pref-title')
  const tituloOption = document.querySelector('.pref-options')

  const extraContainer = document.createElement('div')
  extraContainer.classList.add('extra-container')
  extraContainer.style.marginTop = '16px'

  btnReceber.parentNode.insertBefore(extraContainer, btnReceber)

  btnReceber.addEventListener('click', () => {
    const selected = document.querySelector('input[name="canal"]:checked')
    if (!selected) return

    const tipo = selected.value

    if (tituloCpf) tituloCpf.style.display = 'none'
    if (inputCpf) inputCpf.style.display = 'none'
    if (tituloChave) tituloChave.style.display = 'none'
    if (tituloOption) tituloOption.style.display = 'none'

    extraContainer.innerHTML = ''

    if (tipo === 'email') {
      extraContainer.innerHTML = `
        <label class="extra-label">
          Informe seu e-mail:
          <input
            type="email"
            class="extra-input-field"
            placeholder="seuemail@exemplo.com"
          >
        </label>
      `
    } else if (tipo === 'sms') {
      extraContainer.innerHTML = `
        <label class="extra-label">
          Informe seu número de celular:
          <input
            type="tel"
            class="extra-input-field"
            placeholder="(41) 99999-9999"
          >
        </label>
      `
    }
    btnReceber.textContent = 'Receber chaves de acesso'
  })
})

document.addEventListener('DOMContentLoaded', () => {
  const btnSolicitar = document.getElementById('btn-solicitar')
  const inputData = document.getElementById('ag-data')
  const inputHora = document.getElementById('ag-hora')
  const info = document.getElementById('agendamento-info')

  btnSolicitar.addEventListener('click', () => {
    const data = inputData.value
    const hora = inputHora.value

    if (!data || !hora) {
      info.textContent = 'Preencha data e hora antes de solicitar.'
      info.style.color = 'red'
      return
    }

    const [ano, mes, dia] = data.split('-')
    const dataBr = `${dia}/${mes}/${ano}`

    info.style.color = '#000'
    info.textContent = `Horário solicitado: ${dataBr} às ${hora}`
  })
})

document.addEventListener('DOMContentLoaded', () => {

    const btnCadastrar = document.getElementById('btn-cadastrar');
    const confirmArea = document.getElementById('confirm-area');

    btnCadastrar.addEventListener('click', () => {
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const senha = document.getElementById('senha').value.trim();

        if (!nome || !email || !senha) {
            alert("Por favor, preencha todos os campos!");
            return;
        }

        btnCadastrar.style.display = "none";

        confirmArea.innerHTML = `
            <p class="field-label" style="margin-top: 12px;">
                Confirme sua senha: <strong>${senha}</strong>
            </p>
            <button class="btn-submit" id="btn-confirmar">
                CONFIRMAR
            </button>
        `;

        const btnConfirmar = document.getElementById('btn-confirmar');

        btnConfirmar.addEventListener('click', () => {
            alert("Cadastro confirmado! Redirecionando...");
            setTimeout(() => {
                window.location.href = "professor.html";
            }, 900);
        });
    });

});

document.getElementById("btn-contato").addEventListener("click", () => {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const motivo = document.getElementById("motivo").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const confirmar = document.getElementById("confirmar").checked;

    if (!nome || !email || !motivo || !mensagem || !confirmar) {
        alert("Preencha todos os campos e marque os termos!");
        return;
    }

    alert("Mensagem enviada com sucesso!\nAgradecemos o contato!");
});

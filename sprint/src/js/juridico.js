function mostraMensagem() {
    // 1. Captura os elementos do seu HTML pelos IDs existentes
    const nomeInput = document.getElementById('nome');
    const mensagemOutput = document.getElementById('mensagem-sucesso'); // Precisaremos criar este elemento via JS para não mexer no HTML

    // 2. Previne o comportamento padrão (recarregar a página)
    // Como o botão é type="submit", precisamos impedir que o form limpe a tela antes de vermos a mensagem
    if (event) {
        event.preventDefault();
    }

    const nome = nomeInput.value.trim();

    // 3. Validação básica
    if (nome === "") {
        alert("Por favor, preencha o seu nome completo.");
        return;
    }

    // 4. Exibe a mensagem personalizada
    // Vamos usar um 'alert' para ser imediato, ou inserir um texto dinâmico abaixo do formulário
    const textoBoasVindas = `Bem vindo, ${nome}, você será respondido em breve!`;
    
    alert(textoBoasVindas);

    // DICA: Se quiser que o texto apareça NA PÁGINA sem mudar o HTML original,
    // o JS pode criar um parágrafo novo na hora:
    let feedback = document.getElementById('feedback-js');
    if (!feedback) {
        feedback = document.createElement('p');
        feedback.id = 'feedback-js';
        feedback.style.marginTop = '20px';
        feedback.style.textAlign = 'center';
        feedback.style.color = '#00334e';
        feedback.style.fontWeight = 'bold';
        // Insere o parágrafo no final da form-container
        document.querySelector('.form-container').appendChild(feedback);
    }
    feedback.innerText = textoBoasVindas;

    // 5. Limpa o formulário após o envio
    document.querySelector('form').reset();
}

// 1. Seleciona o botão e o container principal

function mostrarMensagem() {
    // Selecionamos o container que envolve os botões
    const container = document.querySelector('.btn-custom');
    
    // Substituímos o conteúdo dele pela sua frase
    container.innerHTML = `
        <div style="color: white; text-align: center; padding: 20px;">
            <h1>Obrigado!</h1>
            <p>Seus dados foram enviados com sucesso.</p>
        </div>
    `;
}
function gerarTicket(){
    const nomeRaw = document.getElementById("input-nome").value;
    // validação: nome mínimo de 3 caracteres
    if (nomeRaw.trim().length < 3) {
        alert('Erro: o nome deve conter ao menos 3 caracteres');
        return;
    }

    const partes = nomeRaw.trim().split(" ").filter(p => p.length > 0);
    const primeiroNome = partes[0].toUpperCase();
    const ultimoNome = partes[partes.length - 1].toUpperCase();
    const nomeFormatado = `${primeiroNome} ${ultimoNome}`;

    // instanciar nosso objeto  
    const dataAtual = new Date();
    const dataPrazo = new Date();
    const urgencia = document.getElementById('select-urgencia').value;
    switch (urgencia) {
        case 'alta':
            dataPrazo.setDate(dataAtual.getDate() + 2);
            break;
        case 'media':
            dataPrazo.setDate(dataAtual.getDate() + 7);
            break;
        case 'baixa':
            dataPrazo.setDate(dataAtual.getDate() + 10);
            break;
        default:
            dataPrazo.setDate(dataAtual.getDate() + 7);
    }

    document.getElementById('out-nome').innerText = nomeFormatado;
    document.getElementById('out-data').innerText = dataAtual.toLocaleDateString('pt-BR');
    document.getElementById('out-prazo').innerText = dataPrazo.toLocaleDateString('pt-BR');
   
    document.getElementById('ticket-resultado').style.display = 'block';
}
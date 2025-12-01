function calcularResultado() {
    let respostas = document.querySelectorAll("input[type='radio']:checked");
    
    if (respostas.length < 4) {
        alert("Por favor, responda todas as perguntas.");
        return;
    }

    let contagem = { A: 0, B: 0, C: 0, D: 0 };

    respostas.forEach(resposta => {
        contagem[resposta.value]++;
    });

    let maisEscolhida = Object.keys(contagem).reduce((a, b) => contagem[a] > contagem[b] ? a : b);

    const imagemEmpreendedorismo = '<img src="img/imagem.png" alt="Imagem de Empreendedorismo" style="width: 80vw; height: auto; margin-bottom: 1em;">';

    switch (maisEscolhida) {
        case "A":
            document.getElementById("result").innerHTML = `
                ${imagemEmpreendedorismo}
                <h3>O AUTÊNTICO GASTADOR</h3>
                <p>Gasta sem pensar no amanhã e guardar dinheiro ainda nem passa pela sua cabeça.</p>
            `;
            break;
        case "B":
            document.getElementById("result").innerHTML = `
                ${imagemEmpreendedorismo}
                <h3>VOCÊ É UM GASTADOR</h3>
                <p>Gosta de gastar, mas se arrepende às vezes e pensa em mudar.</p>
            `;
            break;
        case "C":
            document.getElementById("result").innerHTML = `
                ${imagemEmpreendedorismo}
                <h3>PENSANDO EM COMEÇAR A POUPAR</h3>
                <p>Tem tentado poupar, mas ainda tem dificuldades de colocar isso em prática.</p>
            `;
            break;
        case "D":
            document.getElementById("result").innerHTML = `
                ${imagemEmpreendedorismo}
                <h3>É UM POUPADOR INICIANTE</h3>
                <p>Tem conseguido tomar decisões estratégicas pensando no dinheiro e na prioridade que possui. 
                Em alguns momentos consegue poupar, mas ainda precisa melhorar os hábitos para ser um poupador nato.</p>
            `;
            break;
    }

}
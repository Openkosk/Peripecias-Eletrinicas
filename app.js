let listaNumeroEscolido = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
    //Éssa função garda essa ação para facilitar as auteraçoe no HTML.
function exibirTextoNaTela(tag , texto) {
    let titulo = document.querySelector(tag);
    titulo.innerHTML = texto;
    responsiveVoice.speak(texto,'Brazilian Portuguese Female',{rate:1.2});
}

function exibirMensagemInicial() {
    exibirTextoNaTela('H1', 'peripecias eletronicas');
    exibirTextoNaTela('p', 'escolha um numero de 1 a 10');     
}

exibirMensagemInicial()
    // Cria a função que serve pra criar uma ação dentro do programa.function é uma ação armazenada dentro do computador.
function verificarChute() {
    let chute = document.querySelector('input').value; 
    if (chute == numeroSecreto){
        exibirTextoNaTela('H1','Você é do balacubacu');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você acertou, parabens, com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if(chute > numeroSecreto){
            exibirTextoNaTela('p','O numero secreto é menor.');
        } else {
            exibirTextoNaTela('p','O numero secreto é maior.');
        }
        tentativas++;
        limparCampo();
    }
} 

function gerarNumeroAleatorio() {
   let numeroSorteado = parseInt(Math.random() * numeroLimite + 1);
   let quantidadeDeElementosNaLirta = listaNumeroEscolido.length;

    if(quantidadeDeElementosNaLirta == numeroLimite) {
        listaNumeroEscolido = [];
    }

   if(listaNumeroEscolido.includes(numeroSorteado)) {
    return gerarNumeroAleatorio();
  } else {
    listaNumeroEscolido.push(numeroSorteado);
    console.log(listaNumeroEscolido);
    return numeroSorteado;
  }
}

function limparCampo() {
     chute = document.querySelector('input');
     chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;  
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}
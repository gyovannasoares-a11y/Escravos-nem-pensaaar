
const perguntas = [
  {
    pergunta: "1. O que significa Consciência Negra?",
    opcoes: [
      "Uma comemoração sem relação com a história",
      "A valorização da história, cultura e identidade negra",
      "Uma data criada para substituir outras culturas",
      "Uma festa exclusivamente escolar"
    ],
    correta: 1,
    explicacao: "A Consciência Negra valoriza a história, a cultura, a identidade e a contribuição da população negra, além de promover a reflexão sobre o racismo."
  },
  {
    pergunta: "2. Em qual data é celebrado o Dia da Consciência Negra no Brasil?",
    opcoes: ["7 de setembro", "15 de novembro", "20 de novembro", "13 de maio"],
    correta: 2,
    explicacao: "O dia 20 de novembro faz referência à morte de Zumbi dos Palmares, em 1695."
  },
  {
    pergunta: "3. Quem foi Zumbi dos Palmares?",
    opcoes: [
      "Um imperador português",
      "Uma liderança do Quilombo dos Palmares",
      "Um explorador europeu",
      "Um presidente brasileiro"
    ],
    correta: 1,
    explicacao: "Zumbi foi uma das principais lideranças do Quilombo dos Palmares e se tornou símbolo da resistência à escravidão."
  },
  {
    pergunta: "4. O que eram os quilombos?",
    opcoes: [
      "Fortificações portuguesas",
      "Locais de comércio europeu",
      "Comunidades formadas principalmente por pessoas negras que resistiam à escravidão",
      "Escolas militares"
    ],
    correta: 2,
    explicacao: "Os quilombos eram comunidades de resistência, liberdade e organização social. Palmares foi um dos mais conhecidos."
  },
  {
    pergunta: "5. Em que ano foi assinada a Lei Áurea?",
    opcoes: ["1822", "1888", "1890", "1900"],
    correta: 1,
    explicacao: "A Lei Áurea foi assinada em 13 de maio de 1888 e aboliu juridicamente a escravidão no Brasil."
  },
  {
    pergunta: "6. Quem assinou a Lei Áurea?",
    opcoes: ["Dom Pedro I", "Princesa Isabel", "Getúlio Vargas", "Zumbi dos Palmares"],
    correta: 1,
    explicacao: "A princesa Isabel assinou a Lei Áurea. A abolição, porém, não foi acompanhada de políticas suficientes de inclusão."
  },
  {
    pergunta: "7. Qual escritora escreveu Quarto de Despejo?",
    opcoes: ["Clarice Lispector", "Carolina Maria de Jesus", "Cecília Meireles", "Lygia Fagundes Telles"],
    correta: 1,
    explicacao: "Carolina Maria de Jesus registrou em seu diário a vida na favela, a fome e a desigualdade social."
  },
  {
    pergunta: "8. Qual foi a importância de Dandara dos Palmares?",
    opcoes: [
      "Foi uma liderança associada à resistência em Palmares",
      "Foi uma rainha portuguesa",
      "Foi uma escritora do século XXI",
      "Foi uma exploradora"
    ],
    correta: 0,
    explicacao: "Dandara é lembrada por sua participação na resistência de Palmares, embora existam poucos registros históricos detalhados sobre sua vida."
  },
  {
    pergunta: "9. O que é racismo?",
    opcoes: [
      "Uma brincadeira",
      "Uma forma de discriminação baseada em raça ou cor",
      "Uma tradição cultural",
      "Uma opinião sem consequências"
    ],
    correta: 1,
    explicacao: "O racismo envolve discriminação, exclusão e desigualdade baseadas em raça ou cor."
  },
  {
    pergunta: "10. Qual lei tornou obrigatório o ensino de História e Cultura Afro-Brasileira nas escolas?",
    opcoes: ["Lei 10.639/2003", "Lei Áurea", "Lei 7.716/1989", "Lei 12.288/2010"],
    correta: 0,
    explicacao: "A Lei 10.639/2003 alterou a legislação educacional para incluir o ensino de História e Cultura Afro-Brasileira."
  },
  {
    pergunta: "11. O que é o Estatuto da Igualdade Racial?",
    opcoes: [
      "Uma lei que trata apenas de esportes",
      "A Lei 12.288/2010, que busca garantir igualdade de oportunidades",
      "Uma regra de trânsito",
      "Um documento de identificação"
    ],
    correta: 1,
    explicacao: "O Estatuto da Igualdade Racial estabelece medidas para combater a discriminação e promover a igualdade de oportunidades."
  },
  {
    pergunta: "12. Quem foi Machado de Assis?",
    opcoes: [
      "Um cientista francês",
      "Um importante escritor brasileiro",
      "Um líder militar português",
      "Um pintor italiano"
    ],
    correta: 1,
    explicacao: "Machado de Assis foi um escritor brasileiro, autor de obras como Dom Casmurro e Memórias Póstumas de Brás Cubas."
  },
  {
    pergunta: "13. O que significa resistência negra na história do Brasil?",
    opcoes: [
      "Aceitação obrigatória da escravidão",
      "Lutas e ações pela liberdade, dignidade e direitos",
      "Apoio ao tráfico de pessoas",
      "Abandono das tradições culturais"
    ],
    correta: 1,
    explicacao: "A resistência ocorreu de muitas formas: fugas, quilombos, revoltas, preservação cultural e ações judiciais."
  },
  {
    pergunta: "14. O que foi a Lei do Ventre Livre, de 1871?",
    opcoes: [
      "Uma lei que libertou todas as pessoas escravizadas",
      "Uma lei que declarou livres os filhos de mulheres escravizadas nascidos a partir daquela data, sob condições",
      "Uma lei que criou os quilombos",
      "Uma lei que proibiu a educação"
    ],
    correta: 1,
    explicacao: "A lei declarou livres os filhos de mulheres escravizadas nascidos a partir de sua aprovação, mas manteve limitações e formas de tutela."
  },
  {
    pergunta: "15. Qual é uma contribuição da cultura afro-brasileira?",
    opcoes: [
      "Apenas a culinária",
      "Apenas a música",
      "Música, dança, culinária, linguagem, religião e muitas outras expressões",
      "Nenhuma contribuição cultural"
    ],
    correta: 2,
    explicacao: "A cultura afro-brasileira está presente em inúmeras áreas da vida cotidiana e da identidade nacional."
  },
  {
    pergunta: "16. O que é injúria racial?",
    opcoes: [
      "Um elogio",
      "Uma ofensa à dignidade de alguém relacionada à raça, cor, etnia ou procedência nacional",
      "Uma competição esportiva",
      "Uma regra escolar"
    ],
    correta: 1,
    explicacao: "A Lei 14.532/2023 passou a tratar a injúria racial como crime de racismo na Lei 7.716/1989."
  },
  {
    pergunta: "17. Qual é uma das formas de enfrentar o racismo?",
    opcoes: [
      "Ignorar toda discriminação",
      "Compartilhar estereótipos",
      "Educação, denúncia, respeito e promoção da igualdade",
      "Impedir o acesso à informação"
    ],
    correta: 2,
    explicacao: "O enfrentamento ao racismo exige educação, conscientização, responsabilização e ações concretas."
  },
  {
    pergunta: "18. O que é trabalho análogo à escravidão?",
    opcoes: [
      "Qualquer trabalho cansativo",
      "Situações previstas em lei, como trabalho forçado, condições degradantes ou jornada exaustiva",
      "Todo trabalho doméstico",
      "Todo trabalho rural"
    ],
    correta: 1,
    explicacao: "O artigo 149 do Código Penal define condições que caracterizam a redução de alguém à condição análoga à de escravo."
  },
  {
    pergunta: "19. Quem foi Lélia Gonzalez?",
    opcoes: [
      "Uma intelectual e ativista brasileira",
      "Uma imperatriz europeia",
      "Uma atleta olímpica",
      "Uma personagem fictícia"
    ],
    correta: 0,
    explicacao: "Lélia Gonzalez foi uma intelectual, professora e ativista fundamental para os estudos sobre racismo e feminismo negro."
  },
  {
    pergunta: "20. Qual é o principal objetivo de estudar a Consciência Negra?",
    opcoes: [
      "Criar divisões entre pessoas",
      "Valorizar a história negra, combater o racismo e promover igualdade",
      "Esquecer a história do Brasil",
      "Estudar apenas o passado"
    ],
    correta: 1,
    explicacao: "Estudar a Consciência Negra ajuda a reconhecer a história, valorizar a diversidade e construir uma sociedade mais justa."
  }
];

let indice = 0;
let pontos = 0;
let respondeu = false;

const elementoPergunta = document.getElementById("pergunta");
const elementoAlternativas = document.getElementById("alternativas");
const elementoExplicacao = document.getElementById("explicacao");
const elementoProgresso = document.getElementById("progresso");
const elementoPontuacao = document.getElementById("pontuacao");
const elementoBarra = document.getElementById("barra-progresso");
const botaoProximo = document.getElementById("proximo");
const elementoResultado = document.getElementById("resultado");

function mostrarPergunta() {
  respondeu = false;

  const atual = perguntas[indice];

  elementoPergunta.textContent = atual.pergunta;
  elementoAlternativas.innerHTML = "";
  elementoExplicacao.textContent = "";
  elementoExplicacao.classList.remove("visivel");
  elementoProgresso.textContent = `Pergunta ${indice + 1} de ${perguntas.length}`;
  elementoPontuacao.textContent = `Pontos: ${pontos}`;
  elementoBarra.style.width = `${(indice / perguntas.length) * 100}%`;

  botaoProximo.disabled = true;
  botaoProximo.textContent = indice === perguntas.length - 1
    ? "VER RESULTADO →"
    : "PRÓXIMA PERGUNTA →";

  atual.opcoes.forEach((opcao, numero) => {
    const botao = document.createElement("button");
    botao.className = "alternativa";
    botao.textContent = `${String.fromCharCode(65 + numero)}) ${opcao}`;
    botao.addEventListener("click", () => verificarResposta(numero, botao));
    elementoAlternativas.appendChild(botao);
  });
}

function verificarResposta(escolha, botaoEscolhido) {
  if (respondeu) return;

  respondeu = true;

  const atual = perguntas[indice];
  const botoes = elementoAlternativas.querySelectorAll("button");

  botoes.forEach((botao, numero) => {
    botao.disabled = true;

    if (numero === atual.correta) {
      botao.classList.add("correta");
    }
  });

  if (escolha === atual.correta) {
    pontos++;
    elementoExplicacao.textContent = "✓ Muito bem! Resposta correta. " + atual.explicacao;
  } else {
    botaoEscolhido.classList.add("errada");
    elementoExplicacao.textContent = "✗ Não foi dessa vez. " + atual.explicacao;
  }

  elementoExplicacao.classList.add("visivel");
  elementoPontuacao.textContent = `Pontos: ${pontos}`;
  botaoProximo.disabled = false;
}

function proximaPergunta() {
  if (!respondeu) return;

  indice++;

  if (indice < perguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
  elementoBarra.style.width = "100%";
  elementoProgresso.textContent = "Quiz finalizado!";
  elementoPergunta.textContent = "Parabéns por concluir o quiz!";
  elementoAlternativas.innerHTML = "";
  elementoExplicacao.classList.remove("visivel");
  botaoProximo.style.display = "none";

  let mensagem;

  if (pontos >= 18) {
    mensagem = "Excelente! Você demonstrou muito conhecimento!";
  } else if (pontos >= 14) {
    mensagem = "Muito bem! Você conhece bastante sobre o assunto.";
  } else if (pontos >= 10) {
    mensagem = "Bom trabalho! Continue aprendendo e pesquisando.";
  } else {
    mensagem = "Continue estudando! Cada descoberta é importante.";
  }

  elementoResultado.innerHTML = `
    <h3>Você acertou ${pontos} de ${perguntas.length} perguntas!</h3>
    <p>${mensagem}</p>
    <button class="botao" id="reiniciar">FAZER NOVAMENTE ↻</button>
  `;

  document.getElementById("reiniciar").addEventListener("click", reiniciarQuiz);
}

function reiniciarQuiz() {
  indice = 0;
  pontos = 0;
  elementoResultado.innerHTML = "";
  botaoProximo.style.display = "inline-block";
  mostrarPergunta();
}

botaoProximo.addEventListener("click", proximaPergunta);

mostrarPergunta();

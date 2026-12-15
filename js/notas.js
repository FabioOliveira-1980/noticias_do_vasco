// Notas do site: textos escritos com palavras próprias, a partir dos fatos publicados pelos portais.
// Nunca copiar o texto de outro site: só os fatos, com o crédito e o link da matéria original.
//
// Campos:
//   id      endereço da nota (noticia.html?id=...)
//   d       data e hora (a da notícia original)
//   t       título; r = linha fina
//   texto   parágrafos
//   fonte   portal e link da matéria original
//   info    outros que deram a informação (opcional)
//   liga    link da notícia na lista de notícias: ao clicar nela, abre esta nota no site
window.NOTAS = [
  {
    id: "cuiabano-compra-nottingham-forest",
    d: "2026-12-14T18:08:58Z",
    t: "Vasco acerta preço com o Nottingham Forest e fica perto de comprar Cuiabano",
    r: "Negócio gira em torno de 7 milhões de euros, pagos em parcelas. Reunião nesta terça deve fechar o acordo.",
    texto: [
      "O Vasco chegou a um acordo de valores com o Nottingham Forest, da Inglaterra, para ficar em definitivo com o lateral-esquerdo Cuiabano, de 23 anos. Segundo o ge, a compra fica em torno de 7 milhões de euros, cerca de R$ 44 milhões, divididos em parcelas.",
      "O contrato de empréstimo previa uma opção de compra de 10 milhões de euros. O clube inglês aceitou baixar o preço porque não contava com o jogador para a próxima temporada, e a vontade de Cuiabano de continuar em São Januário ajudou na conversa.",
      "Ainda faltam detalhes, como o valor da primeira parcela. Uma reunião nesta terça-feira (15) deve selar o acordo. O jornalista Venê Casagrande, que deu a notícia primeiro, informou que o pagamento será feito ao longo de três anos.",
      "Pelas regras da FIFA, o Grêmio tem direito a uma pequena parte da venda e deve receber cerca de R$ 1,2 milhão, de acordo com o perfil Grêmio Info."
    ],
    fonte: { nome: "ge", link: "https://ge.globo.com/futebol/times/vasco/noticia/2026/12/14/vasco-acerta-valores-com-clube-ingles-e-avanca-para-compra-de-cuiabano.ghtml" },
    info: ["Venê Casagrande (SBT Rio)", "Grêmio Info"],
    liga: "https://ge.globo.com/futebol/times/vasco/noticia/2026/12/14/vasco-acerta-valores-com-clube-ingles-e-avanca-para-compra-de-cuiabano.ghtml"
  },
  {
    id: "mosquera-perto-kaio-cesar-dificil",
    d: "2026-12-14T07:00:01Z",
    t: "Mosquera está mais perto; Kaio César segue difícil",
    r: "Vasco quer os dois atacantes para 2027, mas o Al-Hilal recusou a proposta por Kaio César.",
    texto: [
      "O Vasco procura dois atacantes para a próxima temporada: o colombiano Mosquera, do Bragantino, e Kaio César, do Al-Hilal. Segundo o ge, Mosquera é o negócio mais adiantado. O jogador já mostrou que quer vir, e o clube está disposto a pagar cerca de 5 milhões de euros (R$ 30 milhões), em parcelas.",
      "A diretoria quer um time mais rápido e mais forte no ataque, com um jogador de características parecidas com as de Andrés Gómez, mas pelo lado esquerdo. Mosquera foi um dos destaques do Bragantino nos dois jogos contra o Vasco no Brasileirão de 2026.",
      "Com Kaio César, a negociação travou. O empresário do atacante contou ao jornalista Venê Casagrande que o Al-Hilal recusou o empréstimo de um ano com obrigação de compra, mesmo com o Vasco tendo feito a melhor proposta de salário que o jogador recebeu."
    ],
    fonte: { nome: "ge", link: "https://ge.globo.com/futebol/times/vasco/noticia/2026/12/14/vasco-esta-otimista-por-mosquera-e-mantem-conversas-com-o-al-hilal-por-kaio-cesar.ghtml" },
    info: ["Venê Casagrande (SBT Rio)"],
    liga: "https://ge.globo.com/futebol/times/vasco/noticia/2026/12/14/vasco-esta-otimista-por-mosquera-e-mantem-conversas-com-o-al-hilal-por-kaio-cesar.ghtml"
  },
  {
    id: "estreia-carioca-madureira-manaus",
    d: "2026-12-15T03:25:00Z",
    t: "Estreia no Carioca contra o Madureira pode ser em Manaus",
    r: "Jogo de 13 de janeiro pode ir para a Arena da Amazônia. Local ainda não foi confirmado.",
    texto: [
      "O jogo entre Vasco e Madureira, pela primeira rodada do Carioca 2027, marcado para 13 de janeiro, pode ser levado para a Arena da Amazônia, em Manaus. A ideia foi conversada entre os clubes no arbitral da Ferj, segundo o perfil Arena Cruzmaltina.",
      "Ainda não há decisão oficial sobre o local. Quando a federação confirmar, o jogo aparece com data, hora e estádio na página de jogos do site."
    ],
    fonte: { nome: "NETVASCO", link: "https://www.netvasco.com.br/n/398396/estreia-do-vasco-no-carioca-jogo-contra-o-madureira-pode-ser-disputado-em-manaus" },
    info: ["Arena Cruzmaltina"],
    liga: "https://www.netvasco.com.br/n/398396/estreia-do-vasco-no-carioca-jogo-contra-o-madureira-pode-ser-disputado-em-manaus"
  },
  {
    id: "sao-januario-obras-gramado-hibrido",
    d: "2026-12-14T21:51:00Z",
    t: "São Januário passa por obras nas férias e pode ganhar gramado híbrido",
    r: "Além do gramado novo, a quadra está sendo refeita para a Liga Nacional de Futsal. Estádio volta a receber o time em fevereiro.",
    texto: [
      "O Vasco aproveita as férias para fazer obras em São Januário. Além da troca do gramado, a quadra do estádio teve o piso retirado e será refeita com novas medidas, para seguir as regras da Liga Nacional de Futsal, que o clube passa a disputar em 2027. A previsão é terminar no começo de fevereiro.",
      "Arquibancadas, corredores e áreas internas também passam por limpeza e reforma. O time principal deve voltar a jogar em São Januário em fevereiro.",
      "Segundo o ge, o clube estuda colocar um gramado híbrido, com uma parte de grama sintética. O tema divide o departamento de futebol, mas a gestão da SAF não se opõe, e a decisão deve sair nos próximos dois meses."
    ],
    fonte: { nome: "ge", link: "https://ge.globo.com/futebol/times/vasco/noticia/2026/12/14/vasco-aproveita-ferias-para-fazer-obras-e-melhorias-em-sao-januario.ghtml" },
    liga: "https://www.netvasco.com.br/n/398378/vasco-aproveita-ferias-para-fazer-obras-e-melhorias-em-sao-januario"
  }
];

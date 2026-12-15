// Conteúdo do site. As notícias ainda são de exemplo: troque pelas reais.
// Os jogos e a classificação vêm sozinhos do site Competições Vasco 2027 (js/jogos.js).
// imagem / foto: caminho opcional (ex.: "img/treino.jpg"). Datas: AAAA-MM-DD; jogos: AAAA-MM-DDTHH:MM.
window.DADOS = {
  clube: {
    nome: "Notícias do Vasco",
    sigla: "VAS",
    estadio: "São Januário"
  },

  categorias: ["Futebol", "Mercado", "Base", "Feminino", "Bastidores", "Torcida"],

  noticias: [
    {
      id: "vitoria-classico",
      titulo: "Virada no fim garante três pontos e reaproxima o time do G-6",
      resumo: "Com gol nos acréscimos, o Gigante da Colina vence em casa e chega à quarta partida sem perder.",
      categoria: "Futebol",
      data: "2026-12-13",
      autor: "Redação",
      destaque: true,
      leituras: 9820,
      corpo: [
        "O time saiu atrás no placar ainda no primeiro tempo, mas mudou a postura na volta do intervalo e pressionou durante toda a etapa final.",
        "O empate veio aos 31 minutos, em jogada pela direita. A virada saiu já nos acréscimos, em cabeçada após escanteio, levando São Januário à loucura.",
        "> \"O grupo não desistiu em nenhum momento. Essa vitória é da torcida\", disse o treinador na coletiva.",
        "Com o resultado, a equipe soma quatro jogos de invencibilidade e volta a olhar para a parte de cima da tabela."
      ]
    },
    {
      id: "lateral-renovacao",
      titulo: "Diretoria encaminha renovação de lateral até 2028",
      resumo: "Conversas avançaram nesta semana e a assinatura deve acontecer antes do recesso.",
      categoria: "Mercado",
      data: "2026-12-12",
      autor: "Redação",
      leituras: 6410,
      corpo: [
        "A diretoria e os representantes do atleta chegaram a um acordo verbal para a extensão do contrato.",
        "O novo vínculo deve ir até dezembro de 2028, com aumento salarial e metas por desempenho.",
        "A expectativa é que a assinatura aconteça nos próximos dias, antes da reapresentação do elenco."
      ]
    },
    {
      id: "sub20-final",
      titulo: "Sub-20 vence nos pênaltis e vai à final do estadual",
      resumo: "Goleiro defende duas cobranças e garante a vaga da base na decisão.",
      categoria: "Base",
      data: "2026-12-11",
      autor: "Redação",
      leituras: 4120,
      corpo: [
        "Depois de empate por 1 a 1 no tempo normal, a decisão foi para as penalidades.",
        "O goleiro da equipe foi o destaque, com duas defesas, e a base garantiu vaga na final da competição.",
        "O primeiro jogo da decisão está marcado para o próximo fim de semana."
      ]
    },
    {
      id: "pre-temporada",
      titulo: "Clube define datas da pré-temporada e reapresentação do elenco",
      resumo: "Jogadores se reapresentam no início de janeiro; intertemporada terá amistosos.",
      categoria: "Bastidores",
      data: "2026-12-10",
      autor: "Redação",
      leituras: 3570,
      corpo: [
        "O departamento de futebol divulgou o cronograma de preparação para a próxima temporada.",
        "O elenco se reapresenta no início de janeiro para exames médicos e testes físicos.",
        "A comissão técnica prevê ao menos dois amistosos antes da estreia oficial."
      ]
    },
    {
      id: "feminino-semifinal",
      titulo: "Feminino confirma vaga na semifinal com campanha invicta",
      resumo: "Equipe soma cinco vitórias e um empate na competição.",
      categoria: "Feminino",
      data: "2026-12-09",
      autor: "Redação",
      leituras: 2890,
      corpo: [
        "As Meninas da Colina seguem invictas e garantiram a classificação com uma rodada de antecedência.",
        "A adversária da semifinal será definida no próximo fim de semana."
      ]
    },
    {
      id: "socio-torcedor",
      titulo: "Sócio-torcedor: novo plano dá prioridade na compra de ingressos",
      resumo: "Programa ganha categoria intermediária e descontos em parceiros.",
      categoria: "Torcida",
      data: "2026-12-08",
      autor: "Redação",
      leituras: 5210,
      corpo: [
        "O clube lançou uma nova categoria do programa de sócio-torcedor, com valor intermediário.",
        "Entre os benefícios estão prioridade na compra de ingressos e descontos em lojas parceiras.",
        "As adesões já estão abertas pelo site oficial do programa."
      ]
    },
    {
      id: "meia-sondado",
      titulo: "Meia argentino é sondado para reforçar o setor de criação",
      resumo: "Atleta de 26 anos agrada à comissão técnica; negociação ainda é inicial.",
      categoria: "Mercado",
      data: "2026-12-07",
      autor: "Redação",
      leituras: 7730,
      corpo: [
        "O nome do meia foi indicado pela análise de desempenho e agrada à comissão técnica.",
        "Por enquanto houve apenas uma consulta sobre valores e situação contratual."
      ]
    },
    {
      id: "estadio-obras",
      titulo: "Obras em São Januário: nova etapa começa em janeiro",
      resumo: "Intervenções incluem cobertura e modernização dos acessos.",
      categoria: "Bastidores",
      data: "2026-12-05",
      autor: "Redação",
      leituras: 4980,
      corpo: [
        "A próxima fase do projeto de modernização do estádio deve começar no primeiro mês do ano.",
        "Os trabalhos incluem melhorias de acessos e conforto para o torcedor."
      ]
    }
  ],


  // Elenco profissional masculino, copiado de vasco.com.br/elenco em 15/12/2026
  elenco: [
    { nome: "Léo Jardim", numero: 1, posicao: "Goleiros" },
    { nome: "Daniel Fuzato", numero: 13, posicao: "Goleiros" },
    { nome: "Pablo", numero: 37, posicao: "Goleiros" },
    { nome: "Puma Rodríguez", numero: 2, posicao: "Laterais" },
    { nome: "Paulo Henrique", numero: 96, posicao: "Laterais" },
    { nome: "João Vitor", numero: 60, posicao: "Laterais" },
    { nome: "Lucas Piton", numero: 6, posicao: "Laterais" },
    { nome: "Cuiabano", numero: 66, posicao: "Laterais" },
    { nome: "Paulinho", numero: 29, posicao: "Laterais" },
    { nome: "Saldivia", numero: 4, posicao: "Zagueiros" },
    { nome: "Robert Renan", numero: 30, posicao: "Zagueiros" },
    { nome: "Carlos Cuesta", numero: 46, posicao: "Zagueiros" },
    { nome: "Lucas Freitas", numero: 43, posicao: "Zagueiros" },
    { nome: "Walace Fernandes", numero: 64, posicao: "Zagueiros" },
    { nome: "Gabriel", numero: 55, posicao: "Zagueiros" },
    { nome: "Tchê Tchê", numero: 3, posicao: "Volantes" },
    { nome: "Jair", numero: 8, posicao: "Volantes" },
    { nome: "Thiago Mendes", numero: 23, posicao: "Volantes" },
    { nome: "Mateus Carvalho", numero: 85, posicao: "Volantes" },
    { nome: "Cauan Barros", numero: 88, posicao: "Volantes" },
    { nome: "Ramon Rique", numero: 83, posicao: "Volantes" },
    { nome: "Sosa", numero: 5, posicao: "Volantes" },
    { nome: "Rojas", numero: 10, posicao: "Meio-campistas" },
    { nome: "Lescano", numero: 22, posicao: "Meio-campistas" },
    { nome: "David", numero: 7, posicao: "Atacantes" },
    { nome: "Andrés Gómez", numero: 11, posicao: "Atacantes" },
    { nome: "Nuno Moreira", numero: 17, posicao: "Atacantes" },
    { nome: "Adson", numero: 28, posicao: "Atacantes" },
    { nome: "Marino", numero: 18, posicao: "Atacantes" },
    { nome: "Brenner", numero: 20, posicao: "Atacantes" },
    { nome: "Claudio Spinelli", numero: 77, posicao: "Atacantes" },
    { nome: "Colidio", numero: 9, posicao: "Atacantes" },
    { nome: "Bruno Duarte", numero: 19, posicao: "Atacantes" },
    { nome: "Loide Augusto", numero: 45, posicao: "Atacantes" }
  ]
};

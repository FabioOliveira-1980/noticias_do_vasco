/* ==========================================================
   DADOS DO SITE — edite aqui
   Todo o conteúdo abaixo é DE EXEMPLO (nomes e fatos fictícios).
   Troque pelas notícias, jogos e elenco reais.
   - imagem: caminho opcional, ex.: "img/noticias/treino.jpg"
   - data: formato AAAA-MM-DD (jogos: AAAA-MM-DDTHH:MM)
   ========================================================== */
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
      tom: 2,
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
      tom: 1,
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
      tom: 3,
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
      tom: 1,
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
      tom: 2,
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
      tom: 3,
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
      tom: 1,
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
      tom: 2,
      corpo: [
        "A próxima fase do projeto de modernização do estádio deve começar no primeiro mês do ano.",
        "Os trabalhos incluem melhorias de acessos e conforto para o torcedor."
      ]
    }
  ],

  jogos: [
    { data: "2026-12-17T21:30", competicao: "Amistoso", casa: true,  adversario: "União AC", sigla: "UNI", local: "São Januário", transmissao: "Canal do clube" },
    { data: "2027-01-18T16:00", competicao: "Estadual", casa: false, adversario: "Atlético Serrano", sigla: "ATS", local: "Estádio Municipal", transmissao: "TV aberta" },
    { data: "2027-01-22T19:00", competicao: "Estadual", casa: true,  adversario: "Esporte Clube Litoral", sigla: "ECL", local: "São Januário", transmissao: "Streaming" },
    { data: "2026-12-13T18:30", competicao: "Brasileiro", casa: true,  adversario: "Rival FC", sigla: "RIV", local: "São Januário", gols: [2, 1] },
    { data: "2026-12-06T16:00", competicao: "Brasileiro", casa: false, adversario: "Sport Norte", sigla: "SPN", local: "Arena Norte", gols: [1, 1] },
    { data: "2026-11-29T21:00", competicao: "Brasileiro", casa: true,  adversario: "Grêmio Central", sigla: "GRC", local: "São Januário", gols: [3, 0] },
    { data: "2026-11-22T16:00", competicao: "Brasileiro", casa: false, adversario: "Paulista EC", sigla: "PEC", local: "Estádio do Vale", gols: [0, 2] }
  ],

  tabela: [
    { pos: 4, time: "Atlético Serrano", pts: 58, j: 37, sg: 14 },
    { pos: 5, time: "Grêmio Central", pts: 56, j: 37, sg: 9 },
    { pos: 6, time: "Vasco", pts: 55, j: 37, sg: 8, nosso: true },
    { pos: 7, time: "Rival FC", pts: 53, j: 37, sg: 4 },
    { pos: 8, time: "Sport Norte", pts: 51, j: 37, sg: 2 }
  ],

  elenco: [
    { nome: "Goleiro Exemplo", numero: 1, posicao: "Goleiros" },
    { nome: "Goleiro Reserva", numero: 12, posicao: "Goleiros" },
    { nome: "Lateral Direito", numero: 2, posicao: "Defensores" },
    { nome: "Zagueiro Titular", numero: 3, posicao: "Defensores" },
    { nome: "Zagueiro Canhoto", numero: 4, posicao: "Defensores" },
    { nome: "Lateral Esquerdo", numero: 6, posicao: "Defensores" },
    { nome: "Volante Marcador", numero: 5, posicao: "Meio-campistas" },
    { nome: "Meia Armador", numero: 10, posicao: "Meio-campistas" },
    { nome: "Meia Box-to-box", numero: 8, posicao: "Meio-campistas" },
    { nome: "Ponta Direita", numero: 7, posicao: "Atacantes" },
    { nome: "Centroavante", numero: 9, posicao: "Atacantes" },
    { nome: "Ponta Esquerda", numero: 11, posicao: "Atacantes" }
  ]
};

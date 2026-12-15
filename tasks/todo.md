# Tarefas

## Plano 1: visual de site feito por gente (15/12/2026)

Sinais de IA encontrados no site:
- Fontes Inter + Oswald carregadas do Google (a dupla mais comum em site gerado)
- Fundo cinza com cartões brancos, bordas e cantos arredondados em tudo
- Filtros em pílulas (cantos totalmente redondos)
- Bloco de 4 atalhos com ícone num quadrado preto + título + subtítulo
- Cartões que "pulam" ao passar o mouse
- Imagens falsas com degradê e brilho diagonal
- Logo inventado (quadrado com faixa e losango) e frase "Gigante da Colina" embaixo
- Frases explicativas embaixo dos títulos ("Tudo sobre o Gigante da Colina, por editoria.")
- Rodapé com frase de efeito ("Saudações vascaínas")
- Comentários de código com faixas de "====="

O que fazer:
- [x] Fonte Barlow Condensed guardada no site (títulos, menu, números); texto com a fonte do sistema
- [x] Fundo branco, linhas no lugar de cartões, cantos retos
- [x] Filtros como abas sublinhadas
- [x] Trocar os atalhos com ícone por uma faixa simples de links
- [x] Tirar o efeito de pular e o degradê das imagens (cinza liso até ter foto)
- [x] Logo só com o nome, sem o símbolo inventado
- [x] Tirar frases explicativas e frases de efeito
- [x] Comentários de código curtos
- [x] Conferir celular (375 px) e computador, sem erros no console
- [x] Mostrar antes/depois e só enviar ao GitHub com aprovação (aprovado em 15/12)

## Plano 2: jogos de verdade (15/12/2026)
- [x] Site oficial do Vasco (vasco.com.br): a API de jogos bloqueia robôs (captcha), não dá para ler
- [x] Ler os jogos e a classificação do Competições Vasco 2027 publicado (CBF, FERJ, ge, ESPN), sem atualizador novo
- [x] Escudos, pênaltis e "horário a definir"
- [x] Tirar jogos e tabela de exemplo de js/dados.js
- [x] Conferir celular e computador, sem erros
- [x] Enviar ao GitHub com aprovação (aprovado em 15/12)

## Plano 3: elenco real (15/12/2026)
- [x] vasco.com.br/elenco: a API (`/api/owner/297/squads`) também bloqueia robôs (403), não dá para ler sozinho
- [x] Copiar uma vez nomes, números e posições do profissional masculino (34 jogadores), sem fotos
- [x] Posições como no site oficial: goleiros, laterais, zagueiros, volantes, meias, atacantes
- [x] Enviar ao GitHub com aprovação (aprovado em 15/12)
- [ ] Atualizar o elenco quando houver contratação ou saída (pedir ao Claude)

## Plano 4: lista da temporada com placar e gols (15/12/2026)
- [x] Fonte: ESPN (agenda do time 3454 + resumo de cada jogo); vasco.com.br bloqueia robôs
- [x] scripts/gerar-temporada.js grava js/temporada.js (jogos + gols), reaproveitando gols já baixados
- [x] GitHub Actions roda a cada 3 horas; a página também busca a ESPN na hora
- [x] Página Jogos: data, jogo, placar (em branco se não jogou), competição, gols do Vasco
- [x] Só UMA temporada (pedido do Fabio): 2027 quando tiver jogo confirmado ou jogado; até lá, 2026
- [x] Jogo ainda não jogado só aparece a partir da véspera (dia anterior, horário de Brasília) e com hora confirmada (pedido do Fabio)
- [x] Só entra jogo jogado ou com data e hora confirmadas (timeValid da ESPN)
- [x] Conferido: em todos os jogos o número de autores bate com os gols do Vasco
- [x] Enviar ao GitHub com aprovação (aprovado em 15/12)
- [ ] Conferir se o GitHub Actions rodou (aba Actions do repositório)

## Plano 5: página Jogos mais enxuta (15/12/2026, pedido do Fabio com imagem de exemplo)
- [x] Tirar a classificação do Carioca e os "Últimos 5" da página Jogos (a lista ocupa a largura toda)
- [x] Um jogo por linha (data e hora juntas), com pouco espaço entre os jogos
- [x] No celular: nome curto do adversário e data sem dia da semana; competição e gols arrastando para o lado
- [x] Campanha (jogos, V/E/D, aproveitamento, gols, médias, saldo) e Artilharia no final, com "Atualização: data do último jogo"
- [x] Conferido com a imagem: Campanha igual; Artilharia soma 96 gols = gols pró (a imagem tinha 95, com 1 gol contra a menos)
- [x] Enviar ao GitHub com aprovação (aprovado em 15/12)

## Plano 6: cores do placar e teste da virada para 2027 (15/12/2026)
- [x] Pênaltis embaixo do placar (só essas linhas ficam mais altas)
- [x] Linha inteira grifada em cor clara (verde, vermelho, amarelo), letras pretas
- [x] jogos.html?hoje=AAAA-MM-DD finge outra data para testar
- [x] Testado com ?hoje=2027-01-12: vira "Temporada 2027", Campanha e Artilharia zeradas; com jogos simulados, somam só 2027
- [x] Enviar ao GitHub com aprovação (aprovado em 15/12)

## Plano 7: menu Competições na página Jogos (15/12/2026)
- [x] À direita do título, "Competições 2026" com Carioca, Brasileirão, Copa do Brasil e Sul-Americana (só as que o Vasco jogou no ano)
- [x] Escolher uma filtra a lista, a Campanha e a Artilharia; o título vira "Copa do Brasil 2026"; "Todas" volta
- [x] Cada competição tem endereço próprio: jogos.html#carioca, #brasileirao, #copa-do-brasil, #sul-americana
- [x] Conferido: 9 + 38 + 8 + 14 = 69 jogos e 11 + 52 + 12 + 21 = 96 gols, igual à temporada toda
- [x] Enviar ao GitHub com aprovação (aprovado em 15/12)

## Plano 8: notícias reais dos portais, estilo NETVASCO sem copiar (15/12/2026)
- [x] scripts/gerar-noticias.js lê as listas públicas do ge, do SuperVasco e do CRVG (crvascodagama.com/feed) e grava js/noticias.js (80 mais recentes)
- [x] Guarda só título, linha fina, data, portal e link; texto e fotos ficam nos portais
- [x] SuperVasco não manda a hora na lista: lê a hora de publicação na página da matéria (só nas novas)
- [x] Capa: as 3 mais recentes no topo (sem foto); "Últimas" em lista "data - dia - hora - título (portal)"
- [x] Página Notícias: lista completa com busca, todas as fontes juntas, sem o nome do portal no fim; links abrem em outra aba
- [x] Automação do GitHub passa a rodar a cada hora e atualiza jogos, gols e notícias
- [x] Enviar ao GitHub com aprovação (aprovado em 15/12)
- [ ] Decidir: tirar as notícias de exemplo de js/dados.js e a página noticia.html (não aparecem mais em lugar nenhum)
- [x] vasco.com.br testado como fonte: devolve página vazia para programas (bloqueio) e não tem lista pública; fica de fora, sem contornar
- [x] Fotos nos 3 destaques (decisão do Fabio, 15/12): o site aponta para a foto de capa do portal (não copia o arquivo), com o nome do portal em cima; topo = 3 mais recentes que têm foto; lista "Últimas" sem foto
- [x] Logo/ícone do site no lugar da foto é descartado

## Plano 9: notícias separadas por dia (15/12/2026)
- [x] Títulos de dia ("Hoje", "Ontem", "Sábado, 12 de dezembro") e a hora ao lado de cada notícia
- [x] Igual na capa ("Últimas") e na página Notícias; a busca mantém a separação por dia
- [x] Destaques do topo sem o nome do portal (só "há X h"); a fonte aparece só dentro da matéria
- [x] Enviar ao GitHub com aprovação (aprovado em 15/12)
- [x] Faixa preta do topo mais alta (90px no computador, 68px no celular) para a logo do site que vai entrar depois
- [ ] Quando a logo chegar: colocar no lugar do nome escrito (PNG ou SVG, fundo transparente, que funcione sobre preto)

## Decisão (15/12/2026): classificação na capa
- [x] Fica uma tabela só, a do campeonato do próximo jogo, trocando sozinha. Abas por competição foram oferecidas e o Fabio preferiu não ter.

## Plano 10: mais fontes de notícias (15/12/2026)
- [x] fontes-noticias.txt: lista de fontes para o Fabio escrever endereços novos ("testa as fontes novas")
- [x] NETVASCO entra pela lista pública dela (netvasco.com.br/news/rss.xml); traz também o que sai no vasco.com.br
- [x] Google Notícias com site:vasco.com.br testado: só títulos genéricos e antigos, não serve
- [x] Limite subiu de 80 para 200 notícias guardadas (hoje 162)
- [x] Enviar ao GitHub com aprovação (aprovado em 15/12)

## Plano 11: notas próprias no estilo NETVASCO (15/12/2026)
- [x] js/notas.js: notas escritas com palavras próprias a partir dos fatos, com fonte, "com informações de" e link da matéria original
- [x] noticia.html virou a página da nota: título, linha fina, "14/12/2026 - SEG - 15:08", foto (reprodução do portal), texto, fonte e, ao lado, "Mais notícias" do mesmo dia
- [x] Na capa e na página Notícias, a notícia que tem nota mostra o título da nota e abre dentro do site; as outras abrem no portal
- [x] Primeiras 4 notas: Cuiabano, Mosquera/Kaio César, estreia em Manaus, obras em São Januário
- [x] Notícias de exemplo antigas removidas de js/dados.js
- [x] Enviar ao GitHub com aprovação (aprovado em 15/12)
- [ ] Rotina: quando o Fabio pedir "faz as notas de hoje", escolher as mais importantes, ler os fatos e escrever em js/notas.js

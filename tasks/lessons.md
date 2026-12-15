# Lições aprendidas

- **Visual "de IA"** (mesma regra do projeto Competições Vasco 2027): fontes Inter/Oswald do Google, fundo cinza com cartões arredondados, pílulas, blocos de ícone + título + subtítulo, cartões que pulam no mouse, degradês falsos, logo inventado, frases de efeito e subtítulos explicativos. Para um site de time: fonte condensada guardada no site, fundo branco, linhas no lugar de cartões, cantos retos, abas sublinhadas, textos curtos.
- **Classe `container` junto com outra classe que define `padding`** zera o espaço lateral (o título das páginas encostou na borda no celular). Na outra classe, mude só `padding-top`.
- **Faixas com rolagem lateral** (próximo jogo, atalhos) mostram barra de rolagem no celular: esconda com `scrollbar-width: none` e `::-webkit-scrollbar`.
- **Conferir no celular (375 px)** todas as páginas, medindo `document.documentElement.scrollWidth` (tem que dar 375).
- **GitHub Pages guarda CSS/JS no navegador por 10 min**: depois de publicar, quem já tinha aberto o site viu o HTML novo com o CSS e o JS velhos (página quebrada). Ao mudar CSS ou JS, aumente o número em `?v=` nos links dos arquivos (todas as páginas).
- **vasco.com.br bloqueia leitura automática** (GoCache com captcha, HTTP 403 na API `fancontentapi-vasco.vasco.com.br/api/Football/matches`). Não contornar. Os jogos vêm do Competições Vasco 2027 publicado (`dados/*.js` no github.io), que já junta CBF, FERJ, ge e ESPN.
- **No Competições, o nome do Vasco muda conforme a fonte** ("Vasco da Gama Saf", "Vasco da Gama", "Vasco"): ache o Vasco por `/vasco/i`, nunca pelo nome exato ou pelo id.
- **Jogo sem data no Competições vem com `data: ""`** (Carioca com "data a definir"): o site montava "undefined-undefined" e o jogo sumia de "Próximos". Teste sempre com os dados publicados, não só com o primeiro jogo; jogos sem data entram no fim, na ordem da rodada.
- **Elenco: fica a lista do site oficial do Vasco, separada por posição** (decisão do Fabio em 15/12/2026). A ESPN (`site.api.espn.com/.../teams/3454/roster`) atualiza sozinha, mas traz 58 nomes com a base, posições genéricas e nomes formais; foi recusada. Atualizar o elenco quando ele pedir, conferindo vasco.com.br/elenco/profissional-masculino.
- **ESPN: gol contra vem no time que ganhou o gol** (`keyEvents`, tipo "Own Goal", `team` = quem se beneficiou). Gols do Vasco = eventos com `team.id` 3454, sem `shootout`. O primeiro participante é o autor; o segundo é quem deu o passe.
- **ESPN marca data provisória com `timeValid: false`** (Carioca 2027 sem horário da FERJ). Jogo assim não entra na lista da temporada.
- **ESPN guarda a hora em UTC**: mostre sempre com `timeZone: "America/Sao_Paulo"` (jogo de 21h30 vem como 00h30 do dia seguinte).

## Script de edição que falha não pode subir o ?v=
- Um script falhou no meio, mas o comando seguinte subiu o ?v= mesmo assim. O navegador guardou o CSS antigo com o número novo.
- Regra: só subir o ?v= depois que a edição der certo (encadear com &&), e conferir no navegador se o estilo novo carregou.
- Repetiu (15/12): o comando de subir o ?v= estava separado por ";" e rodou depois de um script que falhou. Sempre usar "script && sed".

## Pedido do Fabio vale para o site todo
- Ele pediu "sem a fonte" e eu tirei só da lista, deixando nos destaques. Quando ele pede para tirar algo, tirar de todos os lugares onde aparece, ou perguntar se é só num lugar.

## Notícias: nunca copiar o texto dos portais (decisão de 15/12/2026)
- O Fabio quer o site parecido com o NETVASCO, que republica matérias inteiras. Isso não se faz: nem copiar, nem "trocar as palavras" do texto de outro portal.
- O que se faz: nota curta escrita do zero com os fatos, crédito ("segundo o ge"), "com informações de" e link para a matéria original. Ficam em js/notas.js.
- Texto completo de um portal só entra com autorização escrita dele.

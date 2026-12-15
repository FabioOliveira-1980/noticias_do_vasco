# Lições aprendidas

- **Visual "de IA"** (mesma regra do projeto Competições Vasco 2027): fontes Inter/Oswald do Google, fundo cinza com cartões arredondados, pílulas, blocos de ícone + título + subtítulo, cartões que pulam no mouse, degradês falsos, logo inventado, frases de efeito e subtítulos explicativos. Para um site de time: fonte condensada guardada no site, fundo branco, linhas no lugar de cartões, cantos retos, abas sublinhadas, textos curtos.
- **Classe `container` junto com outra classe que define `padding`** zera o espaço lateral (o título das páginas encostou na borda no celular). Na outra classe, mude só `padding-top`.
- **Faixas com rolagem lateral** (próximo jogo, atalhos) mostram barra de rolagem no celular: esconda com `scrollbar-width: none` e `::-webkit-scrollbar`.
- **Conferir no celular (375 px)** todas as páginas, medindo `document.documentElement.scrollWidth` (tem que dar 375).
- **GitHub Pages guarda CSS/JS no navegador por 10 min**: depois de publicar, quem já tinha aberto o site viu o HTML novo com o CSS e o JS velhos (página quebrada). Ao mudar CSS ou JS, aumente o número em `?v=` nos links dos arquivos (todas as páginas).

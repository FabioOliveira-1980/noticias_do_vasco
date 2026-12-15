/* ==========================================================
   Layout comum (cabeçalho, faixa de próximo jogo, rodapé,
   barra inferior no mobile) + funções usadas pelas páginas
   ========================================================== */
(function () {
  const D = window.DADOS;
  const pagina = document.body.dataset.pagina || "";

  const icones = {
    inicio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    noticias: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/></svg>',
    jogos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    elenco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.4 0 4 1.6 4.5 4.5"/></svg>',
    tabela: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    mercado: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 7h11l-3-3M17 17H6l3 3"/></svg>'
  };
  const links = [
    { id: "inicio", href: "index.html", texto: "Início" },
    { id: "noticias", href: "noticias.html", texto: "Notícias" },
    { id: "jogos", href: "jogos.html", texto: "Jogos" },
    { id: "elenco", href: "elenco.html", texto: "Elenco" }
  ];

  /* ---------- utilidades ---------- */
  const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const dias = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  function dataCurta(iso) {
    const d = new Date(iso.length === 10 ? iso + "T12:00" : iso);
    return d.getDate() + " " + meses[d.getMonth()];
  }
  function dataJogo(iso) {
    const d = new Date(iso);
    const h = String(d.getHours()).padStart(2, "0") + "h" + (d.getMinutes() ? String(d.getMinutes()).padStart(2, "0") : "");
    return dias[d.getDay()] + ", " + d.getDate() + " " + meses[d.getMonth()] + " · " + h;
  }
  function tempoAtras(iso) {
    const ms = Date.now() - new Date(iso + "T12:00").getTime();
    const dd = Math.floor(ms / 86400000);
    if (dd <= 0) return "Hoje";
    if (dd === 1) return "Ontem";
    if (dd < 7) return "Há " + dd + " dias";
    return dataCurta(iso);
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function capa(n, extra) {
    const img = n.imagem ? '<img src="' + esc(n.imagem) + '" alt="" loading="lazy">' : "";
    return '<div class="capa" data-tom="' + (n.tom || 1) + '"' + (extra || "") + ">" + img + "</div>";
  }
  const noticiasOrdenadas = () => D.noticias.slice().sort((a, b) => b.data.localeCompare(a.data));
  const proximos = () => D.jogos.filter(j => !j.gols && new Date(j.data) > new Date()).sort((a, b) => a.data.localeCompare(b.data));
  const realizados = () => D.jogos.filter(j => j.gols).sort((a, b) => b.data.localeCompare(a.data));

  function partidaHTML(j) {
    const nos = '<div class="time"><div class="escudo nosso">' + esc(D.clube.sigla) + "</div>Vasco</div>";
    const eles = '<div class="time"><div class="escudo">' + esc(j.sigla) + "</div>" + esc(j.adversario) + "</div>";
    let centro = '<div class="placar vs">×</div>';
    if (j.gols) {
      const [a, b] = j.gols; // a = Vasco, b = adversário
      centro = '<div class="placar">' + (j.casa ? a + " – " + b : b + " – " + a) + "</div>";
    }
    return '<div class="jogo">' + (j.casa ? nos + centro + eles : eles + centro + nos) + "</div>";
  }
  function resultado(j) {
    const [a, b] = j.gols;
    return a > b ? "V" : a < b ? "D" : "E";
  }

  /* ---------- cabeçalho ---------- */
  const prox = proximos()[0];
  let faixaJogo = "";
  if (prox) {
    const confronto = j => j.casa ? "Vasco × " + j.adversario : j.adversario + " × Vasco";
    faixaJogo =
      '<div class="proximo-jogo"><div class="container">' +
      '<span class="rotulo">Próximo jogo</span>' +
      "<strong>" + esc(confronto(prox)) + "</strong>" +
      "<span>" + esc(dataJogo(prox.data)) + " · " + esc(prox.competicao) + "</span>" +
      '<span class="contagem" id="contagem"></span>' +
      "</div></div>";
  }

  const cab =
    '<header class="topo"><div class="container">' +
    '<a href="index.html" class="marca" aria-label="Página inicial"><span class="marca-icone"><span></span></span>' +
    "<span>" + esc(D.clube.nome) + "<small>Gigante da Colina</small></span></a>" +
    '<nav class="menu" aria-label="Principal">' +
    links.map(l => '<a href="' + l.href + '"' + (l.id === pagina ? ' class="ativo" aria-current="page"' : "") + ">" + l.texto + "</a>").join("") +
    "</nav></div></header>" + '<div class="faixa"></div>' + faixaJogo;

  const rodape =
    '<footer class="rodape"><div class="container">' +
    "<div><h4>" + esc(D.clube.nome) + "</h4><p>Site de notícias feito por torcedores. Sem vínculo oficial com o clube.</p></div>" +
    "<div><h4>Navegue</h4>" + links.map(l => '<a href="' + l.href + '">' + l.texto + "</a>").join("") + "</div>" +
    "<div><h4>Editorias</h4>" + D.categorias.map(c => '<a href="noticias.html?cat=' + encodeURIComponent(c) + '">' + esc(c) + "</a>").join("") + "</div>" +
    '<div class="direitos">© ' + new Date().getFullYear() + " " + esc(D.clube.nome) + ' · <span class="ouro">Saudações vascaínas</span></div>' +
    "</div></footer>";

  const navInferior =
    '<nav class="nav-inferior" aria-label="Navegação rápida">' +
    links.map(l => '<a href="' + l.href + '"' + (l.id === pagina ? ' class="ativo"' : "") + ">" + icones[l.id] + l.texto + "</a>").join("") +
    "</nav>";

  document.body.insertAdjacentHTML("afterbegin", cab);
  document.body.insertAdjacentHTML("beforeend", rodape + navInferior);

  /* contagem regressiva */
  if (prox) {
    const el = document.getElementById("contagem");
    const tick = () => {
      const ms = new Date(prox.data) - new Date();
      if (ms <= 0) { el.textContent = "É hoje!"; return; }
      const d = Math.floor(ms / 86400000), h = Math.floor(ms / 3600000) % 24, m = Math.floor(ms / 60000) % 60;
      el.textContent = (d ? d + "d " : "") + h + "h " + m + "min";
    };
    tick(); setInterval(tick, 30000);
  }

  /* expõe para as páginas */
  window.Site = { D, esc, capa, dataCurta, dataJogo, tempoAtras, noticiasOrdenadas, proximos, realizados, partidaHTML, resultado, icones };
})();

// Topo, faixa do próximo jogo, rodapé e funções usadas pelas páginas
(function () {
  const D = window.DADOS;
  const pagina = document.body.dataset.pagina || "";

  const links = [
    { id: "inicio", href: "index.html", texto: "Início" },
    { id: "noticias", href: "noticias.html", texto: "Notícias" },
    { id: "jogos", href: "jogos.html", texto: "Jogos" },
    { id: "elenco", href: "elenco.html", texto: "Elenco" }
  ];

  const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const dias = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

  function dataCurta(iso) {
    const d = new Date(iso.length === 10 ? iso + "T12:00" : iso);
    return d.getDate() + "/" + String(d.getMonth() + 1).padStart(2, "0");
  }
  function dataJogo(iso) {
    const d = new Date(iso);
    const h = d.getHours() + "h" + (d.getMinutes() ? String(d.getMinutes()).padStart(2, "0") : "");
    return dias[d.getDay()] + ", " + d.getDate() + " " + meses[d.getMonth()] + ", " + h;
  }
  function tempoAtras(iso) {
    const dd = Math.floor((Date.now() - new Date(iso + "T12:00")) / 86400000);
    if (dd <= 0) return "hoje";
    if (dd === 1) return "ontem";
    if (dd < 7) return "há " + dd + " dias";
    return dataCurta(iso);
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function capa(n) {
    return '<div class="capa">' + (n.imagem ? '<img src="' + esc(n.imagem) + '" alt="" loading="lazy">' : "") + "</div>";
  }
  const noticiasOrdenadas = () => D.noticias.slice().sort((a, b) => b.data.localeCompare(a.data));
  const proximos = () => D.jogos.filter(j => !j.gols && new Date(j.data) > new Date()).sort((a, b) => a.data.localeCompare(b.data));
  const realizados = () => D.jogos.filter(j => j.gols).sort((a, b) => b.data.localeCompare(a.data));
  const confronto = j => j.casa ? "Vasco x " + j.adversario : j.adversario + " x Vasco";

  function partidaHTML(j) {
    const nos = '<div class="time"><div class="escudo nosso">' + esc(D.clube.sigla) + "</div>Vasco</div>";
    const eles = '<div class="time"><div class="escudo">' + esc(j.sigla) + "</div>" + esc(j.adversario) + "</div>";
    let centro = '<div class="placar vs">x</div>';
    if (j.gols) {
      const [a, b] = j.gols; // a = Vasco, b = adversário
      centro = '<div class="placar">' + (j.casa ? a + " x " + b : b + " x " + a) + "</div>";
    }
    return '<div class="jogo">' + (j.casa ? nos + centro + eles : eles + centro + nos) + "</div>";
  }
  function resultado(j) {
    const [a, b] = j.gols;
    return a > b ? "V" : a < b ? "D" : "E";
  }

  const prox = proximos()[0];
  const faixaJogo = prox
    ? '<div class="proximo-jogo"><div class="container">' +
      '<span class="rotulo">Próximo jogo</span>' +
      "<strong>" + esc(confronto(prox)) + "</strong>" +
      "<span>" + esc(dataJogo(prox.data)) + " · " + esc(prox.competicao) + "</span>" +
      '<span class="contagem" id="contagem"></span>' +
      "</div></div>"
    : "";

  const menu = cls => links.map(l => '<a href="' + l.href + '"' + (l.id === pagina ? ' class="ativo"' + (cls ? ' aria-current="page"' : "") : "") + ">" + l.texto + "</a>").join("");

  document.body.insertAdjacentHTML("afterbegin",
    '<header class="topo"><div class="container">' +
    '<a href="index.html" class="marca">' + esc(D.clube.nome) + "</a>" +
    '<nav class="menu">' + menu(true) + "</nav></div></header>" + faixaJogo);

  document.body.insertAdjacentHTML("beforeend",
    '<footer class="rodape"><div class="container">' +
    '<a href="index.html" class="marca">' + esc(D.clube.nome) + "</a>" +
    menu(false) +
    '<p class="direitos">© ' + new Date().getFullYear() + " " + esc(D.clube.nome) + ". Site independente, sem ligação com o clube.</p>" +
    "</div></footer>" +
    '<nav class="nav-inferior">' + menu(false) + "</nav>");

  if (prox) {
    const el = document.getElementById("contagem");
    const tick = () => {
      const ms = new Date(prox.data) - new Date();
      if (ms <= 0) { el.textContent = "hoje"; return; }
      const d = Math.floor(ms / 86400000), h = Math.floor(ms / 3600000) % 24, m = Math.floor(ms / 60000) % 60;
      el.textContent = "faltam " + (d ? d + "d " : "") + h + "h" + String(m).padStart(2, "0");
    };
    tick();
    setInterval(tick, 30000);
  }

  window.Site = { D, esc, capa, dataCurta, dataJogo, tempoAtras, noticiasOrdenadas, proximos, realizados, partidaHTML, resultado, confronto };
})();

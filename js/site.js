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
  // recebe o jogo (ou só a data); sem horário confirmado mostra "horário a definir"
  function dataJogo(j) {
    const jogo = typeof j === "string" ? { data: j, horaDefinida: true } : j;
    if (!jogo.data) return (jogo.rodada ? jogo.rodada + ", " : "") + "data a definir";
    const d = new Date(jogo.data);
    const h = jogo.horaDefinida === false ? "horário a definir" : d.getHours() + "h" + (d.getMinutes() ? String(d.getMinutes()).padStart(2, "0") : "");
    return dias[d.getDay()] + ", " + d.getDate() + " " + meses[d.getMonth()] + (d.getFullYear() !== new Date().getFullYear() ? " " + d.getFullYear() : "") + ", " + h;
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
  // jogos sem data ficam no fim, na ordem das rodadas
  const proximos = () => D.jogos.filter(j => !j.gols && (!j.data || new Date(j.data) > new Date()))
    .sort((a, b) => (a.data || "9999").localeCompare(b.data || "9999") || (parseInt(a.rodada) || 0) - (parseInt(b.rodada) || 0));
  const realizados = () => D.jogos.filter(j => j.gols && j.data).sort((a, b) => b.data.localeCompare(a.data));
  const confronto = j => j.casa ? "Vasco x " + j.adversario : j.adversario + " x Vasco";

  const escudoHTML = (img, txt, cls) => img
    ? '<img class="escudo-img" src="' + esc(img) + '" alt="" loading="lazy">'
    : '<div class="escudo' + (cls || "") + '">' + esc(txt) + "</div>";

  function partidaHTML(j) {
    const nos = '<div class="time">' + escudoHTML(j.escudoVasco, D.clube.sigla, " nosso") + "Vasco</div>";
    const eles = '<div class="time">' + escudoHTML(j.escudo, j.sigla) + esc(j.adversario) + "</div>";
    let centro = '<div class="placar vs">x</div>';
    if (j.gols) {
      const [a, b] = j.gols; // a = Vasco, b = adversário
      const pen = j.penaltis ? '<small class="penaltis">pên. ' + (j.casa ? j.penaltis[0] + " x " + j.penaltis[1] : j.penaltis[1] + " x " + j.penaltis[0]) + "</small>" : "";
      centro = '<div class="placar">' + (j.casa ? a + " x " + b : b + " x " + a) + pen + "</div>";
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
      "<span>" + esc(dataJogo(prox)) + " · " + esc(prox.competicao) + "</span>" +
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
      if (!prox.horaDefinida) { el.textContent = ""; return; }
      if (ms <= 0) { el.textContent = "hoje"; return; }
      const d = Math.floor(ms / 86400000), h = Math.floor(ms / 3600000) % 24, m = Math.floor(ms / 60000) % 60;
      el.textContent = "faltam " + (d ? d + "d " : "") + h + "h" + String(m).padStart(2, "0");
    };
    tick();
    setInterval(tick, 30000);
  }

  // nome e link da classificação (as páginas preenchem a tabela)
  document.addEventListener("DOMContentLoaded", () => {
    const nome = document.getElementById("tabela-nome"), link = document.getElementById("tabela-link");
    if (nome && D.tabelaNome) nome.textContent = D.tabelaNome;
    if (link) link.href = D.tabelaLink || "#";
    const corpo = document.getElementById("painel-tabela");
    if (corpo && !(D.tabela || []).length) corpo.innerHTML = '<p class="meta">Classificação indisponível no momento.</p>';
  });

  window.Site = { D, esc, capa, dataCurta, dataJogo, tempoAtras, noticiasOrdenadas, proximos, realizados, partidaHTML, resultado, confronto };
})();

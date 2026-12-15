// Leitura dos dados da ESPN, usada pela página Jogos e por scripts/gerar-temporada.js
(function (exporta) {
  const VASCO = "3454";

  const competicoes = {
    "Brazilian Serie A": "Brasileirão",
    "Brazilian Campeonato Carioca": "Carioca",
    "Copa do Brasil": "Copa do Brasil",
    "CONMEBOL Sudamericana": "Sul-Americana",
    "CONMEBOL Libertadores": "Libertadores",
    "Copa do Nordeste": "Copa do Nordeste",
    "Club Friendly": "Amistoso"
  };

  // um jogo da agenda da ESPN no formato do site
  function lerEvento(e) {
    const c = e.competitions && e.competitions[0];
    if (!c) return null;
    const nos = c.competitors.find(t => t.id === VASCO);
    const eles = c.competitors.find(t => t.id !== VASCO);
    if (!nos || !eles) return null;
    const estado = c.status.type.state; // pre, in, post
    const placar = t => t.score && typeof t.score === "object" ? t.score.value : t.score != null ? Number(t.score) : null;
    const pen = t => t.score && typeof t.score === "object" ? t.score.shootoutScore : t.shootoutScore;
    const liga = (e.league && e.league.name) || "";
    return {
      id: e.id,
      data: e.date,
      horaOk: c.timeValid !== false && e.timeValid !== false,
      comp: competicoes[liga] || liga,
      casa: nos.homeAway === "home",
      adversario: eles.team.displayName,
      adversarioCurto: eles.team.shortDisplayName || eles.team.displayName,
      escudo: eles.team.logos && eles.team.logos[0] ? eles.team.logos[0].href : "",
      local: c.venue ? c.venue.fullName : "",
      estado,
      gols: estado === "pre" ? null : [placar(nos), placar(eles)],
      pen: pen(nos) != null && pen(eles) != null ? [pen(nos), pen(eles)] : null
    };
  }

  // gols do Vasco no resumo da partida (gol contra do adversário conta para o Vasco)
  function golsDoVasco(resumo) {
    return (resumo.keyEvents || [])
      .filter(k => !k.shootout && k.team && k.team.id === VASCO && /goal|penalty - scored/i.test((k.type && k.type.text) || ""))
      .map(k => {
        const tipo = /own goal/i.test(k.type.text) ? "contra" : /penalty/i.test(k.type.text) ? "pen" : "";
        const p = k.participants && k.participants[0] && k.participants[0].athlete;
        return { n: p ? p.displayName : "?", m: (k.clock && k.clock.displayValue) || "", t: tipo };
      });
  }

  exporta.VASCO = VASCO;
  exporta.lerEvento = lerEvento;
  exporta.golsDoVasco = golsDoVasco;
})(typeof module !== "undefined" ? module.exports : (window.ESPN = {}));

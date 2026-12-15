// Jogos e classificação do Vasco, lidos do site Competições Vasco 2027
// (que se atualiza sozinho com CBF, FERJ, ge e ESPN).
(function () {
  const BASE = "https://fabiooliveira-1980.github.io/competicoes-vasco-2027/";
  const C = window.CAMPEONATOS || {};
  const D = window.DADOS;
  const ehVasco = t => t && /vasco/i.test(t.nome || t.time || "");
  const escudo = e => !e ? "" : /^https?:/.test(e) ? e : BASE + e;
  const sigla = nome => nome.normalize("NFD").replace(/[^A-Za-z ]/g, "").replace(/^(EC|SE|CR|AC|FC) /, "").slice(0, 3).toUpperCase();

  const curto = nome => nome.replace(/\s*\d{4}$/, "").replace("Campeonato ", "").replace(" Série A", "");

  const jogos = [];
  const vistos = new Set();
  for (const camp of Object.values(C)) {
    const nomeCamp = curto(camp.nome);
    for (const fase of camp.fases || []) {
      const lista = (fase.jogos || []).concat(...(fase.confrontos || []).map(c => c.jogos || []));
      for (const j of lista) {
        if (!j.mandante || !j.visitante || vistos.has(j.id)) continue;
        const casa = ehVasco(j.mandante);
        if (!casa && !ehVasco(j.visitante)) continue;
        vistos.add(j.id);
        const nos = casa ? j.mandante : j.visitante;
        const eles = casa ? j.visitante : j.mandante;
        const temData = /^\d{2}\/\d{2}\/\d{4}$/.test((j.data || "").trim());
        const [dia, mes, ano] = temData ? j.data.trim().split("/") : [];
        jogos.push({
          data: temData ? ano + "-" + mes + "-" + dia + "T" + (j.hora || "12:00") : null,
          horaDefinida: !!j.hora,
          rodada: j.rotulo || (j.rodada ? j.rodada + "ª rodada" : ""),
          competicao: fase.tipo === "mata-mata" ? nomeCamp + ", " + fase.nome : nomeCamp,
          casa,
          adversario: eles.nome,
          sigla: sigla(eles.nome),
          escudo: escudo(eles.escudo),
          escudoVasco: escudo(nos.escudo),
          local: j.local || "",
          gols: j.encerrado ? [nos.gols, eles.gols] : null,
          penaltis: j.encerrado && nos.penaltis != null ? [nos.penaltis, eles.penaltis] : null,
          campeonato: camp.id
        });
      }
    }
  }
  D.jogos = jogos;

  // Classificação: campeonato do próximo jogo (ou do último), grupo do Vasco, 2 acima e 2 abaixo
  const agora = new Date();
  const prox = jogos.filter(j => !j.gols && j.data && new Date(j.data) > agora).sort((a, b) => a.data.localeCompare(b.data))[0];
  const ult = jogos.filter(j => j.gols).sort((a, b) => b.data.localeCompare(a.data))[0];
  D.tabela = [];
  for (const ref of [prox, ult]) {
    const camp = ref && C[ref.campeonato];
    if (!camp) continue;
    for (const fase of camp.fases || []) {
      for (const g of fase.grupos || []) {
        const linhas = g.oficial || [];
        const i = linhas.findIndex(ehVasco);
        if (i < 0) continue;
        const ini = Math.max(0, Math.min(i - 2, linhas.length - 5));
        D.tabela = linhas.slice(ini, ini + 5).map(t => ({ pos: t.pos, time: ehVasco(t) ? "Vasco" : t.time, pts: t.pts, j: t.j, sg: t.sg, nosso: ehVasco(t) }));
        D.tabelaNome = curto(camp.nome) + (fase.grupos.length > 1 ? ", " + g.nome : "");
        break;
      }
      if (D.tabela.length) break;
    }
    if (D.tabela.length) break;
  }
  D.tabelaLink = BASE;
})();

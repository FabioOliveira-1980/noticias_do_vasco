// Gera js/temporada.js com todos os jogos do Vasco (ESPN): placar, pênaltis e autores dos gols.
// Uso: node scripts/gerar-temporada.js   (roda sozinho no GitHub Actions, ver .github/workflows)
// Gols já baixados são reaproveitados; só os jogos novos são consultados.
const fs = require("fs");
const path = require("path");
const { lerEvento, golsDoVasco, VASCO } = require("../js/espn.js");

const ARQ = path.join(__dirname, "..", "js", "temporada.js");
const API = "https://site.api.espn.com/apis/site/v2/sports/soccer/all";
const dorme = ms => new Promise(r => setTimeout(r, ms));

async function pega(url) {
  for (let i = 0; i < 4; i++) {
    const r = await fetch(url);
    if (r.ok) return r.json();
    await dorme(5000 * (i + 1));
  }
  throw new Error("ESPN não respondeu: " + url);
}

function lerAnterior() {
  try {
    const txt = fs.readFileSync(ARQ, "utf8");
    return JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1));
  } catch { return { jogos: [] }; }
}

(async () => {
  const anterior = lerAnterior();
  const golsGuardados = new Map(anterior.jogos.filter(j => j.gm).map(j => [j.id, j.gm]));
  const ano = new Date().getFullYear();

  const eventos = new Map();
  for (const temporada of [ano - 1, ano, ano + 1]) {
    const d = await pega(`${API}/teams/${VASCO}/schedule?season=${temporada}`);
    for (const e of d.events || []) eventos.set(e.id, e);
  }
  const fut = await pega(`${API}/teams/${VASCO}/schedule?fixture=true`);
  for (const e of fut.events || []) if (!eventos.has(e.id)) eventos.set(e.id, e);

  const jogos = [];
  for (const e of eventos.values()) {
    const j = lerEvento(e);
    if (!j) continue;
    if (j.estado === "post") {
      if (golsGuardados.has(j.id)) j.gm = golsGuardados.get(j.id);
      else {
        const resumo = await pega(`${API}/summary?event=${j.id}`);
        j.gm = golsDoVasco(resumo);
        await dorme(400);
      }
    }
    jogos.push(j);
  }
  jogos.sort((a, b) => a.data.localeCompare(b.data));
  // guarda só o ano atual e o seguinte (o anterior só enquanto o atual não tiver jogos)
  const anoDe = j => Number(j.data.slice(0, 4));
  const minimo = jogos.some(j => anoDe(j) === ano && j.estado === "post") ? ano : ano - 1;
  jogos.splice(0, jogos.length, ...jogos.filter(j => anoDe(j) >= minimo));

  const novo = { atualizadoEm: new Date().toISOString(), jogos };
  const igual = JSON.stringify(anterior.jogos) === JSON.stringify(jogos);
  if (igual) { console.log("Nada mudou (" + jogos.length + " jogos)."); return; }
  fs.writeFileSync(ARQ, "// Gerado por scripts/gerar-temporada.js. Não editar à mão.\nwindow.TEMPORADA = " + JSON.stringify(novo) + ";\n");
  console.log("Salvo: " + jogos.length + " jogos.");
})().catch(e => { console.error(e.message); process.exit(1); });

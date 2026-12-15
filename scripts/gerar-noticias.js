// Busca as listas públicas de notícias do Vasco (ge, SuperVasco, CRVG e NETVASCO) e grava js/noticias.js.
// Guarda só título, linha fina (quando o portal manda), data, portal, link e o endereço da foto de capa
// (a foto não é copiada: o site só aponta para ela, nos 3 destaques, com o nome do portal). O texto e as fotos
// das matérias ficam nos portais: o site mostra a lista e leva o leitor para a matéria original.
// Uso: node scripts/gerar-noticias.js   (Node 18 ou mais novo)
const fs = require("fs");
const path = require("path");

const ARQUIVO = path.join(__dirname, "..", "js", "noticias.js");
const MAXIMO = 200;
const FONTES = [
  { nome: "ge", url: "https://ge.globo.com/rss/ge/futebol/times/vasco/" },
  { nome: "SuperVasco", url: "https://www.supervasco.com/feed" },
  { nome: "CRVG", url: "https://crvascodagama.com/feed/" },   // site oficial do clube (esportes olímpicos e comunicados)
  { nome: "NETVASCO", url: "https://www.netvasco.com.br/news/rss.xml" }   // traz também o que sai no vasco.com.br
  // vasco.com.br (futebol/SAF) bloqueia programas e não tem lista pública: fica de fora
];

const entidades = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
function texto(s) {
  return (s || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) =>
      e[0] === "#" ? String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : +e.slice(1)) : entidades[e.toLowerCase()] ?? m)
    .replace(/\s+/g, " ")
    .trim();
}
const tag = (bloco, nome) => { const m = bloco.match(new RegExp("<" + nome + "\\b[^>]*>([\\s\\S]*?)</" + nome + ">", "i")); return m ? m[1] : ""; };

function ler(xml, fonte) {
  const itens = [];
  // o SuperVasco não manda data por notícia: usa a hora em que a lista foi atualizada
  // (e, para quem já estava salvo, a data guardada da primeira vez que apareceu)
  const dataDaLista = texto(tag(xml.split(/<(item|entry)\b/i)[0], "updated"));
  // RSS (<item>) ou Atom (<entry>)
  for (const m of xml.matchAll(/<(item|entry)\b[\s\S]*?<\/\1>/gi)) {
    const b = m[0];
    const titulo = texto(tag(b, "title"));
    const link = texto(tag(b, "link")) || ((b.match(/<link\b[^>]*href="([^"]+)"/i) || [])[1] || "");
    const data = new Date(texto(tag(b, "pubDate")) || texto(tag(b, "published")) || texto(tag(b, "updated")) || dataDaLista);
    let resumo = texto(tag(b, "atom:subtitle"));
    if (resumo === titulo) resumo = "";
    if (!titulo || !/^https:\/\//.test(link) || isNaN(data)) continue;
    const foto = (b.match(/<media:content[^>]*url="([^"]+)"[^>]*medium="image"/i) || b.match(/<enclosure[^>]*url="([^"]+)"[^>]*type="image/i) || [])[1] || "";
    const item = { t: titulo, r: resumo.slice(0, 220), d: data.toISOString(), f: fonte, l: link, i: texto(foto) };
    if (!/<(pubDate|published|updated)\b/i.test(b)) Object.defineProperty(item, "temData", { value: false });
    itens.push(item);
  }
  return itens;
}

async function baixar(fonte) {
  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    try {
      const r = await fetch(fonte.url, { headers: { "User-Agent": "Mozilla/5.0 (noticias-do-vasco)" } });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const itens = ler(await r.text(), fonte.nome);
      console.log(fonte.nome + ": " + itens.length + " notícias");
      return itens;
    } catch (e) {
      console.log(fonte.nome + ": falhou (" + e.message + "), tentativa " + tentativa);
      await new Promise(ok => setTimeout(ok, 2000));
    }
  }
  return null;
}

// hora de publicação e foto de capa (og:image) lidas na página da matéria
async function lerPagina(url) {
  try {
    const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (noticias-do-vasco)" } });
    const html = await r.text();
    const m = html.match(/article:published_time"\s+content="([^"]+)"/i) || html.match(/"datePublished"\s*:\s*"([^"]+)"/i) || html.match(/<time\s+datetime="([^"]+)"/i);
    const d = m && new Date(m[1]);
    const f = (html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i) || [])[1] || "";
    // ícone ou logo do site no lugar da foto da matéria não serve
    const ok = /^https:\/\//.test(f) && !/favicon|\.ico(\?|$)|logo|\/supervasco\.png/i.test(f);
    return { d: d && !isNaN(d) ? d.toISOString() : null, i: ok ? texto(f) : "" };
  } catch (e) { return {}; }
}

(async () => {
  // o que já estava salvo: se um portal falhar, as notícias dele continuam
  let antigas = [];
  try { global.window = {}; require(ARQUIVO); antigas = window.NOTICIAS.itens; } catch (e) {}

  const porLink = new Map(antigas.map(n => [n.l, n]));
  for (const fonte of FONTES) {
    const novas = await baixar(fonte);
    if (!novas) continue;
    for (const n of novas) {
      const velha = porLink.get(n.l);
      // sem data ou sem foto na lista: usa o que já estava guardado; se é nova, lê na página da matéria
      if (velha && n.temData === false) n.d = velha.d;
      if (velha && !n.i && "i" in velha) n.i = velha.i;
      if ((!velha && n.temData === false) || (!n.i && !(velha && "i" in velha))) {
        const p = await lerPagina(n.l);
        if (p.d && n.temData === false) n.d = p.d;
        if (!n.i) n.i = p.i || "";
        await new Promise(ok => setTimeout(ok, 300));
      }
      porLink.set(n.l, n);
    }
  }
  // mesmo título em dois portais: fica só o primeiro
  const vistos = new Set();
  const itens = [...porLink.values()]
    .sort((a, b) => b.d.localeCompare(a.d))
    .filter(n => { const k = n.t.toLowerCase(); if (vistos.has(k)) return false; vistos.add(k); return true; })
    .slice(0, MAXIMO);

  if (JSON.stringify(itens) === JSON.stringify(antigas)) { console.log("Nada mudou (" + itens.length + " notícias)."); return; }
  fs.writeFileSync(ARQUIVO,
    "// Gerado por scripts/gerar-noticias.js. Não edite à mão.\n" +
    "// t = título, r = linha fina, d = data, f = portal, l = link da matéria original, i = foto de capa (no portal)\n" +
    "window.NOTICIAS = " + JSON.stringify({ atualizado: new Date().toISOString(), itens }, null, 0).replace(/\},\{/g, "},\n{") + ";\n");
  console.log("Salvo: " + itens.length + " notícias.");
})();

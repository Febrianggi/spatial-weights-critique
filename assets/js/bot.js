/*
  Hybrid data assistant for Spatial Weights Critique (Columbus, Ohio 1980 CRIME).
  - When WORKER_URL is configured, sends the question plus a compact verified context
    from assets/data/bot-data.json to the Cloudflare Worker proxy (Gemini primary, Groq failover).
  - When WORKER_URL is empty, offline, or the proxy is unavailable/rate-limited, falls back
    automatically to a local bilingual rule engine with zero external requests.
  Used by both the landing page (/) and the dashboard (/dashboard_html/).
*/
// Paste your deployed Cloudflare Worker URL here (e.g. "https://spatial-weights-bot.yourname.workers.dev").
// Leave empty ("") to stay 100% local.
const WORKER_URL = "https://spatial-weights-bot.febrianggicaesarimmanuel.workers.dev/";

(function () {
  "use strict";
  if (document.getElementById("sw-bot-root")) return;

  const SCRIPT_EL = document.currentScript || document.querySelector('script[src*="bot.js"]');
  const DATA_URL = SCRIPT_EL && SCRIPT_EL.getAttribute("src")
    ? new URL("../data/bot-data.json", new URL(SCRIPT_EL.getAttribute("src"), location.href)).href
    : "assets/data/bot-data.json";

  const ICON_SVG =
    '<svg class="sw-bot-ico" viewBox="0 0 28 28" aria-hidden="true">' +
    '<rect x="2" y="2" width="24" height="24" rx="4" fill="#FAFAF7" stroke="#17233B" stroke-width="1.6"/>' +
    '<rect x="5" y="5" width="5" height="5" fill="#FAFAF7" stroke="#17233B" stroke-width="1"/>' +
    '<rect x="11.5" y="5" width="5" height="5" fill="#24477A" stroke="#17233B" stroke-width="1"/>' +
    '<rect x="18" y="5" width="5" height="5" fill="#FAFAF7" stroke="#17233B" stroke-width="1"/>' +
    '<rect x="5" y="11.5" width="5" height="5" fill="#24477A" stroke="#17233B" stroke-width="1"/>' +
    '<rect x="11.5" y="11.5" width="5" height="5" fill="#7D1F31" stroke="#17233B" stroke-width="1"/>' +
    '<rect x="18" y="11.5" width="5" height="5" fill="#24477A" stroke="#17233B" stroke-width="1"/>' +
    '<rect x="5" y="18" width="5" height="5" fill="#FAFAF7" stroke="#17233B" stroke-width="1"/>' +
    '<rect x="11.5" y="18" width="5" height="5" fill="#24477A" stroke="#17233B" stroke-width="1"/>' +
    '<rect x="18" y="18" width="5" height="5" fill="#FAFAF7" stroke="#17233B" stroke-width="1"/>' +
    "</svg>";

  const UI = {
    id: {
      launch: "Tanya Asisten",
      title: "Asisten Spasial",
      close: "Tutup",
      nudge: "Halo, saya Asisten Spasial. Tanya soal 32 matriks bobot, Moran's I, Geary's C, LISA FDR, atau simulasi Columbus 1980.",
      nudgeClose: "Tutup notifikasi",
      intro: "Tanyakan soal 32 matriks bobot spasial, 49 wilayah Columbus (CRIME), LISA FDR 5%, jackknife, atau hasil simulasi.",
      label: "Pertanyaan Anda",
      placeholder: "Contoh: Kenapa 1/d · W direkomendasikan? atau bandingkan queen_W dan knn2_W",
      send: "Kirim",
      you: "Anda",
      bot: "Asisten Spasial",
      loading: "Memuat data...",
      thinking: "Menyusun jawaban...",
      error: "Data gagal dimuat. Muat ulang halaman lalu coba lagi.",
      suggestions: [
        "Matriks mana yang direkomendasikan?",
        "Bandingkan Queen W dan 1/d W",
        "Berapa rentang Moran's I dan LISA?",
        "Wilayah mana paling tinggi CRIME?",
        "Hasil jackknife?"
      ],
      footLocal: "Mode lokal: Tidak ada AI yang terlibat.",
      footAi: (prov) => `Dijawab AI (${prov === "groq" ? "Groq" : "Gemini"}) berdasarkan data dashboard.`,
      help: "Coba sebut nama matriks (misalnya \"Queen W\", \"1/d W\", \"knn2_W\", \"band165_W\"), bandingkan dua matriks, tanya \"rekomendasi\", \"rentang Moran/LISA\", \"jackknife\", \"simulasi\", atau \"POLYID 16\".",
      nf: (v, d = 2) => Number(v).toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d })
    },
    en: {
      launch: "Ask Assistant",
      title: "Spatial Assistant",
      close: "Close",
      nudge: "Hi, I'm the Spatial Assistant. Ask about the 32 weights matrices, Moran's I, Geary's C, LISA FDR, or the Columbus 1980 simulation.",
      nudgeClose: "Dismiss notification",
      intro: "Ask about the 32 spatial weights matrices, 49 Columbus neighbourhoods (CRIME), 5% FDR LISA, jackknife, or simulation results.",
      label: "Your question",
      placeholder: "Example: Why is 1/d · W recommended? or compare queen_W and knn2_W",
      send: "Send",
      you: "You",
      bot: "Spatial Assistant",
      loading: "Loading data...",
      thinking: "Writing answer...",
      error: "Failed to load data. Reload the page and try again.",
      suggestions: [
        "Which matrix is recommended?",
        "Compare Queen W and 1/d W",
        "Range of Moran's I and LISA?",
        "Highest CRIME neighbourhood?",
        "Jackknife results?"
      ],
      footLocal: "Local mode: No AI involved.",
      footAi: (prov) => `Answered by AI (${prov === "groq" ? "Groq" : "Gemini"}) from dashboard data.`,
      help: "Try naming a matrix (e.g. \"Queen W\", \"1/d W\", \"knn2_W\", \"band165_W\"), comparing two matrices, or asking about \"recommendation\", \"Moran/LISA range\", \"jackknife\", \"simulation\", or \"POLYID 16\".",
      nf: (v, d = 2) => Number(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d })
    }
  };

  const css = `
.sw-bot-launch {
  position: fixed; z-index: 45; right: 16px; bottom: 16px; display: inline-flex; align-items: center; gap: 8px;
  min-height: 46px; padding: 7px 15px; border-radius: 999px; border: 1.5px solid #17233B;
  background: #17233B; color: #FAFAF7; font: 600 14px/1 "Inter", system-ui, sans-serif;
  cursor: var(--cur-pointer, pointer); box-shadow: 0 8px 22px rgba(23, 35, 59, 0.28);
  touch-action: manipulation; transition: background-color 220ms ease;
}
.sw-bot-launch:hover { background: #7D1F31; border-color: #7D1F31; }
.sw-bot-launch[aria-expanded="true"] { display: none; }
.sw-bot-launch .sw-bot-ico { width: 26px; height: 26px; margin-left: -4px; flex: 0 0 auto; }
.sw-bot-dot {
  position: absolute; top: 1px; right: 3px; width: 9px; height: 9px; border-radius: 999px;
  background: #7D1F31; border: 2px solid #FAFAF7; pointer-events: none;
}
.sw-bot-launch:not(.has-nudge) .sw-bot-dot { display: none; }
.sw-nudge {
  position: fixed; z-index: 45; right: 16px; bottom: 72px; width: min(312px, calc(100vw - 32px));
  display: flex; align-items: flex-start; gap: 6px; padding: 10px 8px 10px 12px;
  background: #FAFAF7; color: #17233B; border: 1px solid #C9D3DF; border-top: 2px solid #7D1F31;
  border-radius: 6px; box-shadow: 0 10px 26px rgba(23, 35, 59, 0.16);
  font: 500 13.5px/1.45 "Inter", system-ui, sans-serif;
  opacity: 0; transform: translateY(8px); transition: opacity 220ms ease, transform 220ms ease;
}
.sw-nudge.is-open { opacity: 1; transform: translateY(0); }
.sw-nudge[hidden] { display: none !important; }
.sw-nudge-open {
  flex: 1 1 auto; min-width: 0; border: 0; padding: 0; background: transparent; color: inherit;
  font: inherit; text-align: left; cursor: var(--cur-pointer, pointer); display: flex; align-items: flex-start; gap: 10px;
}
.sw-nudge-open .sw-bot-ico { width: 28px; height: 28px; flex: 0 0 auto; margin-top: 2px; }
.sw-nudge-x {
  flex: 0 0 auto; min-width: 32px; min-height: 32px; border: 0; border-radius: 4px; background: transparent;
  color: #4B5566; font: 700 18px/1 "Inter", system-ui, sans-serif; cursor: var(--cur-pointer, pointer);
}
.sw-nudge-x:hover { background: #F1F1EC; color: #17233B; }
.sw-panel {
  position: fixed; z-index: 50; right: 16px; bottom: 16px; width: min(410px, calc(100vw - 24px));
  height: min(560px, calc(100vh - 32px)); display: flex; flex-direction: column; overflow: hidden;
  background: #FAFAF7; color: #17233B; border: 1px solid #C9D3DF; border-top: 3px solid #7D1F31;
  border-radius: 6px; box-shadow: 0 18px 44px rgba(23, 35, 59, 0.24);
  font: 400 14px/1.5 "Inter", system-ui, sans-serif;
}
.sw-panel[hidden] { display: none !important; }
.sw-head {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 11px 14px; background: #17233B; color: #FAFAF7;
}
.sw-head-left { display: flex; align-items: center; gap: 9px; min-width: 0; }
.sw-head-left .sw-bot-ico { width: 26px; height: 26px; flex: 0 0 auto; }
.sw-head h2 { margin: 0; font: 600 15px/1.2 "Source Serif 4", Georgia, serif; color: #FAFAF7; }
.sw-close {
  min-width: 34px; min-height: 34px; border: 1px solid rgba(250, 250, 247, 0.25); border-radius: 4px;
  background: transparent; color: #FAFAF7; font: 600 18px/1 "Inter", system-ui, sans-serif; cursor: var(--cur-pointer, pointer);
}
.sw-close:hover { background: rgba(250, 250, 247, 0.14); }
.sw-log {
  flex: 1 1 auto; overflow-y: auto; padding: 12px 14px; display: flex; flex-direction: column; gap: 10px;
  background: #F1F1EC;
}
.sw-msg {
  max-width: 92%; padding: 9px 12px; border-radius: 6px; white-space: pre-wrap; word-break: break-word;
}
.sw-msg.bot { align-self: flex-start; background: #FAFAF7; border: 1px solid #C9D3DF; color: #17233B; }
.sw-msg.user { align-self: flex-end; background: #17233B; color: #FAFAF7; }
.sw-msg-who { display: block; font-size: 11px; font-weight: 700; opacity: 0.72; margin-bottom: 3px; text-transform: uppercase; letter-spacing: 0.03em; }
.sw-chips { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 14px; background: #FAFAF7; border-top: 1px solid #C9D3DF; }
.sw-chip {
  padding: 5px 9px; border-radius: 999px; border: 1px solid #C9D3DF; background: #F1F1EC; color: #17233B;
  font: 500 12px/1.25 "Inter", system-ui, sans-serif; cursor: var(--cur-pointer, pointer);
}
.sw-chip:hover { border-color: #7D1F31; color: #7D1F31; background: #FAFAF7; }
.sw-form { display: flex; gap: 6px; padding: 10px 12px; background: #FAFAF7; border-top: 1px solid #C9D3DF; }
.sw-input {
  flex: 1 1 auto; min-width: 0; min-height: 40px; padding: 8px 10px; border: 1px solid #C9D3DF; border-radius: 4px;
  background: #fff; color: #17233B; font: 400 13.5px/1.3 "Inter", system-ui, sans-serif;
}
.sw-input:focus { outline: 2px solid #7D1F31; outline-offset: 1px; }
.sw-send {
  min-height: 40px; padding: 0 14px; border: 0; border-radius: 4px; background: #7D1F31; color: #fff;
  font: 600 13.5px/1 "Inter", system-ui, sans-serif; cursor: var(--cur-pointer, pointer);
}
.sw-send:hover { background: #5E1724; }
.sw-send:disabled { opacity: 0.55; cursor: default; }
.sw-foot {
  padding: 6px 14px 8px; font-size: 11.5px; color: #4B5566; background: #FAFAF7; border-top: 1px solid #E5E7EB;
}
@media (max-width: 520px) {
  .sw-panel { right: 8px; bottom: 8px; width: calc(100vw - 16px); height: min(76vh, 520px); }
  .sw-bot-launch { right: 12px; bottom: 12px; }
  .sw-nudge { right: 12px; bottom: 68px; }
}
@media (prefers-reduced-motion: reduce) {
  .sw-bot-launch, .sw-nudge { transition: none; }
}
`;

  function getLang() {
    const l = document.documentElement.getAttribute("data-lang") || document.documentElement.lang || "en";
    return l.toLowerCase().startsWith("id") ? "id" : "en";
  }

  function norm(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9./·=\s_-]+/g, " ").replace(/\s+/g, " ").trim();
  }

  let dataPromise = null;
  let cachedData = null;
  let cachedContext = null;
  const history = [];

  function loadData() {
    if (cachedData) return Promise.resolve(cachedData);
    if (!dataPromise) {
      dataPromise = fetch(DATA_URL).then((r) => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      }).then((d) => {
        cachedData = d;
        return d;
      });
    }
    return dataPromise;
  }

  function buildContext(d) {
    if (cachedContext) return cachedContext;
    const m = d.meta;
    const s = d.sensitivity;
    const lines = [
      `Study: Columbus, Ohio 1980 CRIME (burglaries & vehicle thefts per 1,000 households), n=${m.n} neighbourhoods, ${m.n_matrices} spatial weights matrices, ${m.nsim} permutations.`,
      `CRIME summary: mean=${m.mean}, sd=${m.sd}, median=${m.median}, min=${m.min}, max=${m.max}.`,
      `Reference matrix: ${m.ref} (Queen · W). Recommended matrix for Moran's I: ${m.rec_label} (${m.rec_id}). Best for Geary's C: ${m.rec_C_label} (${m.rec_C}).`,
      `Sensitivity ranges: Moran's I ${s.moran_min}..${s.moran_max} (all 32 significant positive); Geary's C ${s.geary_min}..${s.geary_max}; LISA 5% FDR significant count ${s.lisa_fdr_min}..${s.lisa_fdr_max} (median ${s.lisa_fdr_median}, High-High 0..${s.hh_max}).`,
      "Jackknife (0 significance changes across all deletions): " + d.jackknife.map((j) => `${j.ref || "ref"} ${j.index} most influential POLYID ${j.polyid} (max |dz|=${j.max_dz}, max |dES|=${j.max_des})`).join("; "),
      "Matrices (id|label|avg_nb|moran|moran_z|geary|geary_z|lisa_fdr|HH/LL/HL/LH|same_ref%|sim_pow_I|sim_reg_I|sim_reg_C):",
      ...d.matrices.map((x) =>
        `${x.id}|${x.label}|${x.avg_nb}|${x.moran}|${x.moran_z}|${x.geary}|${x.geary_z}|${x.lisa_fdr}|${x.hh}/${x.ll}/${x.hl}/${x.lh}|${x.same_ref_pct}|${x.sim_pow_I}|${x.sim_reg_I}|${x.sim_reg_C}`
      ),
      "Neighbourhoods (POLYID|CRIME|QueenW_FDR|sig_matrices_of_32):",
      ...d.areas.map((a) => `${a.id}|${a.crime}|${a.ref_class}|${a.sig_matrices}`)
    ];
    cachedContext = lines.join("\n");
    return cachedContext;
  }

  function findMatrices(q, d) {
    const low = norm(q);
    const hits = [];
    const seen = new Set();
    const add = (m) => { if (m && !seen.has(m.id)) { seen.add(m.id); hits.push(m); } };

    for (const m of d.matrices) {
      if (low.includes(m.id.toLowerCase())) add(m);
    }

    const wantB = /\b(b|biner|binary)\b/.test(low);
    const wantW = /\b(w|row|baris|standard)\b/.test(low) || !wantB;
    const pickStyle = (base) => {
      if (wantB && !/\bw\b/.test(low)) add(d.matrices.find((m) => m.id === base + "_B"));
      else add(d.matrices.find((m) => m.id === base + "_W"));
    };

    if (/\bqueen\b/.test(low)) pickStyle("queen");
    if (/\brook\b/.test(low)) pickStyle("rook");
    const knnMatches = [...low.matchAll(/\b(?:k\s*=?\s*|knn\s*)([234568])\b/g)];
    for (const km of knnMatches) pickStyle("knn" + km[1]);
    if (/1\s*\/\s*d\s*(?:\^?2|²)|idw\s*2/.test(low)) pickStyle("idw2");
    else if (/1\s*\/\s*d\b|idw\s*1|inverse distance|jarak terbalik/.test(low)) pickStyle("idw1");
    const bandMap = { "0.62": "band062", "0,62": "band062", "62": "band062", "0.75": "band075", "0,75": "band075", "75": "band075", "0.90": "band090", "0.9": "band090", "0,90": "band090", "90": "band090", "1.10": "band110", "1.1": "band110", "1,10": "band110", "110": "band110", "1.35": "band135", "1,35": "band135", "135": "band135", "1.65": "band165", "1,65": "band165", "165": "band165" };
    for (const [k, bid] of Object.entries(bandMap)) {
      if (low.includes("band" + k) || low.includes("d " + k) || low.includes("≤ " + k) || low.includes(k)) {
        if (k.length > 2 || /band|jarak|distance/.test(low)) pickStyle(bid);
      }
    }
    return hits;
  }

  function answerLocal(question, lang, d) {
    const t = UI[lang];
    const nf = t.nf;
    const low = norm(question);
    const m = d.meta;
    const s = d.sensitivity;

    const mats = findMatrices(question, d);
    if (mats.length >= 2 || (mats.length === 1 && /banding|compare|vs|versus/.test(low))) {
      const list = mats.length >= 2 ? mats.slice(0, 3) : [d.matrices.find((x) => x.id === "queen_W"), mats[0]];
      const head = lang === "id" ? "Perbandingan matriks bobot (CRIME, Columbus 1980):\n" : "Weights matrix comparison (CRIME, Columbus 1980):\n";
      return head + list.map((x) =>
        `${x.label} (${x.id}): Moran's I ${nf(x.moran, 4)} (z=${nf(x.moran_z, 2)}), Geary's C ${nf(x.geary, 4)} (z=${nf(x.geary_z, 2)}), LISA FDR ${x.lisa_fdr}/49 (HH ${x.hh}, LL ${x.ll}, HL ${x.hl}, LH ${x.lh}), regret simulasi Moran ${nf(x.sim_reg_I * 100, 1)} pp.`
      ).join("\n");
    }

    if (mats.length === 1 && !/rekomendasi|recommend|terbaik|best|rentang|range|sensitiv/.test(low)) {
      const x = mats[0];
      return lang === "id"
        ? `${x.label} (${x.id}, rata-rata ${nf(x.avg_nb, 2)} tetangga): Moran's I = ${nf(x.moran, 4)} (z = ${nf(x.moran_z, 3)}), Geary's C = ${nf(x.geary, 4)} (z = ${nf(x.geary_z, 3)}). LISA signifikan (FDR 5%): ${x.lisa_fdr} dari 49 wilayah (HH ${x.hh}, LL ${x.ll}, HL ${x.hl}, LH ${x.lh}; kesamaan ${nf(x.same_ref_pct, 1)}% terhadap Queen · W). Dalam simulasi, rata-rata daya Moran ${nf(x.sim_pow_I * 100, 1)}% dengan penyesalan maksimum ${nf(x.sim_reg_I * 100, 1)} poin persentase.`
        : `${x.label} (${x.id}, mean ${nf(x.avg_nb, 2)} neighbours): Moran's I = ${nf(x.moran, 4)} (z = ${nf(x.moran_z, 3)}), Geary's C = ${nf(x.geary, 4)} (z = ${nf(x.geary_z, 3)}). Significant LISA (5% FDR): ${x.lisa_fdr} of 49 neighbourhoods (HH ${x.hh}, LL ${x.ll}, HL ${x.hl}, LH ${x.lh}; ${nf(x.same_ref_pct, 1)}% match with Queen · W). In simulation, mean Moran power is ${nf(x.sim_pow_I * 100, 1)}% with maximum regret ${nf(x.sim_reg_I * 100, 1)} percentage points.`;
    }

    const pidMatch = low.match(/\b(?:polyid|wilayah|area|neighbourhood|neighborhood|id)\s*#?\s*(\d{1,2})\b/);
    if (pidMatch) {
      const pid = Number(pidMatch[1]);
      const a = d.areas.find((x) => x.id === pid);
      if (a) {
        return lang === "id"
          ? `Wilayah POLYID ${a.id}: tingkat CRIME = ${nf(a.crime, 2)} per 1.000 rumah tangga. Di acuan Queen · W (FDR 5%), kelasnya "${a.ref_class}" (p_FDR = ${nf(a.ref_p_fdr, 4)}). Wilayah ini signifikan (FDR 5%) pada ${a.sig_matrices} dari 32 matriks bobot.`
          : `Neighbourhood POLYID ${a.id}: CRIME rate = ${nf(a.crime, 2)} per 1,000 households. Under reference Queen · W (5% FDR), its class is "${a.ref_class}" (p_FDR = ${nf(a.ref_p_fdr, 4)}). It is significant (5% FDR) across ${a.sig_matrices} of 32 weights matrices.`;
      }
    }

    if (/tertinggi|paling tinggi|highest|max|maks/.test(low) && /crime|pencurian|wilayah|area|neighbourhood|neighborhood/.test(low)) {
      const top = [...d.areas].sort((a, b) => b.crime - a.crime).slice(0, 5);
      return (lang === "id" ? "5 wilayah dengan CRIME tertinggi (per 1.000 rumah tangga): " : "Top 5 neighbourhoods by CRIME (per 1,000 households): ") +
        top.map((a, i) => `${i + 1}. POLYID ${a.id} (${nf(a.crime, 2)})`).join(", ") + ".";
    }

    if (/terendah|paling rendah|lowest|min/.test(low) && /crime|pencurian|wilayah|area|neighbourhood|neighborhood/.test(low)) {
      const bot = [...d.areas].sort((a, b) => a.crime - b.crime).slice(0, 5);
      return (lang === "id" ? "5 wilayah dengan CRIME terendah (per 1.000 rumah tangga): " : "Lowest 5 neighbourhoods by CRIME (per 1,000 households): ") +
        bot.map((a, i) => `${i + 1}. POLYID ${a.id} (${nf(a.crime, 2)})`).join(", ") + ".";
    }

    if (/rekomendasi|recommend|terbaik|best|robust|tangguh|paling baik|pakai apa|choose|pilih/.test(low)) {
      const rec = d.matrices.find((x) => x.id === m.rec_id);
      return lang === "id"
        ? `Rekomendasi utama untuk Moran's I adalah ${m.rec_label} (${m.rec_id}) karena paling tangguh di simulasi 5 proses spasial (penyesalan daya maksimum hanya ${nf(rec.sim_reg_I * 100, 1)} poin persentase, sedangkan k=2 dan pita jarak lebar bisa kehilangan daya hingga 39 poin). Untuk Geary's C, peringkat teratas simulasi adalah ${m.rec_C_label}. Tetap laporkan matriks lain sebagai uji sensitivitas dan pastikan diagonal matriks nol.`
        : `The recommended default for Moran's I is ${m.rec_label} (${m.rec_id}), which has the lowest maximum power regret in the 5-process simulation (${nf(rec.sim_reg_I * 100, 1)} percentage points, compared with up to 39 points for k=2 and wide distance bands). For Geary's C, the top simulation matrix is ${m.rec_C_label}. Always report other matrices as a sensitivity check and keep the matrix diagonal zero.`;
    }

    if (/jackknife|pengaruh|influential|hapus|delete/.test(low)) {
      return lang === "id"
        ? `Uji jackknife (menghapus satu wilayah bergantian) menunjukkan 0 perubahan signifikansi untuk semua penghapusan. Wilayah paling berpengaruh adalah POLYID 7 (perubahan |Δz| terbesar hingga ${nf(Math.max(...d.jackknife.map((j) => j.max_dz)), 3)} pada Moran's I), namun kesimpulan pengelompokan global tetap signifikan.`
        : `Jackknife leave-one-out checks show 0 significance changes across all deletions. The most influential neighbourhood is POLYID 7 (largest |Δz| shift up to ${nf(Math.max(...d.jackknife.map((j) => j.max_dz)), 3)} for Moran's I), while the global clustering conclusion stays significant.`;
    }

    if (/simulasi|simulation|regret|penyesalan|daya|power/.test(low)) {
      const rec = d.matrices.find((x) => x.id === m.rec_id);
      const worst = [...d.matrices].sort((a, b) => b.sim_reg_I - a.sim_reg_I)[0];
      return lang === "id"
        ? `Simulasi ketangguhan menguji 32 matriks pada 5 proses spasial terkalibrasi. ${m.rec_label} paling tangguh untuk Moran's I (penyesalan maksimum ${nf(rec.sim_reg_I * 100, 1)} pp, rata-rata daya ${nf(rec.sim_pow_I * 100, 1)}%), sementara yang paling besar kehilangan dayanya adalah ${worst.label} (penyesalan maksimum ${nf(worst.sim_reg_I * 100, 1)} pp).`
        : `The robustness simulation tests all 32 matrices across 5 calibrated spatial processes. ${m.rec_label} is most robust for Moran's I (max regret ${nf(rec.sim_reg_I * 100, 1)} pp, mean power ${nf(rec.sim_pow_I * 100, 1)}%), while the largest power loss occurs for ${worst.label} (max regret ${nf(worst.sim_reg_I * 100, 1)} pp).`;
    }

    if (/rentang|range|sensitiv|moran|geary|lisa|fdr|klaster|cluster/.test(low)) {
      return lang === "id"
        ? `Di seluruh 32 matriks bobot (CRIME, 49 wilayah): Moran's I berkisar ${nf(s.moran_min, 3)} sampai ${nf(s.moran_max, 3)} (semua 32 signifikan positif); Geary's C berkisar ${nf(s.geary_min, 3)} sampai ${nf(s.geary_max, 3)}. Untuk LISA (FDR 5%, 49 uji per matriks), jumlah wilayah signifikan berubah drastis dari ${s.lisa_fdr_min} hingga ${s.lisa_fdr_max} wilayah (median ${nf(s.lisa_fdr_median, 1)}; acuan Queen · W memberi 4 wilayah, semuanya High-High).`
        : `Across all 32 weights matrices (CRIME, 49 neighbourhoods): Moran's I ranges from ${nf(s.moran_min, 3)} to ${nf(s.moran_max, 3)} (all 32 significantly positive); Geary's C ranges from ${nf(s.geary_min, 3)} to ${nf(s.geary_max, 3)}. For LISA (5% FDR, 49 tests per matrix), significant neighbourhoods swing from ${s.lisa_fdr_min} to ${s.lisa_fdr_max} (median ${nf(s.lisa_fdr_median, 1)}; the Queen · W reference gives 4, all High-High).`;
    }

    return t.help;
  }

  function getSelectedContext() {
    const parts = [];
    const h3 = document.querySelector("#detail h3");
    if (h3 && h3.textContent.trim()) parts.push("Matrix: " + h3.textContent.trim());
    const reg = document.getElementById("comp-region");
    if (reg && reg.value) parts.push("Selected POLYID: " + reg.value);
    return parts.join("; ");
  }

  async function ask(question) {
    const lang = getLang();
    const d = await loadData();
    if (WORKER_URL) {
      try {
        const res = await fetch(WORKER_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question,
            lang,
            context: buildContext(d),
            selected: getSelectedContext(),
            history: history.slice(-4)
          }),
          signal: AbortSignal.timeout(15000)
        });
        if (res.ok) {
          const body = await res.json();
          if (body && body.reply) {
            return { text: body.reply, mode: "ai", provider: body.provider || "gemini" };
          }
        }
      } catch (_) {
        // Fallback to local engine
      }
    }
    return { text: answerLocal(question, lang, d), mode: "local" };
  }

  // Mount UI
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const root = document.createElement("div");
  root.id = "sw-bot-root";
  root.innerHTML =
    `<button type="button" class="sw-bot-launch has-nudge" id="sw-bot-launch" aria-expanded="false" aria-controls="sw-bot-panel">${ICON_SVG}<span id="sw-bot-launch-lbl"></span><span class="sw-bot-dot" aria-hidden="true"></span></button>` +
    `<div class="sw-nudge" id="sw-bot-nudge" hidden>` +
      `<button type="button" class="sw-nudge-open" id="sw-nudge-open">${ICON_SVG}<span id="sw-nudge-txt"></span></button>` +
      `<button type="button" class="sw-nudge-x" id="sw-nudge-x" aria-label="Close">×</button>` +
    `</div>` +
    `<section class="sw-panel" id="sw-bot-panel" role="dialog" aria-labelledby="sw-bot-title" hidden>` +
      `<div class="sw-head"><div class="sw-head-left">${ICON_SVG}<h2 id="sw-bot-title"></h2></div><button type="button" class="sw-close" id="sw-bot-close" aria-label="Close">×</button></div>` +
      `<div class="sw-log" id="sw-bot-log" aria-live="polite"></div>` +
      `<div class="sw-chips" id="sw-bot-chips"></div>` +
      `<form class="sw-form" id="sw-bot-form">` +
        `<input class="sw-input" id="sw-bot-input" type="text" autocomplete="off" maxlength="400">` +
        `<button type="submit" class="sw-send" id="sw-bot-send"></button>` +
      `</form>` +
      `<div class="sw-foot" id="sw-bot-foot"></div>` +
    `</section>`;
  document.body.appendChild(root);

  const launch = document.getElementById("sw-bot-launch");
  const launchLbl = document.getElementById("sw-bot-launch-lbl");
  const nudge = document.getElementById("sw-bot-nudge");
  const nudgeOpen = document.getElementById("sw-nudge-open");
  const nudgeTxt = document.getElementById("sw-nudge-txt");
  const nudgeX = document.getElementById("sw-nudge-x");
  const panel = document.getElementById("sw-bot-panel");
  const titleEl = document.getElementById("sw-bot-title");
  const closeBtn = document.getElementById("sw-bot-close");
  const log = document.getElementById("sw-bot-log");
  const chips = document.getElementById("sw-bot-chips");
  const form = document.getElementById("sw-bot-form");
  const input = document.getElementById("sw-bot-input");
  const sendBtn = document.getElementById("sw-bot-send");
  const foot = document.getElementById("sw-bot-foot");

  let introAdded = false;
  let lastFootMode = { mode: "local" };

  function renderStrings() {
    const t = UI[getLang()];
    launchLbl.textContent = t.launch;
    titleEl.textContent = t.title;
    closeBtn.setAttribute("aria-label", t.close);
    nudgeTxt.textContent = t.nudge;
    nudgeX.setAttribute("aria-label", t.nudgeClose);
    input.setAttribute("aria-label", t.label);
    input.placeholder = t.placeholder;
    sendBtn.textContent = t.send;
    foot.textContent = lastFootMode.mode === "ai" ? t.footAi(lastFootMode.provider) : t.footLocal;
    chips.innerHTML = "";
    t.suggestions.forEach((q) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "sw-chip";
      b.textContent = q;
      b.addEventListener("click", () => submitQuestion(q));
      chips.appendChild(b);
    });
  }

  function addMsg(role, text) {
    const t = UI[getLang()];
    const div = document.createElement("div");
    div.className = "sw-msg " + (role === "user" ? "user" : "bot");
    const who = document.createElement("span");
    who.className = "sw-msg-who";
    who.textContent = role === "user" ? t.you : t.bot;
    const body = document.createElement("span");
    body.textContent = text;
    div.appendChild(who);
    div.appendChild(body);
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return body;
  }

  function dismissNudge() {
    nudge.classList.remove("is-open");
    nudge.hidden = true;
    launch.classList.remove("has-nudge");
    try { sessionStorage.setItem("sw-bot-nudge", "1"); } catch (_) {}
  }

  function openPanel() {
    dismissNudge();
    panel.hidden = false;
    launch.setAttribute("aria-expanded", "true");
    if (!introAdded) {
      introAdded = true;
      addMsg("bot", UI[getLang()].intro);
    }
    loadData().catch(() => {});
    input.focus();
  }

  function closePanel() {
    panel.hidden = true;
    launch.setAttribute("aria-expanded", "false");
    launch.focus();
  }

  async function submitQuestion(raw) {
    const q = String(raw || "").trim();
    if (!q || sendBtn.disabled) return;
    if (panel.hidden) openPanel();
    input.value = "";
    addMsg("user", q);
    const t = UI[getLang()];
    const replyEl = addMsg("bot", WORKER_URL ? t.thinking : t.loading);
    sendBtn.disabled = true;
    try {
      const res = await ask(q);
      replyEl.textContent = res.text;
      lastFootMode = res;
      foot.textContent = res.mode === "ai" ? UI[getLang()].footAi(res.provider) : UI[getLang()].footLocal;
      history.push({ role: "user", text: q }, { role: "assistant", text: res.text });
    } catch (_) {
      replyEl.textContent = UI[getLang()].error;
    } finally {
      sendBtn.disabled = false;
      log.scrollTop = log.scrollHeight;
      input.focus();
    }
  }

  launch.addEventListener("click", openPanel);
  nudgeOpen.addEventListener("click", openPanel);
  nudgeX.addEventListener("click", dismissNudge);
  closeBtn.addEventListener("click", closePanel);
  form.addEventListener("submit", (e) => { e.preventDefault(); submitQuestion(input.value); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) closePanel(); });

  renderStrings();
  new MutationObserver(renderStrings).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-lang"] });

  try {
    if (!sessionStorage.getItem("sw-bot-nudge")) {
      setTimeout(() => {
        if (panel.hidden && !sessionStorage.getItem("sw-bot-nudge")) {
          nudge.hidden = false;
          requestAnimationFrame(() => nudge.classList.add("is-open"));
        }
      }, 2400);
    } else {
      launch.classList.remove("has-nudge");
    }
  } catch (_) {}
})();

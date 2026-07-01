// Ta sama lista co w parserze .md -> zapewnia spójne tagowanie nowych, ręcznie dodawanych pomysłów.
const TAG_KEYWORDS = {
  Claude: ["claude"],
  ChatGPT: ["chatgpt", "gpt "],
  "Agenci AI": ["agent", "agenci", "autonomiczn"],
  Automatyzacja: ["automatyzac", "n8n", "make.com", "workflow", "zapier"],
  "Foto/Wideo": ["zdjęci", "zdjec", "foto", "wideo", "video", "montaż", "montaz", "miniatur", "klip"],
  Marketing: ["marketing", "reklam", "kampani"],
  "Sprzedaż/Leady": ["lead", "sprzeda", "klient", "outreach", "cold"],
  Branding: ["brand", "marka", "logo", "identyfikac"],
  "Narzędzia AI": ["narzędzi", "narzedzi", "tool"],
  "Content Plan": ["kalendarz", "content plan", "plan treści", "plan tresci", "365"],
  "Personal Branding": ["personal branding", "autorytet", "wizerunek"],
  "Humor/Meme": ["mem", "śmieszn", "smieszn", "humor"],
  "Biznes/Startup": ["biznes", "startup", "firm"],
  Produktywność: ["produktywno", "workflow", "organizac"],
  "Social Media": ["instagram", "tiktok", "social media", "youtube", "linkedin"],
  "Prompt Engineering": ["prompt", "promptowani"],
};

// ---------- AI paste (Gemini/ChatGPT) parsing ----------
const GEMINI_PROMPT_TEMPLATE = `Przeanalizuj to wideo (rolka z Instagrama/TikToka) i opisz je dokładnie w poniższym formacie, zachowując te same nagłówki pól, kolejność i dwukropki. Pisz po polsku, konkretnie i zwięźle.

Tytuł: [krótki, chwytliwy tytuł tematu w 3-8 słowach]
Hook: [dokładny hook / pierwsze zdanie, którym wideo przyciąga uwagę]
Treść: [streszczenie tego, o czym jest wideo]
Call to Action: [dokładne wezwanie do działania; jeśli go nie ma, napisz "Brak bezpośredniego CTA"]
Etap lejka: [ToFu / MoFu / BoFu + krótkie uzasadnienie w nawiasie]
Wiedza dla odbiorcy: [najważniejsza wiedza/lekcja, jaką widz wynosi z tego wideo]
Wskazówki jak przerobić na swój pomysł/markę: [konkretna propozycja, jak zaadaptować ten hook/format/strukturę do własnej marki, najlepiej z przykładowym nowym hookiem]`;

function ideaDevPromptTemplate(raw) {
  return `Mam surowy pomysł na post/rolkę do social media o AI, narzędziach i tworzeniu contentu. Pomóż mi go rozwinąć w pełny, przemyślany koncept. Zwróć odpowiedź dokładnie w poniższym formacie, zachowując nagłówki, po polsku.

--- MÓJ SUROWY POMYSŁ ---
${raw}
--- KONIEC ---

Tytuł: [krótki, chwytliwy tytuł tematu w 3-8 słowach]
Hook: [chwytliwe pierwsze zdanie posta/rolki]
Treść: [rozwinięcie - o czym dokładnie będzie ten post, co warto powiedzieć]
Call to Action: [wezwanie do działania]
Etap lejka: [ToFu / MoFu / BoFu + krótkie uzasadnienie w nawiasie]
Wiedza dla odbiorcy: [najważniejsza wiedza/lekcja, jaką widz wynosi z tego posta]
Wskazówki jak przerobić na swój pomysł/markę: [jak dopracować to pod moją markę, ewentualnie alternatywny wariant hooka]`;
}

const DOCUMENT_PROMPT_TEMPLATE = `Przeanalizuj załączony dokument (PDF/DOCX/MD) i zaproponuj na jego podstawie JEDEN pomysł na post/rolkę do social media o AI, narzędziach i tworzeniu contentu — wybierz najciekawszy, najbardziej nośny wątek z dokumentu. Zwróć odpowiedź dokładnie w poniższym formacie, zachowując nagłówki, po polsku. (Jeśli chcę więcej pomysłów z tego samego dokumentu, poproszę Cię o kolejny osobno.)

Tytuł: [krótki, chwytliwy tytuł tematu w 3-8 słowach]
Hook: [chwytliwe pierwsze zdanie posta/rolki]
Treść: [rozwinięcie - jaki wątek z dokumentu wykorzystać i co dokładnie powiedzieć]
Call to Action: [wezwanie do działania]
Etap lejka: [ToFu / MoFu / BoFu + krótkie uzasadnienie w nawiasie]
Wiedza dla odbiorcy: [najważniejsza wiedza/lekcja z dokumentu, jaką widz wynosi z tego posta]
Wskazówki jak przerobić na swój pomysł/markę: [jak dopracować to pod moją markę, najlepiej z przykładowym hookiem]`;

const AI_FIELD_DEFS = [
  { key: "title", labels: ["Tytuł", "Tytul", "Title"] },
  { key: "hook", labels: ["Hook"] },
  { key: "content", labels: ["Treść", "Tresc", "Content"] },
  { key: "cta", labels: ["Call to Action", "CTA"] },
  { key: "funnel", labels: ["Etap lejka", "Funnel"] },
  { key: "insight", labels: ["Wiedza dla odbiorcy", "Wiedza dla widza", "Insight"] },
  {
    key: "adapt",
    labels: [
      "Wskazówki jak przerobić na swój pomysł/markę",
      "Wskazówki jak przerobić dla siebie",
      "Wskazówki jak przerobić",
      "Jak przerobić",
    ],
  },
];

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function parseAiPaste(raw) {
  const text = raw.replace(/\*\*/g, "").replace(/\r\n/g, "\n");
  const lines = text.split("\n");
  const result = {};
  let currentKey = null;
  let buffer = [];

  function flush() {
    if (currentKey) {
      const joined = buffer.join("\n").trim();
      result[currentKey] = result[currentKey] ? result[currentKey] + "\n" + joined : joined;
    }
    buffer = [];
  }

  for (const line of lines) {
    let matchedKey = null;
    let remainder = null;
    for (const def of AI_FIELD_DEFS) {
      for (const label of def.labels) {
        const re = new RegExp("^\\s*[-*#]*\\s*" + escapeRegExp(label) + "\\s*:\\s*(.*)$", "i");
        const m = line.match(re);
        if (m) {
          matchedKey = def.key;
          remainder = m[1];
          break;
        }
      }
      if (matchedKey) break;
    }
    if (matchedKey) {
      flush();
      currentKey = matchedKey;
      buffer = remainder ? [remainder] : [];
    } else if (currentKey) {
      buffer.push(line);
    }
  }
  flush();

  Object.keys(result).forEach((k) => (result[k] = result[k].trim()));
  return result;
}

function deriveTagsClient(text) {
  const joined = (text || "").toLowerCase();
  const tags = Object.keys(TAG_KEYWORDS).filter((tag) => TAG_KEYWORDS[tag].some((kw) => joined.includes(kw)));
  return tags;
}

// ---------- Storage helpers ----------
const STORAGE_KEY = "content-generator:my-ideas:v1";

function loadMyIdeas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Nie udało się wczytać zapisanych pomysłów", e);
    return [];
  }
}

function saveMyIdeas(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

let myIdeas = loadMyIdeas();

function isSaved(sourceId) {
  return myIdeas.some((i) => i.sourceId === sourceId);
}

function toggleSaveFromBaza(entry) {
  const existingIdx = myIdeas.findIndex((i) => i.sourceId === entry.id);
  if (existingIdx >= 0) {
    myIdeas.splice(existingIdx, 1);
    showToast("Usunięto z Moich pomysłów");
  } else {
    myIdeas.push({
      id: "custom-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      sourceId: entry.id,
      origin: "saved",
      title: entry.title,
      hook: entry.hook || "",
      content: entry.content || "",
      cta: entry.cta || "",
      funnel: entry.funnel || "",
      tags: entry.tags || [],
      adapt: entry.adapt || "",
      insight: entry.insight || "",
      createdAt: new Date().toISOString(),
    });
    showToast("Zapisano w Moich pomysłach ⭐");
  }
  saveMyIdeas(myIdeas);
  renderMoje();
  renderBaza();
}

// ---------- Utils ----------
function escapeHtml(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function funnelGroups(funnelStr) {
  if (!funnelStr) return [];
  return ["ToFu", "MoFu", "BoFu"].filter((g) => funnelStr.includes(g));
}

function primaryFunnelBadge(funnelStr) {
  const groups = funnelGroups(funnelStr);
  return groups.length ? groups.join(" / ") : "Inne";
}

function funnelBadgeClass(funnelStr) {
  const groups = funnelGroups(funnelStr);
  return groups.length ? groups[0] : "Inne";
}

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2200);
}

function copyToClipboard(text, label) {
  navigator.clipboard
    .writeText(text)
    .then(() => showToast(label || "Skopiowano do schowka ✓"))
    .catch(() => showToast("Nie udało się skopiować"));
}

// ---------- Tabs ----------
document.getElementById("tabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
});

// ---------- Populate tag filters ----------
function populateTagSelect(select) {
  ALL_TAGS.forEach((tag) => {
    const opt = document.createElement("option");
    opt.value = tag;
    opt.textContent = tag;
    select.appendChild(opt);
  });
}
populateTagSelect(document.getElementById("gen-tag-filter"));
populateTagSelect(document.getElementById("filter-tag"));
populateTagSelect(document.getElementById("filter-tag-prompty"));

// ---------- Idea card rendering ----------
function ideaCardHtml(entry, opts = {}) {
  const saved = isSaved(entry.id);
  const funnelBadge = entry.funnel
    ? `<span class="funnel-badge ${funnelBadgeClass(entry.funnel)}">${primaryFunnelBadge(entry.funnel)}</span>`
    : "";
  return `
    <div class="idea-card" data-id="${entry.id}">
      <span class="source-badge">${sourceLabel(entry.source)}</span>
      <h4>${escapeHtml(entry.title)}</h4>
      <p class="hook-preview">${escapeHtml(entry.hook || entry.content || "")}</p>
      <div class="card-footer">
        ${funnelBadge}
        <button class="save-btn ${saved ? "saved" : ""}" data-save-id="${entry.id}" title="Zapisz w Moich pomysłach">
          ${saved ? "★" : "☆"}
        </button>
      </div>
    </div>
  `;
}

function sourceLabel(source) {
  const map = {
    insta_content: "Insta content",
    narzedzia_ai: "Narzędzia AI",
    prompty: "Prompt",
  };
  return map[source] || source;
}

// ---------- Modal (szczegóły pomysłu) ----------
const modalOverlay = document.getElementById("modal-overlay");
const modalContent = document.getElementById("modal-content");

function openIdeaModal(entry) {
  const saved = isSaved(entry.id);
  modalContent.innerHTML = `
    <div class="modal-header">
      <h3>${escapeHtml(entry.title)}</h3>
      <button class="modal-close" id="modal-close-btn">✕</button>
    </div>
    ${entry.funnel ? `<div class="tag-row"><span class="funnel-badge ${funnelBadgeClass(entry.funnel)}">${escapeHtml(primaryFunnelBadge(entry.funnel))}</span></div>` : ""}
    ${entry.hook ? fieldBlock("Hook", entry.hook) : ""}
    ${entry.content ? fieldBlock("Treść", entry.content) : ""}
    ${entry.cta ? fieldBlock("Call to Action", entry.cta) : ""}
    ${entry.funnelFull ? fieldBlock("Etap lejka (szczegóły)", entry.funnelFull) : ""}
    ${entry.insight ? fieldBlock("Wiedza dla odbiorcy", entry.insight) : ""}
    ${entry.adapt ? fieldBlock("Jak przerobić na swój pomysł", entry.adapt) : ""}
    ${entry.tags ? `<div class="tag-row">${entry.tags.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join("")}</div>` : ""}
    ${entry.link ? `<p><a href="${escapeHtml(entry.link)}" target="_blank" rel="noopener" style="color:var(--accent)">Zobacz źródło ↗</a></p>` : ""}
    <div class="spotlight-actions">
      <button class="btn btn-primary" id="modal-save-btn">${saved ? "★ Zapisano" : "☆ Zapisz w Moich pomysłach"}</button>
      <button class="btn btn-ghost" id="modal-copy-btn">📋 Kopiuj całość</button>
    </div>
  `;
  modalOverlay.classList.add("open");
  document.getElementById("modal-close-btn").onclick = () => modalOverlay.classList.remove("open");
  document.getElementById("modal-save-btn").onclick = () => {
    toggleSaveFromBaza(entry);
    openIdeaModal(entry);
  };
  document.getElementById("modal-copy-btn").onclick = () => {
    copyToClipboard(ideaToText(entry));
  };
}

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.remove("open");
});

function fieldBlock(label, value) {
  return `<div class="field-block"><div class="field-label">${escapeHtml(label)}</div><div class="field-value">${escapeHtml(value)}</div></div>`;
}

function ideaToText(entry) {
  const lines = [`# ${entry.title}`];
  if (entry.hook) lines.push(`\nHook: ${entry.hook}`);
  if (entry.content) lines.push(`\nTreść: ${entry.content}`);
  if (entry.cta) lines.push(`\nCTA: ${entry.cta}`);
  if (entry.funnel) lines.push(`\nEtap lejka: ${entry.funnelFull || entry.funnel}`);
  if (entry.insight) lines.push(`\nWiedza dla odbiorcy: ${entry.insight}`);
  if (entry.adapt) lines.push(`\nJak przerobić: ${entry.adapt}`);
  return lines.join("\n");
}

// ---------- BAZA tab ----------
const bazaGrid = document.getElementById("baza-grid");
const bazaCount = document.getElementById("baza-count");

function renderBaza() {
  const q = document.getElementById("search-baza").value.trim().toLowerCase();
  const funnelFilter = document.getElementById("filter-funnel").value;
  const tagFilter = document.getElementById("filter-tag").value;

  const filtered = IDEAS.filter((entry) => {
    if (funnelFilter && !funnelGroups(entry.funnel).includes(funnelFilter)) return false;
    if (tagFilter && !entry.tags.includes(tagFilter)) return false;
    if (q) {
      const haystack = [entry.title, entry.hook, entry.content, entry.insight, entry.adapt]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  bazaCount.textContent = `${filtered.length} / ${IDEAS.length} pomysłów`;
  bazaGrid.innerHTML = filtered.map((e) => ideaCardHtml(e)).join("") || `<p class="placeholder">Brak wyników — spróbuj innych filtrów.</p>`;
}

bazaGrid.addEventListener("click", (e) => {
  const saveBtn = e.target.closest(".save-btn");
  if (saveBtn) {
    e.stopPropagation();
    const entry = IDEAS.find((i) => i.id === saveBtn.dataset.saveId);
    if (entry) toggleSaveFromBaza(entry);
    return;
  }
  const card = e.target.closest(".idea-card");
  if (card) {
    const entry = IDEAS.find((i) => i.id === card.dataset.id);
    if (entry) openIdeaModal(entry);
  }
});

document.getElementById("search-baza").addEventListener("input", renderBaza);
document.getElementById("filter-funnel").addEventListener("change", renderBaza);
document.getElementById("filter-tag").addEventListener("change", renderBaza);

// ---------- PROMPTY tab ----------
const promptyList = document.getElementById("prompty-list");
const promptyCount = document.getElementById("prompty-count");

function promptCardHtml(p) {
  return `
    <div class="prompt-card">
      <h4>${escapeHtml(p.title)}</h4>
      ${p.parentTitle ? `<div class="parent-title">Część zestawu: ${escapeHtml(p.parentTitle)}</div>` : ""}
      <div class="prompt-code">${escapeHtml(p.prompt)}</div>
      <div class="prompt-footer">
        <div class="tag-row">${p.tags.slice(0, 4).map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join("")}</div>
        <button class="btn btn-ghost btn-small" data-copy-id="${p.id}">📋 Kopiuj</button>
      </div>
    </div>
  `;
}

function renderPrompty() {
  const q = document.getElementById("search-prompty").value.trim().toLowerCase();
  const tagFilter = document.getElementById("filter-tag-prompty").value;
  const filtered = PROMPTS.filter((p) => {
    if (tagFilter && !p.tags.includes(tagFilter)) return false;
    if (q) {
      const haystack = (p.title + " " + p.prompt).toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
  promptyCount.textContent = `${filtered.length} / ${PROMPTS.length} promptów`;
  promptyList.innerHTML = filtered.map(promptCardHtml).join("") || `<p class="placeholder">Brak wyników.</p>`;
}

promptyList.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-copy-id]");
  if (!btn) return;
  const p = PROMPTS.find((x) => x.id === btn.dataset.copyId);
  if (p) copyToClipboard(p.prompt, "Prompt skopiowany ✓");
});

document.getElementById("search-prompty").addEventListener("input", renderPrompty);
document.getElementById("filter-tag-prompty").addEventListener("change", renderPrompty);

// ---------- NEWSY AI tab ----------
const RSS_SOURCES = [
  { name: "OpenAI News", url: "https://openai.com/news/rss.xml" },
  { name: "Google AI Blog", url: "https://blog.google/technology/ai/rss/" },
  { name: "TechCrunch AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/" },
  { name: "The Verge AI", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml" },
  { name: "VentureBeat AI", url: "https://venturebeat.com/category/ai/feed/" },
  { name: "Simon Willison", url: "https://simonwillison.net/atom/everything/" },
  { name: "Import AI (Jack Clark)", url: "https://importai.substack.com/feed" },
  { name: "Ars Technica AI", url: "https://arstechnica.com/ai/feed/" },
];

const RSS_CORS_PROXY = "https://corsproxy.io/?url=";
const RSS_FETCH_TIMEOUT_MS = 10000;
const CUSTOM_RSS_STORAGE_KEY = "content-generator:custom-rss-sources:v1";

function loadCustomRssSources() {
  try {
    const raw = localStorage.getItem(CUSTOM_RSS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCustomRssSources(list) {
  localStorage.setItem(CUSTOM_RSS_STORAGE_KEY, JSON.stringify(list));
}

let customRssSources = loadCustomRssSources();

function allRssSources() {
  return RSS_SOURCES.concat(customRssSources);
}

function renderCustomRssList() {
  const container = document.getElementById("custom-rss-list");
  if (!customRssSources.length) {
    container.innerHTML = "";
    return;
  }
  container.innerHTML = customRssSources
    .map(
      (s, i) => `
      <span class="rss-source-chip">
        ${escapeHtml(s.name)}
        <button type="button" data-remove-rss="${i}" title="Usuń źródło">✕</button>
      </span>
    `
    )
    .join("");
}

document.getElementById("rss-add-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const nameInput = document.getElementById("rss-source-name");
  const urlInput = document.getElementById("rss-source-url");
  const name = nameInput.value.trim();
  const url = urlInput.value.trim();
  if (!name || !url) return;
  customRssSources.push({ name, url });
  saveCustomRssSources(customRssSources);
  renderCustomRssList();
  nameInput.value = "";
  urlInput.value = "";
  showToast(`Dodano źródło „${name}” — kliknij „Pobierz najnowsze newsy”, żeby je wczytać`);
});

document.getElementById("custom-rss-list").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-remove-rss]");
  if (!btn) return;
  const idx = Number(btn.dataset.removeRss);
  const removed = customRssSources.splice(idx, 1)[0];
  saveCustomRssSources(customRssSources);
  renderCustomRssList();
  if (removed) showToast(`Usunięto źródło „${removed.name}”`);
});

renderCustomRssList();

let rssItems = [];
let rssLoading = false;

function stripHtml(html) {
  const div = document.createElement("div");
  div.innerHTML = html || "";
  return (div.textContent || div.innerText || "").trim();
}

function truncate(text, max) {
  if (!text) return "";
  return text.length > max ? text.slice(0, max).trim() + "…" : text;
}

async function fetchOneFeed(source) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), RSS_FETCH_TIMEOUT_MS);
  let res;
  try {
    res = await fetch(RSS_CORS_PROXY + encodeURIComponent(source.url), { signal: ctrl.signal, cache: "no-store" });
  } finally {
    clearTimeout(timer);
  }
  if (!res.ok) throw new Error("HTTP " + res.status);
  const text = await res.text();
  const doc = new DOMParser().parseFromString(text, "text/xml");
  if (doc.querySelector("parsererror")) throw new Error("Nieprawidłowy XML");

  const items = [];
  doc.querySelectorAll("item").forEach((item) => {
    items.push({
      source: source.name,
      title: item.querySelector("title")?.textContent?.trim() || "(bez tytułu)",
      link: item.querySelector("link")?.textContent?.trim() || "",
      summary: truncate(stripHtml(item.querySelector("description")?.textContent || ""), 400),
      pubDate: item.querySelector("pubDate")?.textContent || item.getElementsByTagName("dc:date")[0]?.textContent || "",
    });
  });
  doc.querySelectorAll("entry").forEach((entry) => {
    items.push({
      source: source.name,
      title: entry.querySelector("title")?.textContent?.trim() || "(bez tytułu)",
      link: entry.querySelector("link")?.getAttribute("href") || entry.querySelector("link")?.textContent?.trim() || "",
      summary: truncate(stripHtml(entry.querySelector("summary")?.textContent || entry.querySelector("content")?.textContent || ""), 400),
      pubDate: entry.querySelector("updated")?.textContent || entry.querySelector("published")?.textContent || "",
    });
  });
  return items.slice(0, 6);
}

function newsPromptTemplate(item) {
  return `Poniżej news ze świata AI. Na jego podstawie zaproponuj pomysł na post/rolkę social media dla mojej marki (o AI, narzędziach i tworzeniu contentu). Zwróć odpowiedź dokładnie w poniższym formacie, zachowując nagłówki, po polsku.

--- NEWS ---
Tytuł: ${item.title}
Streszczenie: ${item.summary}
Źródło: ${item.link}
--- KONIEC NEWSA ---

Tytuł: [krótki, chwytliwy tytuł tematu w 3-8 słowach]
Hook: [chwytliwe pierwsze zdanie posta/rolki nawiązujące do tego newsa]
Treść: [rozwinięcie - co warto powiedzieć widzowi o tym newsie]
Call to Action: [wezwanie do działania]
Etap lejka: [ToFu / MoFu / BoFu + krótkie uzasadnienie w nawiasie]
Wiedza dla odbiorcy: [najważniejsza wiedza/lekcja, jaką widz wynosi z tego posta]
Wskazówki jak przerobić na swój pomysł/markę: [konkretna propozycja jak to ubrać pod moją markę, najlepiej z przykładowym hookiem]`;
}

function rssCardHtml(item, idx) {
  const date = item.pubDate ? new Date(item.pubDate) : null;
  const dateStr = date && !isNaN(date) ? date.toLocaleDateString("pl-PL", { day: "2-digit", month: "short" }) : "";
  return `
    <div class="prompt-card">
      <div class="parent-title">${escapeHtml(item.source)}${dateStr ? " · " + dateStr : ""}</div>
      <h4>${escapeHtml(item.title)}</h4>
      <p class="hook-preview" style="margin: 6px 0 10px;">${escapeHtml(item.summary)}</p>
      <div class="prompt-footer">
        <a href="${escapeHtml(item.link)}" target="_blank" rel="noopener" style="color:var(--accent); font-size:12.5px;">Otwórz źródło ↗</a>
        <button class="btn btn-ghost btn-small" data-rss-copy="${idx}">📋 Kopiuj do promptu dla AI</button>
      </div>
    </div>
  `;
}

function renderRssList() {
  const sourceFilter = document.getElementById("filter-rss-source").value;
  const filtered = sourceFilter ? rssItems.filter((i) => i.source === sourceFilter) : rssItems;
  document.getElementById("rss-count").textContent = rssItems.length ? `${filtered.length} / ${rssItems.length} newsów` : "";
  const list = document.getElementById("rss-list");
  if (!filtered.length) {
    list.innerHTML = `<p class="placeholder">Brak newsów do pokazania.</p>`;
    return;
  }
  list.innerHTML = filtered.map((item) => rssCardHtml(item, rssItems.indexOf(item))).join("");
}

document.getElementById("btn-fetch-rss").addEventListener("click", async () => {
  if (rssLoading) return;
  rssLoading = true;
  const btn = document.getElementById("btn-fetch-rss");
  const originalLabel = btn.textContent;
  const sources = allRssSources();
  btn.textContent = "⏳ Pobieram…";
  btn.disabled = true;
  document.getElementById("rss-list").innerHTML = `<p class="placeholder">Pobieram najnowsze newsy z ${sources.length} źródeł…</p>`;

  rssItems = [];
  let failedCount = 0;
  const results = await Promise.allSettled(sources.map(fetchOneFeed));
  results.forEach((r, i) => {
    if (r.status === "fulfilled") {
      rssItems.push(...r.value);
    } else {
      failedCount++;
      console.warn("Nie udało się pobrać kanału:", sources[i].name, r.reason);
    }
  });
  rssItems.sort((a, b) => new Date(b.pubDate || 0) - new Date(a.pubDate || 0));

  const sourceSelect = document.getElementById("filter-rss-source");
  sourceSelect.innerHTML = '<option value="">Wszystkie źródła</option>';
  sources.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.name;
    opt.textContent = s.name;
    sourceSelect.appendChild(opt);
  });

  renderRssList();
  btn.textContent = originalLabel;
  btn.disabled = false;
  rssLoading = false;

  if (failedCount) {
    showToast(`Załadowano newsy (${failedCount}/${sources.length} źródeł nie odpowiedziało)`);
  } else {
    showToast("Newsy załadowane ✓");
  }
});

document.getElementById("filter-rss-source").addEventListener("change", renderRssList);

document.getElementById("rss-list").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-rss-copy]");
  if (!btn) return;
  const item = rssItems[Number(btn.dataset.rssCopy)];
  if (item) copyToClipboard(newsPromptTemplate(item), "Prompt z newsem skopiowany — wklej do Gemini/ChatGPT 📰");
});

// ---------- GENERATOR tab ----------
const genResult = document.getElementById("generator-result");

function spotlightHtml(entry, badgeLabel) {
  return `
    <div class="spotlight-card">
      <span class="spotlight-badge">${badgeLabel}</span>
      <h3>${escapeHtml(entry.title)}</h3>
      ${entry.funnel ? `<div class="tag-row"><span class="funnel-badge ${funnelBadgeClass(entry.funnel)}">${escapeHtml(primaryFunnelBadge(entry.funnel))}</span></div>` : ""}
      ${entry.hook ? fieldBlock("Hook", entry.hook) : ""}
      ${entry.content ? fieldBlock("Treść", entry.content) : ""}
      ${entry.cta ? fieldBlock("Call to Action", entry.cta) : ""}
      ${entry.funnelFull ? fieldBlock("Etap lejka (szczegóły)", entry.funnelFull) : ""}
      ${entry.insight ? fieldBlock("Wiedza dla odbiorcy", entry.insight) : ""}
      ${entry.adapt ? fieldBlock("Jak przerobić na swój pomysł", entry.adapt) : ""}
      <div class="tag-row">${(entry.tags || []).map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join("")}</div>
      <div class="spotlight-actions">
        <button class="btn btn-primary" id="spotlight-save-btn">⭐ Zapisz w Moich pomysłach</button>
        <button class="btn btn-ghost" id="spotlight-copy-btn">📋 Kopiuj</button>
      </div>
    </div>
  `;
}

function currentGenPool() {
  const tagFilter = document.getElementById("gen-tag-filter").value;
  return tagFilter ? IDEAS.filter((i) => i.tags.includes(tagFilter)) : IDEAS;
}

document.getElementById("btn-random-idea").addEventListener("click", () => {
  const pool = currentGenPool();
  if (!pool.length) {
    showToast("Brak pomysłów dla tego filtra");
    return;
  }
  const entry = randomFrom(pool);
  genResult.className = "generator-result filled";
  genResult.innerHTML = spotlightHtml(entry, "Losowy pomysł z bazy");
  wireSpotlightActions(entry);
});

function wireSpotlightActions(entry) {
  const saveBtn = document.getElementById("spotlight-save-btn");
  const copyBtn = document.getElementById("spotlight-copy-btn");
  saveBtn.onclick = () => toggleSaveFromBaza(entry);
  copyBtn.onclick = () => copyToClipboard(ideaToText(entry));
}

document.getElementById("gen-tag-filter").addEventListener("change", () => {
  genResult.className = "generator-result empty";
  genResult.innerHTML = `<p class="placeholder">Kliknij jeden z przycisków powyżej, żeby zobaczyć pomysł ↑</p>`;
});

// ---------- MOJE POMYSŁY tab ----------
const mojeGrid = document.getElementById("moje-grid");
const mojeEmpty = document.getElementById("moje-empty");

function renderMoje() {
  myIdeas = loadMyIdeas();
  if (!myIdeas.length) {
    mojeGrid.innerHTML = "";
    mojeEmpty.style.display = "block";
    return;
  }
  mojeEmpty.style.display = "none";
  mojeGrid.innerHTML = myIdeas
    .slice()
    .reverse()
    .map(
      (entry) => `
      <div class="idea-card" data-my-id="${entry.id}">
        <span class="source-badge">${entry.origin === "custom" ? "Własny" : "Zapisany"}</span>
        <h4>${escapeHtml(entry.title)}</h4>
        <p class="hook-preview">${escapeHtml(entry.hook || entry.content || "")}</p>
        <div class="card-footer">
          ${entry.funnel ? `<span class="funnel-badge ${funnelBadgeClass(entry.funnel)}">${escapeHtml(primaryFunnelBadge(entry.funnel))}</span>` : "<span></span>"}
          <button class="save-btn saved" data-delete-my-id="${entry.id}" title="Usuń">🗑</button>
        </div>
      </div>
    `
    )
    .join("");
}

mojeGrid.addEventListener("click", (e) => {
  const delBtn = e.target.closest("[data-delete-my-id]");
  if (delBtn) {
    e.stopPropagation();
    if (confirm("Usunąć ten pomysł z Moich pomysłów?")) {
      myIdeas = myIdeas.filter((i) => i.id !== delBtn.dataset.deleteMyId);
      saveMyIdeas(myIdeas);
      renderMoje();
      renderBaza();
    }
    return;
  }
  const card = e.target.closest("[data-my-id]");
  if (card) {
    const entry = myIdeas.find((i) => i.id === card.dataset.myId);
    if (entry) openIdeaModal(entry);
  }
});

// ---------- Formularz dodawania / edycji pomysłu ----------
const formOverlay = document.getElementById("form-overlay");
const ideaForm = document.getElementById("idea-form");

const aiPasteTextarea = document.getElementById("ai-paste-textarea");

function openIdeaForm(prefill) {
  ideaForm.reset();
  aiPasteTextarea.value = "";
  document.getElementById("own-idea-input").value = "";
  if (prefill) {
    ideaForm.title.value = prefill.title || "";
    ideaForm.hook.value = prefill.hook || "";
    ideaForm.content.value = prefill.content || "";
    ideaForm.cta.value = prefill.cta || "";
    ideaForm.insight.value = prefill.insight || "";
    ideaForm.adapt.value = prefill.adapt || "";
    ideaForm.tags.value = (prefill.tags || []).join(", ");
    const groups = funnelGroups(prefill.funnel);
    if (groups.length) ideaForm.funnel.value = groups[0];
  }
  formOverlay.classList.add("open");
}

document.getElementById("btn-add-idea").addEventListener("click", () => openIdeaForm());
document.getElementById("form-close").addEventListener("click", () => formOverlay.classList.remove("open"));
formOverlay.addEventListener("click", (e) => {
  if (e.target === formOverlay) formOverlay.classList.remove("open");
});

document.getElementById("copy-gemini-prompt").addEventListener("click", () => {
  copyToClipboard(GEMINI_PROMPT_TEMPLATE, "Prompt skopiowany — wklej go do Gemini razem z wideo 🎬");
});

document.getElementById("copy-document-prompt").addEventListener("click", () => {
  copyToClipboard(DOCUMENT_PROMPT_TEMPLATE, "Prompt skopiowany — wklej go do Gemini/ChatGPT razem z dokumentem 📄");
});

document.getElementById("copy-own-idea-prompt").addEventListener("click", () => {
  const input = document.getElementById("own-idea-input");
  const raw = input.value.trim();
  if (!raw) {
    showToast("Wpisz najpierw swój surowy pomysł");
    return;
  }
  copyToClipboard(ideaDevPromptTemplate(raw), "Prompt skopiowany — wklej go do Gemini/ChatGPT ✍️");
});

document.getElementById("ai-paste-fill").addEventListener("click", () => {
  const raw = aiPasteTextarea.value;
  if (!raw.trim()) {
    showToast("Wklej najpierw odpowiedź od AI");
    return;
  }
  const parsed = parseAiPaste(raw);
  if (parsed.title) ideaForm.title.value = parsed.title;
  if (parsed.hook) ideaForm.hook.value = parsed.hook;
  if (parsed.content) ideaForm.content.value = parsed.content;
  if (parsed.cta) ideaForm.cta.value = parsed.cta;
  if (parsed.insight) ideaForm.insight.value = parsed.insight;
  if (parsed.adapt) ideaForm.adapt.value = parsed.adapt;
  if (parsed.funnel) {
    const groups = funnelGroups(parsed.funnel);
    if (groups.length) ideaForm.funnel.value = groups[0];
  }
  const tagGuess = deriveTagsClient(Object.values(parsed).join(" "));
  if (tagGuess.length) ideaForm.tags.value = tagGuess.join(", ");

  if (!Object.keys(parsed).length) {
    showToast("Nie rozpoznano żadnych pól — sprawdź czy zachowałaś nagłówki z promptu");
  } else {
    showToast("Formularz uzupełniony — sprawdź i popraw przed zapisem ✨");
  }
});

ideaForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(ideaForm);
  const tags = (fd.get("tags") || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const entry = {
    id: "custom-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
    sourceId: null,
    origin: "custom",
    title: fd.get("title"),
    hook: fd.get("hook"),
    content: fd.get("content"),
    cta: fd.get("cta"),
    funnel: fd.get("funnel"),
    tags,
    adapt: fd.get("adapt"),
    insight: fd.get("insight") || "",
    createdAt: new Date().toISOString(),
  };
  myIdeas.push(entry);
  saveMyIdeas(myIdeas);
  renderMoje();
  formOverlay.classList.remove("open");
  showToast("Pomysł zapisany ⭐");
});

// ---------- Eksport / Import ----------
document.getElementById("btn-export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(myIdeas, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `moje-pomysly-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("import-file").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (!Array.isArray(imported)) throw new Error("invalid format");
      const existingIds = new Set(myIdeas.map((i) => i.id));
      const merged = myIdeas.concat(imported.filter((i) => !existingIds.has(i.id)));
      myIdeas = merged;
      saveMyIdeas(myIdeas);
      renderMoje();
      showToast(`Zaimportowano ${imported.length} pomysłów`);
    } catch (err) {
      showToast("Nieprawidłowy plik JSON");
    }
    e.target.value = "";
  };
  reader.readAsText(file);
});

// ---------- Init ----------
renderBaza();
renderPrompty();
renderMoje();

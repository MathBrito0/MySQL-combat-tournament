let selectedFranchiseId = "all";
let selectedFighterId = MOCK_DATA.lutadores[0]?.id ?? null;

function getAcademia(id) {
  return MOCK_DATA.academias.find((a) => a.id === id);
}

function getLutador(id) {
  return MOCK_DATA.lutadores.find((l) => l.id === id);
}

function setupTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("is-active"));
      panels.forEach((p) => p.classList.remove("is-active"));
      btn.classList.add("is-active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("is-active");
    });
  });
}

function renderFilters() {
  const container = document.getElementById("franchise-filters");
  const options = [{ id: "all", label: "Todas as Franquias" }, ...MOCK_DATA.academias.map((a) => ({
    id: String(a.id),
    label: a.nome_uniforme
  }))];

  container.innerHTML = options.map((opt) => `
    <button class="filter-btn ${selectedFranchiseId === opt.id ? "is-active" : ""}" data-franchise="${opt.id}">
      ${opt.label}
    </button>
  `).join("");

  container.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedFranchiseId = btn.dataset.franchise;
      renderFilters();
      renderRoster();
    });
  });
}

function renderRoster() {
  const grid = document.getElementById("roster-grid");
  const filtered = selectedFranchiseId === "all"
    ? MOCK_DATA.lutadores
    : MOCK_DATA.lutadores.filter((l) => String(l.id_academia) === selectedFranchiseId);

  grid.innerHTML = filtered.map((lutador, index) => {
    const academia = getAcademia(lutador.id_academia);
    const isSelected = lutador.id === selectedFighterId;
    const hp = lutador.atributos?.hp ?? 0;
    const frames = lutador.idleFrames ?? [];

    const spriteHtml = frames.length
      ? `<img class="fighter-sprite-img" src="${frames[0]}" alt="${lutador.nome}" data-frames='${JSON.stringify(frames)}' />`
      : `<span class="slot-tag">P-SLOT 0${index + 1}</span>`;

    return `
      <article class="fighter-card ${isSelected ? "is-selected" : ""}" data-fighter-id="${lutador.id}">
        <div class="sprite-stage">${spriteHtml}</div>
        <p class="fighter-franchise">${academia?.nome_uniforme ?? "Sem Franquia"}</p>
        <h3 class="fighter-name">${lutador.nome}</h3>
        <p class="fighter-nick">${lutador.nickname || "Sem título"}</p>
        <div class="card-hp-wrap">
          <div class="card-hp-label">
            <span>VITALITY</span>
            <span>${hp}</span>
          </div>
          <div class="stat-track">
            <div class="stat-fill hp" style="width: ${hp}%;"></div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".fighter-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectedFighterId = Number(card.dataset.fighterId);
      renderRoster();
      renderFighterDetail();
    });
  });
}

function renderFighterDetail() {
  const panel = document.getElementById("fighter-detail");
  const lutador = getLutador(selectedFighterId);
  if (!lutador) return;

  const academia = getAcademia(lutador.id_academia);
  const sponsors = lutador.patrocinadores.length ? lutador.patrocinadores.join(", ") : "Nenhum";
  const { hp = 0, ataque = 0, defesa = 0 } = lutador.atributos ?? {};

  panel.innerHTML = `
    <div class="detail-header-row">
      <p class="fighter-franchise">${academia?.nome_uniforme ?? ""}</p>
      <span class="p1-badge">1P LOCKED</span>
    </div>
    <h3 class="fighter-name">${lutador.nome}</h3>
    <p class="fighter-nick">${lutador.nickname || ""}</p>
    <ul class="detail-list">
      <li><strong>Graduação:</strong> ${lutador.graduacao_faixa}</li>
      <li><strong>Mestre / Unidade:</strong> ${academia?.mestre ?? "-"} (${academia?.cidade_unidade ?? "-"})</li>
      <li><strong>Pesagem:</strong> ${lutador.peso_relatado} kg — ${lutador.status_peso}</li>
      <li><strong>Patrocinadores:</strong> ${sponsors}</li>
    </ul>
    <div class="stats-panel">
      <div>
        <div class="stat-row-head"><span>Vitalidade (HP)</span><span>${hp}/100</span></div>
        <div class="stat-track lg"><div class="stat-fill hp" style="width: ${hp}%;"></div></div>
      </div>
      <div>
        <div class="stat-row-head"><span>Ataque</span><span>${ataque}/100</span></div>
        <div class="stat-track lg"><div class="stat-fill atk" style="width: ${ataque}%;"></div></div>
      </div>
      <div>
        <div class="stat-row-head"><span>Defesa</span><span>${defesa}/100</span></div>
        <div class="stat-track lg"><div class="stat-fill def" style="width: ${defesa}%;"></div></div>
      </div>
    </div>
  `;
}


let selectedMatchId = MOCK_DATA.lutas[0]?.id ?? null;

function getLuta(id) {
  return MOCK_DATA.lutas.find((l) => l.id === id);
}

function renderVsSpotlight() {
  const container = document.getElementById("vs-spotlight");
  const luta = getLuta(selectedMatchId);

  if (!container || !luta) return;

  const vermelho = getLutador(luta.id_vermelho);
  const azul = getLutador(luta.id_azul);
  const acadVermelho = getAcademia(vermelho?.id_academia);
  const acadAzul = getAcademia(azul?.id_academia);

  let statusTexto = "READY — FIGHT!";
  if (luta.id_vencedor === luta.id_vermelho) {
    statusTexto = `KO / WINNER: ${vermelho?.nome ?? "RED CORNER"}`;
  } else if (luta.id_vencedor === luta.id_azul) {
    statusTexto = `KO / WINNER: ${azul?.nome ?? "BLUE CORNER"}`;
  }

  // Reinicia a animação de entrada a cada troca de confronto
  container.style.animation = "none";
  void container.offsetWidth;
  container.style.animation = "vsFlashIn 0.22s ease-out";

  container.innerHTML = `
    <div class="spotlight-topbar">
      <span class="spotlight-tag">MATCH #0${luta.id}</span>
      <span class="spotlight-stage">${luta.torneio} • ${luta.arena}</span>
    </div>
    <div class="spotlight-arena-grid">
      <div class="spotlight-fighter red">
        <p class="spotlight-side">1P // RED CORNER</p>
        <div class="spotlight-name">${vermelho?.nome ?? "A DEFINIR"}</div>
        <p class="spotlight-franchise">${acadVermelho?.nome_uniforme ?? ""}</p>
      </div>
      <div class="spotlight-vs">VS</div>
      <div class="spotlight-fighter blue">
        <p class="spotlight-side">2P // BLUE CORNER</p>
        <div class="spotlight-name">${azul?.nome ?? "A DEFINIR"}</div>
        <p class="spotlight-franchise">${acadAzul?.nome_uniforme ?? ""}</p>
      </div>
    </div>
    <div class="spotlight-footer">
      <span>Categoria: <strong>${luta.categoria}</strong> • Árbitro: <strong>${luta.arbitro}</strong></span>
      <strong>${statusTexto}</strong>
    </div>
  `;
}

function renderMatches() {
  const list = document.getElementById("matches-list");
  list.innerHTML = MOCK_DATA.lutas.map((luta) => {
    const vermelho = getLutador(luta.id_vermelho);
    const azul = getLutador(luta.id_azul);
    const redWins = luta.id_vencedor === luta.id_vermelho;
    const blueWins = luta.id_vencedor === luta.id_azul;
    const isActive = luta.id === selectedMatchId;

    return `
      <article class="match-card ${isActive ? "is-active-match" : ""}" data-match-id="${luta.id}">
        <div class="match-meta">
          <span class="match-arena">${luta.arena}</span>
          <span>${luta.categoria} • Árbitro: ${luta.arbitro}</span>
          <span class="match-select-hint">${isActive ? "EM DESTAQUE" : "CLIQUE P/ VER VS"}</span>
        </div>
        <div class="match-grid">
          <div class="corner-box corner-red">
            <p class="corner-label">Canto Vermelho</p>
            <h3>${vermelho?.nome ?? "A definir"}</h3>
            <p class="fighter-nick">${getAcademia(vermelho?.id_academia)?.nome_uniforme ?? ""}</p>
            ${redWins ? '<span class="win-tag">WINNER</span>' : ""}
          </div>
          <div class="vs-emblem">VS</div>
          <div class="corner-box corner-blue">
            <p class="corner-label">Canto Azul</p>
            <h3>${azul?.nome ?? "A definir"}</h3>
            <p class="fighter-nick">${getAcademia(azul?.id_academia)?.nome_uniforme ?? ""}</p>
            ${blueWins ? '<span class="win-tag">WINNER</span>' : ""}
          </div>
        </div>
      </article>
    `;
  }).join("");

  list.querySelectorAll(".match-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectedMatchId = Number(card.dataset.matchId);
      renderVsSpotlight();
      renderMatches();
      document.getElementById("vs-spotlight")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
}

let idleTick = 0;

setInterval(() => {
    idleTick++;
    document.querySelectorAll(".fighter-sprite-img").forEach((img) => {
        const frames = JSON.parse(img.dataset.frames || "[]");
        if (frames.length > 1) {
            img.src = frames[idleTick % frames.length];
        }
    });
}, 160);

setupTabs();
renderFilters();
renderRoster();
renderFighterDetail();
renderVsSpotlight();
renderMatches();
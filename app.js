const HISTORY_KEY = "zerohaggle_trips_v1";
const WELCOME_KEY = "zerohaggle_welcome_dismissed_v1";
const CURRENCY_SYMBOLS = { PKR: "Rs ", USD: "$", EUR: "€", GBP: "£" };
const DEFAULT_CREW = [];

const FUEL_PRESETS = {
  PKR: { normal: 258, high_octane: 292, label: "PKR ref" },
  USD: { normal: 1.05, high_octane: 1.25, label: "USD ref" },
  EUR: { normal: 1.75, high_octane: 1.98, label: "EUR ref" },
  GBP: { normal: 1.48, high_octane: 1.66, label: "GBP ref" },
};

const FUEL_GRADE_LABELS = {
  normal: "Normal",
  high_octane: "High Octane",
};

const TRIP_TYPE_LABELS = {
  student: "Student / Low Budget",
  reasonable: "Reasonable",
  bachelor: "Bachelor",
  family: "Family",
  honeymoon: "Honeymoon",
};

const TRIP_SUGGESTIONS = [
  {
    id: "trail5-heatbox",
    title: "Trail 5 Hike + HeatBox I-8",
    vibe: "student",
    duration: "3–4 hrs",
    distanceKm: 28,
    avgKmL: 16,
    estPerPerson: 1450,
    hotel: "None (Day Hangout)",
    stops: ["HeatBox I-8 (Student Deals)", "Trail 5 Chai Point"],
    note: "Best budget pick for students & uni crew.",
  },
  {
    id: "monal-viewpoint-budget",
    title: "Monal Viewpoint + F-10/I-8 Bites",
    vibe: "student",
    duration: "4–5 hrs",
    distanceKm: 42,
    avgKmL: 15,
    estPerPerson: 1850,
    hotel: "None (Sunset Drive)",
    stops: ["HeatBox I-8", "Viewpoint Karak Stop"],
    note: "Scenic drive without pricey dining markups.",
  },
  {
    id: "khanpur-reasonable",
    title: "Khanpur Dam Reasonable Trip",
    vibe: "reasonable",
    duration: "1 day",
    distanceKm: 110,
    avgKmL: 15,
    estPerPerson: 3100,
    hotel: "Day Trip (No Stay)",
    stops: ["Lakeside Grill", "Highway Dhaba"],
    note: "Balanced fuel, snacks, and boating split.",
  },
  {
    id: "kallar-kahar-bachelor",
    title: "Kallar Kahar / Salt Range Run",
    vibe: "bachelor",
    duration: "1–2 days",
    distanceKm: 320,
    avgKmL: 14,
    estPerPerson: 5600,
    hotel: "Highway Rest Stop / Budget Inn",
    stops: ["Motorway Plaza", "Desi Dera"],
    note: "High-mileage road trip built for friend groups.",
  },
  {
    id: "nathia-family",
    title: "Nathia Gali Family Retreat",
    vibe: "family",
    duration: "2 days / 1 night",
    distanceKm: 185,
    avgKmL: 15,
    estPerPerson: 7200,
    hotel: "Family Resort (Multi-Room)",
    stops: ["Main Bazaar Family Diner", "Pipeline Track Tea"],
    note: "Comfortable rooms, calmer pace, easy parking.",
  },
  {
    id: "bhurban-honeymoon",
    title: "Bhurban / PC Escape",
    vibe: "honeymoon",
    duration: "2 days / 1 night",
    distanceKm: 150,
    avgKmL: 15,
    estPerPerson: 16500,
    hotel: "Boutique Mountain Suite",
    stops: ["Terrace Fine Dining", "Morning Coffee Deck"],
    note: "Quiet views and privacy over group adventure.",
  },
];

const els = {
  welcomeModal: document.getElementById("welcome-modal"),
  welcomeDontShow: document.getElementById("welcome-dont-show"),
  welcomeStartBtn: document.getElementById("welcome-start-btn"),
  welcomeReopenBtn: document.getElementById("welcome-reopen-btn"),
  welcomeBanner: document.getElementById("welcome-banner"),
  dismissBannerBtn: document.getElementById("dismiss-banner-btn"),
  vibeFilter: document.getElementById("trip-vibe-filter"),
  tripTypeSelect: document.getElementById("trip-type-select"),
  suggestionsGrid: document.getElementById("suggestions-grid"),
  title: document.getElementById("trip-title"),
  destination: document.getElementById("trip-destination"),
  hotel: document.getElementById("trip-hotel"),
  duration: document.getElementById("trip-duration"),
  currency: document.getElementById("currency-select"),
  restaurantForm: document.getElementById("restaurant-form"),
  restaurantInput: document.getElementById("restaurant-input"),
  stopBill: document.getElementById("stop-bill"),
  stopDiscount: document.getElementById("stop-discount"),
  stopTip: document.getElementById("stop-tip"),
  stopSnacks: document.getElementById("stop-snacks"),
  stopSubmitBtn: document.getElementById("stop-submit-btn"),
  stopCancelEditBtn: document.getElementById("stop-cancel-edit-btn"),
  stopEditIndicator: document.getElementById("stop-edit-indicator"),
  stopPayersDraft: document.getElementById("stop-payers-draft"),
  draftPayersAllBtn: document.getElementById("draft-payers-all-btn"),
  draftPayersClearBtn: document.getElementById("draft-payers-clear-btn"),
  restaurantList: document.getElementById("restaurant-list"),
  personForm: document.getElementById("person-form"),
  personInput: document.getElementById("person-input"),
  peopleChips: document.getElementById("people-chips"),
  kittyForm: document.getElementById("kitty-form"),
  kittyPerson: document.getElementById("kitty-person"),
  kittyAmount: document.getElementById("kitty-amount"),
  kittyList: document.getElementById("kitty-list"),
  fuelMode: document.getElementById("fuel-mode"),
  fuelGrade: document.getElementById("fuel-grade"),
  fuelRateTag: document.getElementById("fuel-rate-tag"),
  resetFuelRateBtn: document.getElementById("reset-fuel-rate-btn"),
  fuelDistInputs: document.getElementById("fuel-distance-inputs"),
  fuelOdoInputs: document.getElementById("fuel-odo-inputs"),
  fuelKm: document.getElementById("fuel-km"),
  fuelAvg: document.getElementById("fuel-avg"),
  fuelLitersReadonly: document.getElementById("fuel-liters-readonly"),
  fuelPrice: document.getElementById("fuel-price"),
  odoStart: document.getElementById("odo-start"),
  odoEnd: document.getElementById("odo-end"),
  fuelLiters: document.getElementById("fuel-liters"),
  fuelDistOut: document.getElementById("fuel-dist-out"),
  fuelLitersOut: document.getElementById("fuel-liters-out"),
  fuelAvgOut: document.getElementById("fuel-avg-out"),
  fuelCostOut: document.getElementById("fuel-cost-out"),
  fuelPayer: document.getElementById("fuel-payer"),
  logFuelBtn: document.getElementById("log-fuel-btn"),
  expenseFilterCat: document.getElementById("expense-filter-cat"),
  expenseForm: document.getElementById("expense-form"),
  expTitle: document.getElementById("exp-title"),
  expCategory: document.getElementById("exp-category"),
  expAmount: document.getElementById("exp-amount"),
  expPayer: document.getElementById("exp-payer"),
  expensesList: document.getElementById("expenses-list"),
  roundMode: document.getElementById("round-mode"),
  receiptMeta: document.getElementById("receipt-meta"),
  totalSpentVal: document.getElementById("total-spent-val"),
  summaryFuelVal: document.getElementById("summary-fuel-val"),
  kittyTotalVal: document.getElementById("kitty-total-val"),
  kittyBalanceVal: document.getElementById("kitty-balance-val"),
  perPersonVal: document.getElementById("per-person-val"),
  categoryBars: document.getElementById("category-bars"),
  placesSummary: document.getElementById("places-summary"),
  breakdownList: document.getElementById("people-breakdown-list"),
  settlementList: document.getElementById("settlement-list"),
  historyList: document.getElementById("history-list"),
  saveTripBtn: document.getElementById("save-trip-btn"),
  newTripBtn: document.getElementById("new-trip-btn"),
  printBtn: document.getElementById("print-btn"),
  copyWaBtn: document.getElementById("copy-wa-btn"),
  clearHistoryBtn: document.getElementById("clear-history-btn"),
};

let trip = createDefaultTrip();
let history = loadHistory();
let draftStopPayers = [];
let editingStopId = null;

function createDefaultTrip() {
  return {
    id: Date.now(),
    tripType: "student",
    title: "Campus & Hills Outing",
    destination: "",
    hotel: "",
    duration: "1 day",
    currency: "PKR",
    stops: [],
    people: [...DEFAULT_CREW],
    kittyDeposits: [],
    expenses: [],
    settledKeys: [],
    roundMode: "exact",
    fuel: {
      mode: "odometer",
      grade: "normal",
      customPrice: null,
      km: 0,
      avg: 15,
      price: FUEL_PRESETS.PKR.normal,
      odoStart: 0,
      odoEnd: 0,
      liters: 0,
      payer: "",
    },
  };
}

function normalizeStop(item) {
  if (typeof item === "string") {
    return {
      id: Date.now() + Math.random(),
      name: item,
      bill: 0,
      discount: 0,
      tip: 0,
      snacks: 0,
      paidBy: [],
      splitAmong: [],
    };
  }
  const legacyPayer = item.payer ? [item.payer] : [];
  return {
    id: item.id || Date.now() + Math.random(),
    name: item.name || "",
    bill: Math.max(0, Number(item.bill) || 0),
    discount: Math.max(0, Number(item.discount) || 0),
    tip: Math.max(0, Number(item.tip) || 0),
    snacks: Math.max(0, Number(item.snacks) || 0),
    paidBy: Array.isArray(item.paidBy) ? item.paidBy : legacyPayer,
    splitAmong: Array.isArray(item.splitAmong) ? item.splitAmong : [],
  };
}

function stopNetTotal(stop) {
  const s = normalizeStop(stop);
  return Math.max(0, s.bill - s.discount + s.tip + s.snacks);
}

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveHistory() {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function money(amount, curr = trip.currency) {
  const sym = CURRENCY_SYMBOLS[curr] || "";
  const formatted = Number(amount || 0).toLocaleString(undefined, {
    minimumFractionDigits: curr === "PKR" ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `${sym}${formatted}`;
}

function roundSettlement(amount) {
  if (trip.roundMode === "10") return Math.round(amount / 10) * 10;
  if (trip.roundMode === "50") return Math.round(amount / 50) * 50;
  return Math.round(amount * 100) / 100;
}

function getPresetRate(currency = trip.currency, grade = trip.fuel.grade) {
  const pack = FUEL_PRESETS[currency] || FUEL_PRESETS.PKR;
  return pack[grade] ?? pack.normal;
}

function syncFuelRateForCurrency(forcePreset = false) {
  const preset = getPresetRate(trip.currency, trip.fuel.grade);
  if (forcePreset || trip.fuel.customPrice == null) {
    trip.fuel.price = preset;
    trip.fuel.customPrice = null;
  }
  if (els.fuelPrice) els.fuelPrice.value = trip.fuel.price || "";
  if (els.fuelRateTag) {
    const pack = FUEL_PRESETS[trip.currency] || FUEL_PRESETS.PKR;
    els.fuelRateTag.textContent = trip.fuel.customPrice != null ? "Custom" : pack.label;
  }
}

function computeFuelStats() {
  const f = trip.fuel;
  const price = Math.max(0, Number(f.price) || 0);
  if (f.mode === "odometer") {
    const dist = Math.max(0, Number(f.odoEnd) - Number(f.odoStart));
    const liters = Math.max(0, Number(f.liters));
    const avg = dist > 0 && liters > 0 ? dist / liters : 0;
    return { dist, liters, avg, cost: liters * price, price };
  }
  const dist = Math.max(0, Number(f.km));
  const avg = Math.max(0.1, Number(f.avg) || 15);
  const liters = dist > 0 ? dist / avg : 0;
  return { dist, liters, avg, cost: liters * price, price };
}

function computeBalances() {
  const people = trip.people;
  const paid = {};
  const share = {};
  people.forEach((p) => {
    paid[p] = 0;
    share[p] = 0;
  });

  const byCategory = { Food: 0, Fuel: 0, Hotel: 0, Tolls: 0, Activities: 0, Other: 0 };
  const kittyTotal = trip.kittyDeposits.reduce((sum, d) => sum + d.amount, 0);
  trip.kittyDeposits.forEach((d) => {
    if (paid[d.person] !== undefined) paid[d.person] += d.amount;
  });

  let totalSpent = 0;
  let fuelSpent = 0;

  (trip.stops || []).forEach((rawStop) => {
    const s = normalizeStop(rawStop);
    const net = stopNetTotal(s);
    if (!(net > 0)) return;
    totalSpent += net;
    byCategory.Food += net;

    const validPayers = s.paidBy.filter((p) => people.includes(p));
    if (validPayers.length) {
      const eachPaid = net / validPayers.length;
      validPayers.forEach((p) => (paid[p] += eachPaid));
    }

    const validSplit = s.splitAmong.filter((p) => people.includes(p));
    const targets = validSplit.length ? validSplit : people;
    if (targets.length) {
      const eachShare = net / targets.length;
      targets.forEach((p) => (share[p] += eachShare));
    }
  });

  trip.expenses.forEach((exp) => {
    totalSpent += exp.amount;
    if (exp.category === "Fuel") fuelSpent += exp.amount;
    byCategory[exp.category] = (byCategory[exp.category] || 0) + exp.amount;
    if (paid[exp.payer] !== undefined) paid[exp.payer] += exp.amount;

    const valid = exp.splitAmong.filter((p) => people.includes(p));
    const targets = valid.length ? valid : people;
    if (!targets.length) return;
    const each = exp.amount / targets.length;
    targets.forEach((p) => (share[p] += each));
  });

  const creditors = [];
  const debtors = [];
  people.forEach((p) => {
    const net = (paid[p] || 0) - (share[p] || 0);
    if (net > 0.5) creditors.push({ person: p, amount: net });
    else if (net < -0.5) debtors.push({ person: p, amount: -net });
  });

  const transfers = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const amt = Math.min(debtors[i].amount, creditors[j].amount);
    const rounded = roundSettlement(amt);
    if (rounded > 0) {
      transfers.push({
        key: `${debtors[i].person}->${creditors[j].person}`,
        from: debtors[i].person,
        to: creditors[j].person,
        amount: rounded,
      });
    }
    debtors[i].amount -= amt;
    creditors[j].amount -= amt;
    if (debtors[i].amount <= 0.5) i++;
    if (creditors[j].amount <= 0.5) j++;
  }

  return {
    totalSpent,
    fuelSpent,
    byCategory,
    kittyTotal,
    kittyBalance: kittyTotal - totalSpent,
    perPerson: people.length ? totalSpent / people.length : 0,
    paid,
    share,
    transfers,
  };
}

function resetStopEditor() {
  editingStopId = null;
  els.restaurantInput.value = "";
  els.stopBill.value = "";
  els.stopDiscount.value = "";
  els.stopTip.value = "";
  els.stopSnacks.value = "";
  els.stopSubmitBtn.textContent = "Add Stop";
  els.stopCancelEditBtn.classList.add("hidden");
  els.stopEditIndicator.textContent = "Adding new stop";
}

function renderSuggestions() {
  const vibe = els.vibeFilter.value;
  const list = TRIP_SUGGESTIONS.filter((t) => vibe === "all" || t.vibe === vibe);
  els.suggestionsGrid.innerHTML = "";

  list.forEach((idea) => {
    const card = document.createElement("div");
    card.className = "idea-card";
    card.innerHTML = `
      <span class="idea-tag">${TRIP_TYPE_LABELS[idea.vibe] || idea.vibe}</span>
      <h3>${idea.title}</h3>
      <div class="idea-meta">${idea.duration} · ~${money(idea.estPerPerson)}/person</div>
      <div class="idea-places">Stay: ${idea.hotel}<br/>Stops: ${idea.stops.join(", ")}<br/>${idea.note}</div>
    `;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-chrome";
    btn.textContent = "Use Idea";
    btn.addEventListener("click", () => {
      trip.tripType = idea.vibe;
      trip.title = idea.title;
      trip.destination = idea.title;
      trip.duration = idea.duration;
      trip.hotel = idea.hotel;
      trip.stops = idea.stops.map((name, idx) =>
        normalizeStop({
          id: Date.now() + idx,
          name,
          paidBy: [...draftStopPayers],
          splitAmong: [...trip.people],
        })
      );
      trip.fuel.mode = "distance";
      trip.fuel.km = idea.distanceKm;
      trip.fuel.avg = idea.avgKmL;
      trip.fuel.customPrice = null;
      trip.fuel.price = getPresetRate(trip.currency, trip.fuel.grade);
      resetStopEditor();
      hydrateInputs();
      renderAll();
    });
    card.appendChild(btn);
    els.suggestionsGrid.appendChild(card);
  });
}

function renderDraftStopPayers() {
  if (!els.stopPayersDraft) return;
  els.stopPayersDraft.innerHTML = "";
  if (!trip.people.length) {
    els.stopPayersDraft.innerHTML = `<span class="hint">Add friends in Section 2 to pick payers.</span>`;
    return;
  }
  draftStopPayers = draftStopPayers.filter((p) => trip.people.includes(p));

  trip.people.forEach((p) => {
    const active = draftStopPayers.includes(p);
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = `assign-pill payer-pill${active ? " active" : ""}`;
    pill.textContent = p;
    pill.addEventListener("click", () => {
      draftStopPayers = active
        ? draftStopPayers.filter((x) => x !== p)
        : [...draftStopPayers, p];
      renderDraftStopPayers();
    });
    els.stopPayersDraft.appendChild(pill);
  });
}

function renderStops() {
  if (!els.restaurantList) return;
  els.restaurantList.innerHTML = "";
  const stops = (trip.stops || []).map(normalizeStop);
  if (!stops.length) {
    els.restaurantList.innerHTML = `<li class="empty-state">No restaurants or stops added yet.</li>`;
    return;
  }

  stops.forEach((s) => {
    const net = stopNetTotal(s);
    const li = document.createElement("li");
    li.className = "stop-row";

    const parts = [];
    if (s.bill) parts.push(`Bill ${money(s.bill)}`);
    if (s.discount) parts.push(`Disc -${money(s.discount)}`);
    if (s.tip) parts.push(`Tip +${money(s.tip)}`);
    if (s.snacks) parts.push(`Snacks +${money(s.snacks)}`);
    if (s.paidBy.length) parts.push(`Paid by ${s.paidBy.join(" & ")}`);

    const top = document.createElement("div");
    top.style.display = "flex";
    top.style.justifyContent = "space-between";
    top.style.alignItems = "center";
    top.style.gap = "10px";

    top.innerHTML = `
      <div>
        <strong>${s.name}</strong>
        <div class="stop-meta">${parts.length ? parts.join(" · ") : "No cost entered yet — click Edit to add"}</div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <strong>${net > 0 ? money(net) : "—"}</strong>
      </div>
    `;

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "link-btn";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      editingStopId = s.id;
      els.restaurantInput.value = s.name;
      els.stopBill.value = s.bill || "";
      els.stopDiscount.value = s.discount || "";
      els.stopTip.value = s.tip || "";
      els.stopSnacks.value = s.snacks || "";
      draftStopPayers = [...s.paidBy];
      els.stopSubmitBtn.textContent = "Save Stop";
      els.stopCancelEditBtn.classList.remove("hidden");
      els.stopEditIndicator.textContent = `Editing: ${s.name}`;
      renderDraftStopPayers();
      els.restaurantInput.focus();
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.textContent = "×";
    delBtn.addEventListener("click", () => {
      if (editingStopId === s.id) resetStopEditor();
      trip.stops = trip.stops.filter((x) => normalizeStop(x).id !== s.id);
      renderAll();
    });

    top.lastElementChild.append(editBtn, delBtn);
    li.append(top);

    if (trip.people.length) {
      const payersRow = document.createElement("div");
      payersRow.className = "assign-wrap";
      const pLbl = document.createElement("span");
      pLbl.className = "mini-label";
      pLbl.textContent = "Paid by:";
      payersRow.appendChild(pLbl);

      trip.people.forEach((p) => {
        const active = s.paidBy.includes(p);
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = `assign-pill payer-pill${active ? " active" : ""}`;
        pill.textContent = p;
        pill.addEventListener("click", () => {
          const target = trip.stops.find((x) => normalizeStop(x).id === s.id);
          if (!target) return;
          const cur = Array.isArray(target.paidBy) ? target.paidBy : [];
          target.paidBy = active ? cur.filter((x) => x !== p) : [...cur, p];
          renderAll();
        });
        payersRow.appendChild(pill);
      });

      const splitRow = document.createElement("div");
      splitRow.className = "assign-wrap";
      const sLbl = document.createElement("span");
      sLbl.className = "mini-label";
      sLbl.textContent = "Split:";
      splitRow.appendChild(sLbl);

      trip.people.forEach((p) => {
        const active = s.splitAmong.includes(p);
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = `assign-pill${active ? " active" : ""}`;
        pill.textContent = p;
        pill.addEventListener("click", () => {
          const target = trip.stops.find((x) => normalizeStop(x).id === s.id);
          if (!target) return;
          target.splitAmong = active
            ? target.splitAmong.filter((x) => x !== p)
            : [...target.splitAmong, p];
          renderAll();
        });
        splitRow.appendChild(pill);
      });

      li.append(payersRow, splitRow);
    }

    els.restaurantList.appendChild(li);
  });
}

function renderChips() {
  els.peopleChips.innerHTML = "";
  if (!trip.people.length) {
    els.peopleChips.innerHTML = `<span class="hint">No friends added yet. Type names above to start splitting.</span>`;
  }
  trip.people.forEach((p) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = p;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "×";
    btn.addEventListener("click", () => {
      trip.people = trip.people.filter((x) => x !== p);
      draftStopPayers = draftStopPayers.filter((x) => x !== p);
      trip.expenses.forEach((e) => (e.splitAmong = e.splitAmong.filter((x) => x !== p)));
      trip.stops.forEach((s) => {
        if (Array.isArray(s.splitAmong)) s.splitAmong = s.splitAmong.filter((x) => x !== p);
        if (Array.isArray(s.paidBy)) s.paidBy = s.paidBy.filter((x) => x !== p);
      });
      renderAll();
    });
    chip.appendChild(btn);
    els.peopleChips.appendChild(chip);
  });

  [els.kittyPerson, els.fuelPayer, els.expPayer].forEach((sel) => {
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = "";
    if (!trip.people.length) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Add friends first";
      sel.appendChild(opt);
      return;
    }
    trip.people.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p;
      opt.textContent = p;
      sel.appendChild(opt);
    });
    sel.value = trip.people.includes(prev) ? prev : trip.people[0];
  });
}

function renderKitty() {
  els.kittyList.innerHTML = "";
  if (!trip.kittyDeposits.length) {
    els.kittyList.innerHTML = `<li class="empty-state">No pooled cash deposits yet.</li>`;
    return;
  }
  trip.kittyDeposits.forEach((d) => {
    const li = document.createElement("li");
    li.className = "compact-row";
    li.innerHTML = `<span><strong>${d.person}</strong> put in ${money(d.amount)}</span>`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "delete-btn";
    btn.textContent = "×";
    btn.addEventListener("click", () => {
      trip.kittyDeposits = trip.kittyDeposits.filter((x) => x.id !== d.id);
      renderAll();
    });
    li.appendChild(btn);
    els.kittyList.appendChild(li);
  });
}

function renderFuel() {
  const isOdo = trip.fuel.mode === "odometer";
  els.fuelOdoInputs?.classList.toggle("hidden", !isOdo);
  els.fuelDistInputs?.classList.toggle("hidden", isOdo);
  if (els.fuelGrade) els.fuelGrade.value = trip.fuel.grade;

  const stats = computeFuelStats();
  if (els.fuelLitersReadonly) els.fuelLitersReadonly.value = stats.liters ? stats.liters.toFixed(1) : "";
  if (els.fuelDistOut) els.fuelDistOut.textContent = `${stats.dist.toFixed(0)} km`;
  if (els.fuelLitersOut) els.fuelLitersOut.textContent = `${stats.liters.toFixed(1)} L`;
  els.fuelAvgOut.textContent = `${stats.avg.toFixed(1)} km/L`;
  els.fuelCostOut.textContent = money(stats.cost);
}

function renderExpenses() {
  const filterCat = els.expenseFilterCat.value;
  const rows = trip.expenses.filter((e) => filterCat === "all" || e.category === filterCat);
  els.expensesList.innerHTML = "";
  if (!rows.length) {
    els.expensesList.innerHTML = `<li class="empty-state">No expenses logged yet.</li>`;
    return;
  }
  rows.forEach((exp) => {
    const li = document.createElement("li");
    li.className = "exp-row";
    const top = document.createElement("div");
    top.className = "exp-top";
    top.innerHTML = `
      <div>
        <strong>${exp.title}</strong>
        <div class="exp-meta">${exp.category} · Paid by ${exp.payer}</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <strong>${money(exp.amount)}</strong>
      </div>
    `;
    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete-btn";
    del.textContent = "×";
    del.addEventListener("click", () => {
      trip.expenses = trip.expenses.filter((x) => x.id !== exp.id);
      renderAll();
    });
    top.lastElementChild.appendChild(del);

    const pills = document.createElement("div");
    pills.className = "assign-wrap";
    trip.people.forEach((p) => {
      const active = exp.splitAmong.includes(p);
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `assign-pill${active ? " active" : ""}`;
      pill.textContent = p;
      pill.addEventListener("click", () => {
        exp.splitAmong = active ? exp.splitAmong.filter((x) => x !== p) : [...exp.splitAmong, p];
        renderAll();
      });
      pills.appendChild(pill);
    });
    li.append(top, pills);
    els.expensesList.appendChild(li);
  });
}

function renderSummary() {
  const stats = computeFuelStats();
  const bal = computeBalances();
  const gradeLabel = FUEL_GRADE_LABELS[trip.fuel.grade] || "Normal";
  const typeLabel = TRIP_TYPE_LABELS[trip.tripType] || "Trip";

  els.receiptMeta.textContent = `${typeLabel} · ${trip.destination || "Trip"} · ${trip.duration || ""} · ${trip.people.length} people`;
  els.totalSpentVal.textContent = money(bal.totalSpent);
  els.summaryFuelVal.textContent = money(bal.fuelSpent);
  els.kittyTotalVal.textContent = money(bal.kittyTotal);
  els.kittyBalanceVal.textContent = money(bal.kittyBalance);
  els.perPersonVal.textContent = money(bal.perPerson);

  els.categoryBars.innerHTML = "";
  const entries = Object.entries(bal.byCategory).filter(([, v]) => v > 0);
  if (!entries.length) {
    els.categoryBars.innerHTML = `<div class="empty-state">No category spend yet.</div>`;
  } else {
    entries.forEach(([cat, val]) => {
      const pct = bal.totalSpent ? Math.min(100, (val / bal.totalSpent) * 100) : 0;
      const div = document.createElement("div");
      div.className = "cat-bar-item";
      div.innerHTML = `
        <div class="cat-bar-top"><span>${cat}</span><span>${money(val)} (${pct.toFixed(0)}%)</span></div>
        <div class="cat-track"><div class="cat-fill" style="width:${pct}%"></div></div>
      `;
      els.categoryBars.appendChild(div);
    });
  }

  const stops = (trip.stops || []).map(normalizeStop);
  const restText = stops.length
    ? stops.map((s) => (stopNetTotal(s) > 0 ? `${s.name} (${money(stopNetTotal(s))})` : s.name)).join(", ")
    : "None logged";

  els.placesSummary.innerHTML = `
    <strong>Type:</strong> ${typeLabel}<br/>
    <strong>Destination:</strong> ${trip.destination || "—"}<br/>
    <strong>Hotel:</strong> ${trip.hotel || "—"}<br/>
    <strong>Restaurants &amp; Stops:</strong> ${restText}<br/>
    <strong>Fuel:</strong> ${gradeLabel} · ${stats.avg.toFixed(1)} km/L (${stats.dist.toFixed(0)} km)
  `;

  els.breakdownList.innerHTML = "";
  if (!trip.people.length) {
    els.breakdownList.innerHTML = `<li class="empty-state">Add friends to see per-person shares.</li>`;
  } else {
    trip.people.forEach((p) => {
      const li = document.createElement("li");
      li.className = "breakdown-row";
      li.innerHTML = `
        <span><strong>${p}</strong> <small style="color:var(--muted)">(paid ${money(bal.paid[p])})</small></span>
        <strong>${money(bal.share[p])}</strong>
      `;
      els.breakdownList.appendChild(li);
    });
  }

  els.settlementList.innerHTML = "";
  if (!bal.transfers.length) {
    els.settlementList.innerHTML = `<li class="empty-state">All settled up.</li>`;
  } else {
    bal.transfers.forEach((t) => {
      const isPaid = trip.settledKeys.includes(t.key);
      const li = document.createElement("li");
      li.className = `settle-row${isPaid ? " paid" : ""}`;
      const text = document.createElement("span");
      text.innerHTML = `<strong>${t.from}</strong> → <strong>${t.to}</strong>: <strong>${money(t.amount)}</strong>`;
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "status-pill";
      toggle.textContent = isPaid ? "Paid" : "Mark Paid";
      toggle.addEventListener("click", () => {
        trip.settledKeys = isPaid
          ? trip.settledKeys.filter((k) => k !== t.key)
          : [...trip.settledKeys, t.key];
        renderSummary();
      });
      li.append(text, toggle);
      els.settlementList.appendChild(li);
    });
  }
}

function renderHistory() {
  els.historyList.innerHTML = "";
  if (!history.length) {
    els.historyList.innerHTML = `<li class="empty-state">No saved trips yet.</li>`;
    return;
  }
  history.forEach((entry) => {
    const li = document.createElement("li");
    li.className = "history-row";
    li.innerHTML = `
      <div>
        <strong>${entry.title}</strong>
        <div class="exp-meta">${entry.destination || "Trip"} · ${money(entry.totalSpent, entry.currency)}</div>
      </div>
    `;
    const actions = document.createElement("div");
    actions.style.display = "flex";
    actions.style.gap = "8px";
    const loadBtn = document.createElement("button");
    loadBtn.type = "button";
    loadBtn.className = "link-btn";
    loadBtn.textContent = "Load";
    loadBtn.addEventListener("click", () => {
      trip = JSON.parse(JSON.stringify(entry.trip));
      trip.stops = Array.isArray(trip.stops) ? trip.stops.map(normalizeStop) : [];
      resetStopEditor();
      hydrateInputs();
      renderAll();
    });
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.textContent = "×";
    delBtn.addEventListener("click", () => {
      history = history.filter((h) => h.id !== entry.id);
      saveHistory();
      renderHistory();
    });
    actions.append(loadBtn, delBtn);
    li.appendChild(actions);
    els.historyList.appendChild(li);
  });
}

function hydrateInputs() {
  els.tripTypeSelect.value = trip.tripType || "student";
  els.title.value = trip.title;
  els.destination.value = trip.destination;
  els.hotel.value = trip.hotel;
  els.duration.value = trip.duration;
  els.currency.value = trip.currency;
  els.roundMode.value = trip.roundMode;
  els.fuelMode.value = trip.fuel.mode;
  if (els.fuelGrade) els.fuelGrade.value = trip.fuel.grade;
  els.fuelKm.value = trip.fuel.km || "";
  els.fuelAvg.value = trip.fuel.avg || "";
  els.odoStart.value = trip.fuel.odoStart || "";
  els.odoEnd.value = trip.fuel.odoEnd || "";
  els.fuelLiters.value = trip.fuel.liters || "";
  syncFuelRateForCurrency(false);
}

function renderAll() {
  renderChips();
  renderDraftStopPayers();
  renderStops();
  renderKitty();
  renderFuel();
  renderExpenses();
  renderSummary();
  renderHistory();
}

/* Welcome UI */
function initWelcome() {
  const dismissed = localStorage.getItem(WELCOME_KEY) === "1";
  els.welcomeModal.classList.toggle("hidden", dismissed);
  els.welcomeBanner.classList.toggle("hidden", !dismissed);
}

els.welcomeStartBtn.addEventListener("click", () => {
  if (els.welcomeDontShow.checked) {
    localStorage.setItem(WELCOME_KEY, "1");
  }
  els.welcomeModal.classList.add("hidden");
  els.welcomeBanner.classList.remove("hidden");
});

els.welcomeReopenBtn.addEventListener("click", () => {
  els.welcomeModal.classList.remove("hidden");
});

els.dismissBannerBtn.addEventListener("click", () => {
  els.welcomeBanner.classList.add("hidden");
});

/* Auto-select zero on focus */
[
  els.stopBill,
  els.stopDiscount,
  els.stopTip,
  els.stopSnacks,
  els.kittyAmount,
  els.odoStart,
  els.odoEnd,
  els.fuelLiters,
  els.fuelKm,
  els.fuelAvg,
  els.expAmount,
].forEach((input) => {
  input?.addEventListener("focus", () => {
    if (input.value === "0") input.value = "";
    input.select();
  });
});

/* Events */
els.vibeFilter.addEventListener("change", renderSuggestions);
els.tripTypeSelect.addEventListener("change", () => {
  trip.tripType = els.tripTypeSelect.value;
  renderSummary();
});
els.expenseFilterCat.addEventListener("change", renderExpenses);

[
  [els.title, "title"],
  [els.destination, "destination"],
  [els.hotel, "hotel"],
  [els.duration, "duration"],
].forEach(([el, key]) => {
  el.addEventListener("input", () => {
    trip[key] = el.value;
    renderSummary();
  });
});

els.currency.addEventListener("change", () => {
  trip.currency = els.currency.value;
  syncFuelRateForCurrency(true);
  renderSuggestions();
  renderAll();
});

els.roundMode.addEventListener("change", () => {
  trip.roundMode = els.roundMode.value;
  renderSummary();
});

els.draftPayersAllBtn.addEventListener("click", () => {
  draftStopPayers = [...trip.people];
  renderDraftStopPayers();
});

els.draftPayersClearBtn.addEventListener("click", () => {
  draftStopPayers = [];
  renderDraftStopPayers();
});

els.stopCancelEditBtn.addEventListener("click", () => {
  resetStopEditor();
  renderDraftStopPayers();
});

els.restaurantForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = els.restaurantInput.value.trim();
  if (!name) return;
  const payload = {
    name,
    bill: Number(els.stopBill?.value) || 0,
    discount: Number(els.stopDiscount?.value) || 0,
    tip: Number(els.stopTip?.value) || 0,
    snacks: Number(els.stopSnacks?.value) || 0,
    paidBy: draftStopPayers.length ? [...draftStopPayers] : [...trip.people],
    splitAmong: [...trip.people],
  };

  if (editingStopId != null) {
    trip.stops = trip.stops.map((s) => {
      const norm = normalizeStop(s);
      if (norm.id !== editingStopId) return s;
      return { ...norm, ...payload, splitAmong: norm.splitAmong.length ? norm.splitAmong : [...trip.people] };
    });
    resetStopEditor();
  } else {
    trip.stops.push(normalizeStop({ id: Date.now(), ...payload }));
    els.restaurantInput.value = "";
    els.stopBill.value = "";
    els.stopDiscount.value = "";
    els.stopTip.value = "";
    els.stopSnacks.value = "";
  }
  renderAll();
});

els.personForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = els.personInput.value.trim();
  if (!val || trip.people.includes(val)) return;
  trip.people.push(val);
  draftStopPayers.push(val);
  els.personInput.value = "";
  renderAll();
});

els.kittyForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const amt = Number(els.kittyAmount.value);
  if (!(amt > 0) || !trip.people.length) return;
  trip.kittyDeposits.push({ id: Date.now(), person: els.kittyPerson.value, amount: amt });
  els.kittyAmount.value = "";
  renderAll();
});

els.fuelGrade?.addEventListener("change", () => {
  trip.fuel.grade = els.fuelGrade.value;
  syncFuelRateForCurrency(true);
  renderFuel();
  renderSummary();
});

els.resetFuelRateBtn?.addEventListener("click", () => {
  syncFuelRateForCurrency(true);
  renderFuel();
  renderSummary();
});

els.fuelPrice?.addEventListener("input", () => {
  const val = Math.max(0, Number(els.fuelPrice.value) || 0);
  trip.fuel.price = val;
  trip.fuel.customPrice = val;
  if (els.fuelRateTag) els.fuelRateTag.textContent = "Custom";
  renderFuel();
  renderSummary();
});

[
  [els.fuelMode, "mode", false],
  [els.fuelKm, "km", true],
  [els.fuelAvg, "avg", true],
  [els.odoStart, "odoStart", true],
  [els.odoEnd, "odoEnd", true],
  [els.fuelLiters, "liters", true],
].forEach(([el, key, isNum]) => {
  el?.addEventListener("input", () => {
    trip.fuel[key] = isNum ? Number(el.value) || 0 : el.value;
    renderFuel();
    renderSummary();
  });
});

els.logFuelBtn.addEventListener("click", () => {
  const stats = computeFuelStats();
  if (!(stats.cost > 0) || !trip.people.length) return;
  const gradeName = FUEL_GRADE_LABELS[trip.fuel.grade] || "Normal";
  trip.expenses.push({
    id: Date.now(),
    title: `${gradeName} Fuel (${stats.dist.toFixed(0)} km, ${stats.avg.toFixed(1)} km/L)`,
    category: "Fuel",
    amount: trip.currency === "PKR" ? Math.round(stats.cost) : Number(stats.cost.toFixed(2)),
    payer: els.fuelPayer.value || trip.people[0],
    splitAmong: [...trip.people],
  });
  renderAll();
});

els.expenseForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = els.expTitle.value.trim();
  const amount = Number(els.expAmount.value);
  if (!title || !(amount > 0) || !trip.people.length) return;
  trip.expenses.push({
    id: Date.now(),
    title,
    category: els.expCategory.value,
    amount,
    payer: els.expPayer.value || trip.people[0],
    splitAmong: [...trip.people],
  });
  els.expTitle.value = "";
  els.expAmount.value = "";
  renderAll();
});

els.saveTripBtn.addEventListener("click", () => {
  const bal = computeBalances();
  history.unshift({
    id: Date.now(),
    title: trip.title.trim() || "Untitled Trip",
    destination: trip.destination.trim(),
    currency: trip.currency,
    totalSpent: bal.totalSpent,
    trip: JSON.parse(JSON.stringify(trip)),
  });
  saveHistory();
  renderHistory();
});

els.newTripBtn.addEventListener("click", () => {
  trip = createDefaultTrip();
  draftStopPayers = [];
  resetStopEditor();
  hydrateInputs();
  renderAll();
});

els.printBtn.addEventListener("click", () => window.print());

els.copyWaBtn.addEventListener("click", () => {
  const stats = computeFuelStats();
  const bal = computeBalances();
  const gradeLabel = FUEL_GRADE_LABELS[trip.fuel.grade] || "Normal";
  const typeLabel = TRIP_TYPE_LABELS[trip.tripType] || "Trip";
  const stops = (trip.stops || []).map(normalizeStop);
  const stopLines = stops.length
    ? stops.map((s) => `${s.name}: ${money(stopNetTotal(s))}`).join(", ")
    : "—";

  const lines = [
    `*ZeroHaggle — ${trip.title || "Trip Summary"}* (${typeLabel} · ${trip.destination || "—"})`,
    `Stay: ${trip.hotel || "—"} | Duration: ${trip.duration || "—"}`,
    `Stops: ${stopLines}`,
    `Fuel: ${gradeLabel} · ${stats.avg.toFixed(1)} km/L | Fuel Cost: ${money(bal.fuelSpent)}`,
    `Total Spent: ${money(bal.totalSpent)} | Avg/Person: ${money(bal.perPerson)}`,
    "",
    "*Settlements:*",
    ...(bal.transfers.length
      ? bal.transfers.map((t) => `• ${t.from} → ${t.to}: ${money(t.amount)}`)
      : ["• All settled!"]),
  ];
  navigator.clipboard?.writeText(lines.join("\n"));
  els.copyWaBtn.textContent = "Copied!";
  setTimeout(() => (els.copyWaBtn.textContent = "Copy WhatsApp"), 1500);
});

els.clearHistoryBtn.addEventListener("click", () => {
  history = [];
  saveHistory();
  renderHistory();
});

initWelcome();
hydrateInputs();
renderSuggestions();
renderAll();
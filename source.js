// ===== DỮ LIỆU CÔNG THỨC CHUẨN =====
const RECIPES = [
  {
    id: 1,
    name: "Trà đào size M",
    category: "Trà & Nước ép",
    ingredients: [
      { item: "Nước cốt trà đen", amount: "60 ml", choices: ["40 ml", "60 ml", "80 ml", "100 ml"] },
      { item: "Nước ấm", amount: "40 ml", choices: ["30 ml", "40 ml", "50 ml", "60 ml"] },
      { item: "Syrup Torani đào", amount: "15 ml", choices: ["10 ml", "15 ml", "20 ml", "25 ml"] },
      { item: "Syrup Teisseire đào", amount: "15 ml", choices: ["10 ml", "15 ml", "20 ml", "25 ml"] },
      { item: "Đường nước", amount: "10 ml", choices: ["10 ml", "15 ml", "20 ml", "25 ml"] },
      { item: "Nước đào hộp", amount: "20 ml", choices: ["15 ml", "20 ml", "25 ml", "30 ml"] },
      { item: "Đào hộp", amount: "55 gram (4 miếng)", choices: ["40 gram", "55 gram (4 miếng)", "70 gram", "83 gram (6 miếng)"] },
      { item: "Đá", amount: "200 gram", choices: ["150 gram", "200 gram", "250 gram", "300 gram"] }
    ],
    note: "Trình bày: Ly trà - nước ép + ống hút đen phi 6 + muỗng nhựa đen + 4 miếng đào + lá húng lũi."
  },
  {
    id: 2,
    name: "Trà đào size L",
    category: "Trà & Nước ép",
    ingredients: [
      { item: "Nước cốt trà đen", amount: "80 ml", choices: ["60 ml", "70 ml", "80 ml", "100 ml"] },
      { item: "Nước ấm", amount: "50 ml", choices: ["40 ml", "50 ml", "60 ml", "70 ml"] },
      { item: "Syrup Torani đào", amount: "20 ml", choices: ["15 ml", "20 ml", "25 ml", "30 ml"] },
      { item: "Syrup Teisseire đào", amount: "20 ml", choices: ["15 ml", "20 ml", "25 ml", "30 ml"] },
      { item: "Đường nước", amount: "15 ml", choices: ["10 ml", "15 ml", "20 ml", "25 ml"] },
      { item: "Nước đào hộp", amount: "25 ml", choices: ["20 ml", "25 ml", "30 ml", "35 ml"] },
      { item: "Đào hộp", amount: "83 gram (6 miếng)", choices: ["55 gram (4 miếng)", "70 gram", "83 gram (6 miếng)", "100 gram"] },
      { item: "Đá", amount: "200 gram", choices: ["150 gram", "200 gram", "250 gram", "300 gram"] }
    ],
    note: "Trình bày: Ly trà - nước ép + ống hút đen phi 6 + muỗng nhựa đen + 6 miếng đào + lá húng lũi."
  },
  {
    id: 3,
    name: "Trà lựu đỏ size M",
    category: "Trà & Nước ép",
    ingredients: [
      { item: "Trà lài", amount: "100 ml", choices: ["80 ml", "100 ml", "120 ml", "150 ml"] },
      { item: "Đường nước", amount: "10 ml", choices: ["10 ml", "15 ml", "20 ml", "25 ml"] },
      { item: "Mứt lựu", amount: "50 ml", choices: ["40 ml", "50 ml", "55 ml", "60 ml"] },
      { item: "Trân châu trắng", amount: "30 gram", choices: ["20 gram", "30 gram", "40 gram", "50 gram"] },
      { item: "Đá", amount: "200 gram", choices: ["150 gram", "200 gram", "250 gram", "300 gram"] }
    ],
    note: "Shake đều với đá. Cho 30gr trân châu trắng lên trên. Trình bày: ống hút đen trân châu + muỗng nhựa đen + 1 lá húng lũi."
  },
  {
    id: 4,
    name: "Trà lựu đỏ size L",
    category: "Trà & Nước ép",
    ingredients: [
      { item: "Trà lài", amount: "150 ml", choices: ["100 ml", "120 ml", "150 ml", "180 ml"] },
      { item: "Đường nước", amount: "10 ml", choices: ["10 ml", "15 ml", "20 ml", "25 ml"] },
      { item: "Mứt lựu", amount: "55 ml", choices: ["45 ml", "50 ml", "55 ml", "60 ml"] },
      { item: "Trân châu trắng", amount: "40 gram", choices: ["30 gram", "40 gram", "50 gram", "60 gram"] },
      { item: "Đá", amount: "200 gram", choices: ["150 gram", "200 gram", "250 gram", "300 gram"] }
    ],
    note: "Shake đều với đá. Cho 40gr trân châu trắng lên trên. Trình bày: ống hút đen trân châu + muỗng nhựa đen + 1 lá húng lũi."
  },
  {
    id: 5,
    name: "Trà sen vàng machiato size L",
    category: "Trà & Nước ép",
    ingredients: [
      { item: "Trà lài", amount: "150 ml", choices: ["100 ml", "120 ml", "150 ml", "180 ml"] },
      { item: "Đường nước", amount: "25 ml", choices: ["15 ml", "20 ml", "25 ml", "30 ml"] },
      { item: "Nước sen", amount: "30 ml", choices: ["20 ml", "25 ml", "30 ml", "40 ml"] },
      { item: "Machiato sản xuất", amount: "70 ml", choices: ["50 ml", "60 ml", "70 ml", "80 ml"] },
      { item: "Hạt sen ngâm", amount: "40 gram", choices: ["30 gram", "40 gram", "50 gram", "60 gram"] },
      { item: "Đá", amount: "200 gram", choices: ["150 gram", "200 gram", "250 gram", "300 gram"] }
    ],
    note: "Khuấy đều trà, đường, nước sen. Cho đá cách miệng ly 2cm, rót 70ml machiato và 40gr hạt sen lên trên."
  },
  {
    id: 6,
    name: "Trà mãng cầu size L",
    category: "Trà & Nước ép",
    ingredients: [
      { item: "Nước cốt trà lài", amount: "110 ml", choices: ["90 ml", "100 ml", "110 ml", "150 ml"] },
      { item: "Mãng cầu đã ướp đường", amount: "140 gram", choices: ["100 gram", "120 gram", "140 gram", "160 gram"] },
      { item: "Nước lọc", amount: "15 ml", choices: ["10 ml", "15 ml", "20 ml", "30 ml"] },
      { item: "Trái tắc (lấy nước cốt)", amount: "2 trái (30g)", choices: ["1 trái", "2 trái (30g)", "3 trái", "4 trái"] },
      { item: "Đá", amount: "200 gram", choices: ["150 gram", "200 gram", "250 gram", "300 gram"] }
    ],
    note: "Dầm sơ mãng cầu, thêm trà, nước lọc, nước cốt 2 trái tắc, shake với đá. Ống hút đen phi 6 + muỗng nhựa đen."
  },
  {
    id: 7,
    name: "Đá chanh size M",
    category: "Trà & Nước ép",
    ingredients: [
      { item: "Nước cốt chanh", amount: "30 ml", choices: ["20 ml", "30 ml", "40 ml", "50 ml"] },
      { item: "Đường nước", amount: "50 gram", choices: ["40 gram", "50 gram", "60 gram", "80 gram"] },
      { item: "Muối", amount: "1 gram", choices: ["1 gram", "2 gram", "3 gram", "4 gram"] },
      { item: "Nước lọc", amount: "30 ml", choices: ["30 ml", "40 ml", "50 ml", "70 ml"] },
      { item: "Đá", amount: "200 gram", choices: ["150 gram", "200 gram", "250 gram", "300 gram"] }
    ],
    note: "Muối lấy 1 xíu bằng hạt gạo. Trình bày: Ly nước ép + ống hút đen phi 6 + lát chanh 5gr."
  },
  {
    id: 8,
    name: "Đá chanh size L",
    category: "Trà & Nước ép",
    ingredients: [
      { item: "Nước cốt chanh", amount: "50 ml", choices: ["30 ml", "40 ml", "50 ml", "60 ml"] },
      { item: "Đường nước", amount: "80 ml", choices: ["50 ml", "60 ml", "70 ml", "80 ml"] },
      { item: "Muối", amount: "2 gram", choices: ["1 gram", "2 gram", "3 gram", "4 gram"] },
      { item: "Nước lọc", amount: "50 ml", choices: ["30 ml", "50 ml", "70 ml", "100 ml"] },
      { item: "Đá", amount: "300 gram", choices: ["200 gram", "250 gram", "300 gram", "350 gram"] }
    ],
    note: "Trình bày: Ly giấy L + ống hút đen phi 6."
  },
  {
    id: 9,
    name: "Nước ép chanh dây size M",
    category: "Trà & Nước ép",
    ingredients: [
      { item: "Nước cốt chanh dây", amount: "40 ml", choices: ["30 ml", "40 ml", "50 ml", "60 ml"] },
      { item: "Nước lọc", amount: "70 ml", choices: ["50 ml", "70 ml", "90 ml", "110 ml"] },
      { item: "Đường nước", amount: "40 ml", choices: ["30 ml", "40 ml", "50 ml", "60 ml"] },
      { item: "Đá", amount: "200 gram", choices: ["150 gram", "200 gram", "250 gram", "300 gram"] }
    ],
    note: "Ép chanh dây 2-3 lần cho hết cốt. Trình bày: Ly trà - nước ép + ống hút đen phi 6."
  },
  {
    id: 10,
    name: "Nước ép chanh dây size L",
    category: "Trà & Nước ép",
    ingredients: [
      { item: "Nước cốt chanh dây", amount: "60 ml", choices: ["40 ml", "50 ml", "60 ml", "80 ml"] },
      { item: "Nước lọc", amount: "110 ml", choices: ["70 ml", "90 ml", "110 ml", "130 ml"] },
      { item: "Đường nước", amount: "60 ml", choices: ["40 ml", "50 ml", "60 ml", "80 ml"] },
      { item: "Đá", amount: "300 gram", choices: ["200 gram", "250 gram", "300 gram", "350 gram"] }
    ],
    note: "Trình bày: Ly giấy L + ống hút đen phi 6."
  },
  {
    id: 11,
    name: "Ca cao sữa nóng (M)",
    category: "Cà phê & Cacao",
    ingredients: [
      { item: "Bột cacao", amount: "20 gram", choices: ["15 gram", "20 gram", "25 gram", "30 gram"] },
      { item: "Sữa đặc", amount: "40 ml", choices: ["20 ml", "30 ml", "40 ml", "60 ml"] },
      { item: "Nước sôi", amount: "150 ml", choices: ["100 ml", "150 ml", "180 ml", "220 ml"] }
    ],
    note: "Size L: 30g cacao, 60ml sữa đặc, 220ml nước sôi. Trình bày M: Tách sứ trắng + dĩa tròn + muỗng inox nhỏ."
  },
  {
    id: 12,
    name: "Cà phê sữa đá - pha phin (M)",
    category: "Cà phê & Cacao",
    ingredients: [
      { item: "Cà phê bột (hạt)", amount: "20 gram", choices: ["15 gram", "20 gram", "25 gram", "30 gram"] },
      { item: "Sữa đặc", amount: "20 ml", choices: ["15 ml", "20 ml", "30 ml", "40 ml"] },
      { item: "Nước sôi (ủ / chiết)", amount: "20 ml + 100 ml", choices: ["20 ml + 80 ml", "20 ml + 100 ml", "30 ml + 100 ml", "40 ml + 120 ml"] },
      { item: "Đá", amount: "200 gram", choices: ["150 gram", "200 gram", "250 gram", "300 gram"] }
    ],
    note: "Size L: 30g cà phê (1.5 phin), 30ml sữa đặc, 300g đá, ly giấy L."
  },
  {
    id: 13,
    name: "Sinh tố bơ",
    category: "Sinh tố & Kem",
    ingredients: [
      { item: "Thịt bơ đã sơ chế", amount: "80 gram", choices: ["60 gram", "80 gram", "100 gram", "130 gram"] },
      { item: "Sữa đặc", amount: "40 ml", choices: ["20 ml", "30 ml", "40 ml", "50 ml"] },
      { item: "Sữa tươi", amount: "40 ml", choices: ["20 ml", "30 ml", "40 ml", "50 ml"] },
      { item: "Nước đường", amount: "20 ml", choices: ["10 ml", "15 ml", "20 ml", "30 ml"] },
      { item: "Đá", amount: "200 gram", choices: ["150 gram", "200 gram", "250 gram", "300 gram"] }
    ],
    note: "Xay mịn. Trình bày: Ly sinh tố + muỗng nhựa đen + ống hút đen phi 8."
  },
  {
    id: 14,
    name: "Machiato sản xuất (mẻ 500ml)",
    category: "Sinh tố & Kem",
    ingredients: [
      { item: "Kem sữa Rich", amount: "400 ml", choices: ["300 ml", "350 ml", "400 ml", "500 ml"] },
      { item: "Sữa đặc", amount: "50 ml", choices: ["30 ml", "40 ml", "50 ml", "60 ml"] },
      { item: "Bột sữa", amount: "40 gram", choices: ["30 gram", "40 gram", "50 gram", "60 gram"] },
      { item: "Muối", amount: "4 gram", choices: ["2 gram", "3 gram", "4 gram", "5 gram"] }
    ],
    note: "Xay sệt, để tủ mát 30 phút trước khi dùng. HSD: 48 giờ trong tủ mát."
  }
];

// ===== TRẠNG THÁI TRÒ CHƠI =====
let totalScore = 0;
let streak = 0;
let currentOrder = null;
let currentQuizAnswer = null;
let fcFiltered = [...RECIPES];
let fcIndex = 0;

// ===== HIỆU ỨNG ÂM THANH (WEB AUDIO API) =====
function playSound(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "correct") {
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.setValueAtTime(175, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    }
  } catch (e) {
    // Bỏ qua nếu trình duyệt chặn audio tự động
  }
}

function updateScore(isCorrect, points = 10) {
  if (isCorrect) {
    totalScore += points;
    streak += 1;
    playSound("correct");
  } else {
    streak = 0;
    playSound("wrong");
  }
  document.getElementById("total-score").textContent = totalScore;
  document.getElementById("streak-count").textContent = `${streak} 🔥`;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ===== CHUYỂN TAB =====
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".mode-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`mode-${btn.dataset.mode}`).classList.add("active");
  });
});

// ===== CHẾ ĐỘ 1: PHA CHẾ THEO ĐƠN =====
function loadNewOrder() {
  currentOrder = pickRandom(RECIPES);
  document.getElementById("order-category").textContent = currentOrder.category;
  document.getElementById("order-title").textContent = currentOrder.name;

  const container = document.getElementById("order-ingredients");
  container.innerHTML = "";

  currentOrder.ingredients.forEach((ing, idx) => {
    const row = document.createElement("div");
    row.className = "ing-row";
    row.id = `order-row-${idx}`;

    const label = document.createElement("label");
    label.textContent = ing.item;

    const select = document.createElement("select");
    select.id = `order-select-${idx}`;
    const defaultOpt = document.createElement("option");
    defaultOpt.value = "";
    defaultOpt.textContent = "-- Chọn định lượng --";
    select.appendChild(defaultOpt);

    ing.choices.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      select.appendChild(opt);
    });

    row.appendChild(label);
    row.appendChild(select);
    container.appendChild(row);
  });

  const resultBox = document.getElementById("order-result");
  resultBox.className = "result-box hidden";
  resultBox.innerHTML = "";
}

document.getElementById("btn-next-order").addEventListener("click", loadNewOrder);

document.getElementById("btn-check-order").addEventListener("click", () => {
  if (!currentOrder) return;
  let correctCount = 0;
  let details = [];

  currentOrder.ingredients.forEach((ing, idx) => {
    const row = document.getElementById(`order-row-${idx}`);
    const select = document.getElementById(`order-select-${idx}`);
    row.classList.remove("correct", "wrong");

    if (select.value === ing.amount) {
      row.classList.add("correct");
      correctCount++;
    } else {
      row.classList.add("wrong");
      details.push(`${ing.item}: <strong>${ing.amount}</strong>`);
    }
  });

  const total = currentOrder.ingredients.length;
  const resultBox = document.getElementById("order-result");
  resultBox.classList.remove("hidden", "success", "error");

  if (correctCount === total) {
    updateScore(true, 20);
    resultBox.classList.add("success");
    resultBox.innerHTML = `<strong>Chuẩn Barista! (${correctCount}/${total})</strong> +20 điểm<br><small>${currentOrder.note}</small>`;
  } else {
    updateScore(false);
    resultBox.classList.add("error");
    resultBox.innerHTML = `<strong>Đúng ${correctCount}/${total} nguyên liệu.</strong><br>Cần sửa lại: ${details.join(" • ")}<br><small>${currentOrder.note}</small>`;
  }
});

// ===== CHẾ ĐỘ 2: TRẮC NGHIỆM NHANH =====
function loadNewQuiz() {
  const recipe = pickRandom(RECIPES);
  const ing = pickRandom(recipe.ingredients);
  currentQuizAnswer = ing.amount;

  document.getElementById("quiz-question").textContent =
    `Món "${recipe.name}" cần bao nhiêu "${ing.item}"?`;

  const optionsDiv = document.getElementById("quiz-options");
  optionsDiv.innerHTML = "";

  const shuffled = [...ing.choices].sort(() => Math.random() - 0.5);
  shuffled.forEach((choice) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt-btn";
    btn.textContent = choice;
    btn.addEventListener("click", () => handleQuizAnswer(btn, choice, recipe));
    optionsDiv.appendChild(btn);
  });

  document.getElementById("quiz-feedback").className = "result-box hidden";
  document.getElementById("btn-next-quiz").classList.add("hidden");
}

function handleQuizAnswer(clickedBtn, choice, recipe) {
  const allBtns = document.querySelectorAll(".quiz-opt-btn");
  allBtns.forEach((b) => {
    b.disabled = true;
    if (b.textContent === currentQuizAnswer) {
      b.classList.add("correct");
    }
  });

  const feedback = document.getElementById("quiz-feedback");
  feedback.classList.remove("hidden", "success", "error");

  if (choice === currentQuizAnswer) {
    updateScore(true, 10);
    feedback.classList.add("success");
    feedback.innerHTML = `<strong>Chính xác! +10 điểm.</strong><br><small>${recipe.note}</small>`;
  } else {
    clickedBtn.classList.add("wrong");
    updateScore(false);
    feedback.classList.add("error");
    feedback.innerHTML = `<strong>Chưa đúng!</strong> Đáp án chuẩn là <strong>${currentQuizAnswer}</strong>.<br><small>${recipe.note}</small>`;
  }

  document.getElementById("btn-next-quiz").classList.remove("hidden");
}

document.getElementById("btn-next-quiz").addEventListener("click", loadNewQuiz);

// ===== CHẾ ĐỘ 3: THẺ GHI NHỚ (FLASHCARDS) =====
function renderFlashcard() {
  const card = document.getElementById("flashcard");
  card.classList.remove("flipped");

  if (fcFiltered.length === 0) return;
  const r = fcFiltered[fcIndex];

  document.getElementById("fc-counter").textContent = `${fcIndex + 1} / ${fcFiltered.length}`;
  document.getElementById("fc-category").textContent = r.category;
  document.getElementById("fc-title").textContent = r.name;
  document.getElementById("fc-back-title").textContent = r.name;
  document.getElementById("fc-note").textContent = r.note;

  const ul = document.getElementById("fc-ingredients");
  ul.innerHTML = r.ingredients.map((i) => `<li><strong>${i.item}:</strong> ${i.amount}</li>`).join("");
}

document.getElementById("flashcard").addEventListener("click", () => {
  document.getElementById("flashcard").classList.toggle("flipped");
});

document.getElementById("btn-fc-flip").addEventListener("click", () => {
  document.getElementById("flashcard").classList.toggle("flipped");
});

document.getElementById("btn-fc-prev").addEventListener("click", () => {
  fcIndex = (fcIndex - 1 + fcFiltered.length) % fcFiltered.length;
  renderFlashcard();
});

document.getElementById("btn-fc-next").addEventListener("click", () => {
  fcIndex = (fcIndex + 1) % fcFiltered.length;
  renderFlashcard();
});

document.getElementById("fc-category-filter").addEventListener("change", (e) => {
  const val = e.target.value;
  fcFiltered = val === "all" ? [...RECIPES] : RECIPES.filter((r) => r.category === val);
  fcIndex = 0;
  renderFlashcard();
});

// ===== CHẾ ĐỘ 4: SỔ TAY CÔNG THỨC =====
function renderBook() {
  const query = document.getElementById("book-search").value.toLowerCase().trim();
  const cat = document.getElementById("book-category").value;

  const filtered = RECIPES.filter((r) => {
    const matchCat = cat === "all" || r.category === cat;
    const matchText =
      r.name.toLowerCase().includes(query) ||
      r.ingredients.some((i) => i.item.toLowerCase().includes(query));
    return matchCat && matchText;
  });

  const grid = document.getElementById("book-grid");
  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color: var(--muted);">Không tìm thấy món nào phù hợp.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (r) => `
      <div class="book-card">
        <span class="badge">${r.category}</span>
        <h3>${r.name}</h3>
        <ul>
          ${r.ingredients.map((i) => `<li><strong>${i.item}:</strong> ${i.amount}</li>`).join("")}
        </ul>
        <p class="note">${r.note}</p>
      </div>
    `
    )
    .join("");
}

document.getElementById("book-search").addEventListener("input", renderBook);
document.getElementById("book-category").addEventListener("change", renderBook);

// ===== KHỞI TẠO =====
loadNewOrder();
loadNewQuiz();
renderFlashcard();
renderBook();

const rawCards = [
  { en: "Let's grab snacks before the movie starts.", id: "Ayo beli camilan sebelum filmnya mulai.", difficulty: "easy", theme: "hangout" },
  { en: "My phone battery is almost dead.", id: "Baterai ponselku hampir habis.", difficulty: "easy", theme: "daily" },
  { en: "We should leave before the rain gets worse.", id: "Kita harus berangkat sebelum hujannya makin deras.", difficulty: "easy", theme: "travel" },
  { en: "Can you save me a seat near the window?", id: "Bisa tolong simpan kursi untukku dekat jendela?", difficulty: "easy", theme: "hangout" },
  { en: "This iced tea tastes surprisingly good.", id: "Es teh ini rasanya enak juga ternyata.", difficulty: "easy", theme: "hangout" },
  { en: "I almost forgot to bring my charger.", id: "Aku hampir lupa bawa charger.", difficulty: "easy", theme: "daily" },
  { en: "Your playlist makes the trip feel shorter.", id: "Playlist kamu bikin perjalanan terasa lebih singkat.", difficulty: "easy", theme: "travel" },
  { en: "The room feels colder after sunset.", id: "Ruangan ini terasa lebih dingin setelah matahari terbenam.", difficulty: "easy", theme: "daily" },
  { en: "Please remind me to reply to that message.", id: "Tolong ingatkan aku untuk membalas pesan itu.", difficulty: "easy", theme: "daily" },
  { en: "I need a quiet corner to finish this task.", id: "Aku butuh sudut yang tenang untuk menyelesaikan tugas ini.", difficulty: "easy", theme: "work" },
  { en: "Our table is next to the tiny bookshelf.", id: "Meja kita ada di sebelah rak buku kecil itu.", difficulty: "easy", theme: "hangout" },
  { en: "This notebook is already full of doodles.", id: "Buku catatan ini sudah penuh coretan lucu.", difficulty: "easy", theme: "work" },

  { en: "The meeting lasted longer than the presentation itself.", id: "Rapatnya berlangsung lebih lama daripada presentasinya sendiri.", difficulty: "medium", theme: "work" },
  { en: "She whispered the answer like it was a secret mission.", id: "Dia membisikkan jawabannya seperti sedang menjalankan misi rahasia.", difficulty: "medium", theme: "hangout" },
  { en: "This shortcut looks faster, but it feels a little suspicious.", id: "Jalan pintas ini terlihat lebih cepat, tapi terasa agak mencurigakan.", difficulty: "medium", theme: "travel" },
  { en: "My coffee was cold, yet I still finished it.", id: "Kopiku sudah dingin, tapi tetap aku habiskan.", difficulty: "medium", theme: "daily" },
  { en: "We chose the balcony seats because the breeze felt nicer there.", id: "Kami memilih kursi balkon karena anginnya terasa lebih enak di sana.", difficulty: "medium", theme: "hangout" },
  { en: "He packed three jackets for a trip that only lasts one night.", id: "Dia membawa tiga jaket untuk perjalanan yang cuma semalam.", difficulty: "medium", theme: "travel" },
  { en: "I reread the message twice because the tone felt unclear.", id: "Aku membaca ulang pesannya dua kali karena nadanya terasa kurang jelas.", difficulty: "medium", theme: "daily" },
  { en: "The whiteboard is crowded with arrows, colors, and last-minute ideas.", id: "Papan tulis itu penuh panah, warna, dan ide dadakan.", difficulty: "medium", theme: "work" },
  { en: "We laughed because the waiter remembered our strange order.", id: "Kami tertawa karena pelayannya ingat pesanan aneh kami.", difficulty: "medium", theme: "hangout" },
  { en: "She tied her hair up and suddenly looked ready to lead the team.", id: "Dia mengikat rambutnya lalu tiba-tiba terlihat siap memimpin tim.", difficulty: "medium", theme: "work" },
  { en: "The music in this place makes ordinary conversations feel cinematic.", id: "Musik di tempat ini membuat obrolan biasa terasa sinematik.", difficulty: "medium", theme: "hangout" },
  { en: "That moment was awkward in real time, but hilarious a few hours later.", id: "Momen itu canggung saat terjadi, tetapi jadi lucu beberapa jam kemudian.", difficulty: "medium", theme: "daily" },

  { en: "The itinerary looked neat on paper, but real life kept rearranging it.", id: "Rencana perjalanannya terlihat rapi di atas kertas, tapi kenyataannya terus berubah.", difficulty: "hard", theme: "travel" },
  { en: "She answered calmly, even when the room was quietly waiting for her to panic.", id: "Dia menjawab dengan tenang, bahkan saat ruangan itu diam-diam menunggu dia panik.", difficulty: "hard", theme: "work" },
  { en: "Our jokes got better the moment we stopped trying too hard.", id: "Candaan kami justru jadi lebih bagus saat kami berhenti berusaha terlalu keras.", difficulty: "hard", theme: "hangout" },
  { en: "I like places that feel unfinished, as if new stories can still move in.", id: "Aku suka tempat yang terasa belum selesai, seolah-olah cerita baru masih bisa datang dan tinggal.", difficulty: "hard", theme: "travel" },
  { en: "The presentation was polished, but the spontaneous discussion afterward was more memorable.", id: "Presentasinya rapi, tapi diskusi spontan setelahnya lebih membekas.", difficulty: "hard", theme: "work" },
  { en: "This conversation feels light, yet it keeps revealing important things about us.", id: "Obrolan ini terasa ringan, tetapi terus membuka hal-hal penting tentang kami.", difficulty: "hard", theme: "hangout" },
  { en: "The train arrived with perfect timing, right after we started doubting the schedule.", id: "Kereta itu datang dengan timing sempurna, tepat setelah kami mulai meragukan jadwalnya.", difficulty: "hard", theme: "travel" },
  { en: "I wanted a simple evening, but somehow it turned into a story worth retelling.", id: "Aku cuma ingin malam yang sederhana, tapi entah bagaimana malah jadi cerita yang layak diulang.", difficulty: "hard", theme: "hangout" },
  { en: "His explanation sounded convincing until the details started disagreeing with each other.", id: "Penjelasannya terdengar meyakinkan sampai detail-detailnya mulai saling bertentangan.", difficulty: "hard", theme: "work" },
  { en: "The best part of the trip was the detour we almost decided to skip.", id: "Bagian terbaik dari perjalanan itu justru jalan memutar yang hampir kami lewatkan.", difficulty: "hard", theme: "travel" },
  { en: "I rewrote the sentence three times before it finally sounded honest.", id: "Aku menulis ulang kalimat itu tiga kali sebelum akhirnya terdengar jujur.", difficulty: "hard", theme: "work" },
  { en: "We picked the longest route home because the night still felt unfinished.", id: "Kami memilih jalan pulang yang paling panjang karena malamnya masih terasa belum selesai.", difficulty: "hard", theme: "hangout" }
];

const STORAGE_KEYS = {
  bestScore: "flipmate-best-score",
  teamAName: "flipmate-team-a-name",
  teamBName: "flipmate-team-b-name"
};

const state = {
  deck: [],
  history: [],
  currentRound: 0,
  totalRounds: 0,
  currentCard: null,
  answerVisible: false,
  timerLeft: 30,
  timerId: null,
  scores: {
    teamA: { points: 0, correct: 0, streak: 0 },
    teamB: { points: 0, correct: 0, streak: 0 }
  }
};

const elements = {
  difficultySelect: document.querySelector("#difficultySelect"),
  lengthSelect: document.querySelector("#lengthSelect"),
  directionSelect: document.querySelector("#directionSelect"),
  roundCountInput: document.querySelector("#roundCountInput"),
  timerSelect: document.querySelector("#timerSelect"),
  themeSelect: document.querySelector("#themeSelect"),
  newGameBtn: document.querySelector("#newGameBtn"),
  bestScoreBadge: document.querySelector("#bestScoreBadge"),
  teamAName: document.querySelector("#teamAName"),
  teamBName: document.querySelector("#teamBName"),
  teamAScore: document.querySelector("#teamAScore"),
  teamBScore: document.querySelector("#teamBScore"),
  teamAStats: document.querySelector("#teamAStats"),
  teamBStats: document.querySelector("#teamBStats"),
  roundBadge: document.querySelector("#roundBadge"),
  timerBadge: document.querySelector("#timerBadge"),
  gameCard: document.querySelector("#gameCard"),
  cardTheme: document.querySelector("#cardTheme"),
  cardDifficulty: document.querySelector("#cardDifficulty"),
  cardDirection: document.querySelector("#cardDirection"),
  cardPrompt: document.querySelector("#cardPrompt"),
  cardHint: document.querySelector("#cardHint"),
  cardAnswer: document.querySelector("#cardAnswer"),
  revealBtn: document.querySelector("#revealBtn"),
  teamABtn: document.querySelector("#teamABtn"),
  teamBBtn: document.querySelector("#teamBBtn"),
  skipBtn: document.querySelector("#skipBtn"),
  historyList: document.querySelector("#historyList"),
  resetScoreBtn: document.querySelector("#resetScoreBtn")
};

const cards = rawCards.map((card, index) => ({
  ...card,
  uid: index + 1,
  length: detectLength(card)
}));

function detectLength(card) {
  const averageLength = (card.en.length + card.id.length) / 2;
  if (averageLength < 40) return "short";
  if (averageLength < 78) return "medium";
  return "long";
}

function shuffle(list) {
  const cloned = [...list];
  for (let index = cloned.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [cloned[index], cloned[swapIndex]] = [cloned[swapIndex], cloned[index]];
  }
  return cloned;
}

function getTeamName(teamKey) {
  const fallback = teamKey === "teamA" ? "Tim A" : "Tim B";
  return (teamKey === "teamA" ? elements.teamAName.value : elements.teamBName.value).trim() || fallback;
}

function getDifficultyPoints(level) {
  if (level === "easy") return 1;
  if (level === "medium") return 2;
  return 3;
}

function getDifficultyLabel(level) {
  return `Difficulty ${level.charAt(0).toUpperCase()}${level.slice(1)}`;
}

function getLengthLabel(level) {
  return level === "short" ? "Pendek" : level === "medium" ? "Sedang" : "Panjang";
}

function getDirectionLabel(direction) {
  return direction === "en-to-id"
    ? "Tebak artinya ke Bahasa Indonesia"
    : "Tebak artinya ke Bahasa Inggris";
}

function getThemeLabel(theme) {
  const labels = {
    mixed: "Tema campur",
    hangout: "Tema nongkrong",
    daily: "Tema sehari-hari",
    travel: "Tema jalan-jalan",
    work: "Tema sekolah & kerja"
  };
  return labels[theme] || "Tema campur";
}

function loadSavedNames() {
  const savedA = localStorage.getItem(STORAGE_KEYS.teamAName);
  const savedB = localStorage.getItem(STORAGE_KEYS.teamBName);
  if (savedA) elements.teamAName.value = savedA;
  if (savedB) elements.teamBName.value = savedB;
}

function saveNames() {
  localStorage.setItem(STORAGE_KEYS.teamAName, getTeamName("teamA"));
  localStorage.setItem(STORAGE_KEYS.teamBName, getTeamName("teamB"));
  updateTeamButtons();
  renderScoreboard();
}

function updateTeamButtons() {
  elements.teamABtn.textContent = `Poin ${getTeamName("teamA")}`;
  elements.teamBBtn.textContent = `Poin ${getTeamName("teamB")}`;
}

function getBestScore() {
  return Number(localStorage.getItem(STORAGE_KEYS.bestScore) || 0);
}

function updateBestScore() {
  const sessionBest = Math.max(state.scores.teamA.points, state.scores.teamB.points);
  if (sessionBest > getBestScore()) {
    localStorage.setItem(STORAGE_KEYS.bestScore, String(sessionBest));
  }
  elements.bestScoreBadge.textContent = `Best session: ${getBestScore()}`;
}

function renderScoreboard() {
  elements.teamAScore.textContent = state.scores.teamA.points;
  elements.teamBScore.textContent = state.scores.teamB.points;
  elements.teamAStats.textContent = state.scores.teamA.correct
    ? `${getTeamName("teamA")} benar ${state.scores.teamA.correct} kali, streak ${state.scores.teamA.streak}`
    : "Belum ada poin";
  elements.teamBStats.textContent = state.scores.teamB.correct
    ? `${getTeamName("teamB")} benar ${state.scores.teamB.correct} kali, streak ${state.scores.teamB.streak}`
    : "Belum ada poin";
}

function resetBoardView() {
  elements.gameCard.classList.add("idle");
  elements.roundBadge.textContent = "Ronde 0 / 0";
  elements.timerBadge.textContent = `${elements.timerSelect.value} detik`;
  elements.cardTheme.textContent = "Tema campur";
  elements.cardDifficulty.textContent = "Difficulty";
  elements.cardDirection.textContent = "Pilih mode lalu mulai game baru untuk membuka kartu pertama.";
  elements.cardPrompt.textContent = "Siap main?";
  elements.cardHint.textContent = "Arah bahasa akan muncul acak, lalu jawaban bisa dibuka setelah temanmu menebak.";
  elements.cardAnswer.textContent = 'Tekan "Tampilkan Jawaban"';
  elements.cardAnswer.classList.add("hidden-answer");
  elements.revealBtn.disabled = true;
  elements.teamABtn.disabled = true;
  elements.teamBBtn.disabled = true;
  elements.skipBtn.disabled = true;
}

function renderHistory() {
  if (!state.history.length) {
    elements.historyList.innerHTML = '<p class="empty-state">Riwayat ronde akan muncul di sini.</p>';
    return;
  }

  elements.historyList.innerHTML = state.history
    .map(
      (item) => `
        <article class="history-item">
          <p><strong>Ronde ${item.round}</strong> - ${item.result}</p>
          <p>${item.direction}</p>
          <p>"${item.prompt}"</p>
          <small>Jawaban: ${item.answer}</small>
        </article>
      `
    )
    .join("");
}

function resetGameState() {
  stopTimer();
  state.deck = [];
  state.history = [];
  state.currentRound = 0;
  state.totalRounds = 0;
  state.currentCard = null;
  state.answerVisible = false;
  state.scores.teamA = { points: 0, correct: 0, streak: 0 };
  state.scores.teamB = { points: 0, correct: 0, streak: 0 };
  renderScoreboard();
  renderHistory();
  updateBestScore();
  resetBoardView();
}

function buildDeck() {
  const difficulty = elements.difficultySelect.value;
  const length = elements.lengthSelect.value;
  const theme = elements.themeSelect.value;
  const requestedRounds = Number(elements.roundCountInput.value);

  const pool = cards.filter((card) => {
    const difficultyMatch = difficulty === "all" || card.difficulty === difficulty;
    const lengthMatch = length === "all" || card.length === length;
    const themeMatch = theme === "mixed" || card.theme === theme;
    return difficultyMatch && lengthMatch && themeMatch;
  });

  const totalRounds = Math.min(Math.max(requestedRounds, 5), 30, pool.length);
  return { deck: shuffle(pool).slice(0, totalRounds), totalRounds };
}

function resolveDirection() {
  return elements.directionSelect.value === "random"
    ? (Math.random() > 0.5 ? "en-to-id" : "id-to-en")
    : elements.directionSelect.value;
}

function updateTimerBadge() {
  elements.timerBadge.textContent = `${state.timerLeft} detik`;
}

function stopTimer() {
  if (state.timerId) {
    window.clearInterval(state.timerId);
    state.timerId = null;
  }
}

function startTimer() {
  stopTimer();
  state.timerLeft = Number(elements.timerSelect.value);
  updateTimerBadge();
  state.timerId = window.setInterval(() => {
    state.timerLeft -= 1;
    updateTimerBadge();
    if (state.timerLeft <= 0) {
      stopTimer();
      revealAnswer(true);
    }
  }, 1000);
}

function presentCard() {
  if (state.currentRound >= state.totalRounds || !state.deck.length) {
    finishGame();
    return;
  }

  state.currentCard = state.deck.shift();
  state.currentRound += 1;
  state.answerVisible = false;

  const direction = resolveDirection();
  state.currentCard.direction = direction;
  state.currentCard.prompt = direction === "en-to-id" ? state.currentCard.en : state.currentCard.id;
  state.currentCard.answer = direction === "en-to-id" ? state.currentCard.id : state.currentCard.en;

  elements.gameCard.classList.remove("idle");
  elements.roundBadge.textContent = `Ronde ${state.currentRound} / ${state.totalRounds}`;
  elements.cardTheme.textContent = `${getThemeLabel(state.currentCard.theme)} - ${getLengthLabel(state.currentCard.length)}`;
  elements.cardDifficulty.textContent = `${getDifficultyLabel(state.currentCard.difficulty)} - +${getDifficultyPoints(state.currentCard.difficulty)} poin`;
  elements.cardDirection.textContent = getDirectionLabel(direction);
  elements.cardPrompt.textContent = state.currentCard.prompt;
  elements.cardHint.textContent = "Biarkan temanmu menebak dulu, lalu buka jawaban untuk verifikasi.";
  elements.cardAnswer.textContent = 'Tekan "Tampilkan Jawaban"';
  elements.cardAnswer.classList.add("hidden-answer");

  elements.revealBtn.disabled = false;
  elements.teamABtn.disabled = true;
  elements.teamBBtn.disabled = true;
  elements.skipBtn.disabled = false;

  startTimer();
}

function revealAnswer(fromTimer = false) {
  if (!state.currentCard || state.answerVisible) return;
  stopTimer();
  state.answerVisible = true;
  elements.cardAnswer.textContent = state.currentCard.answer;
  elements.cardAnswer.classList.remove("hidden-answer");
  elements.cardHint.textContent = fromTimer
    ? "Waktu habis. Kalau ada yang tetap berhasil, pilih timnya."
    : "Jawaban sudah terbuka. Pilih tim yang berhasil menebak.";
  elements.revealBtn.disabled = true;
  elements.teamABtn.disabled = false;
  elements.teamBBtn.disabled = false;
}

function addHistory(result) {
  state.history.unshift({
    round: state.currentRound,
    result,
    direction: getDirectionLabel(state.currentCard.direction),
    prompt: state.currentCard.prompt,
    answer: state.currentCard.answer
  });
  renderHistory();
}

function awardPoint(teamKey) {
  if (!state.currentCard || !state.answerVisible) return;
  const otherKey = teamKey === "teamA" ? "teamB" : "teamA";
  const earned = getDifficultyPoints(state.currentCard.difficulty);
  state.scores[teamKey].points += earned;
  state.scores[teamKey].correct += 1;
  state.scores[teamKey].streak += 1;
  state.scores[otherKey].streak = 0;
  renderScoreboard();
  updateBestScore();
  addHistory(`${getTeamName(teamKey)} +${earned}`);
  presentCard();
}

function skipRound() {
  if (!state.currentCard) return;
  stopTimer();
  if (!state.answerVisible) {
    elements.cardAnswer.textContent = state.currentCard.answer;
    elements.cardAnswer.classList.remove("hidden-answer");
  }
  state.scores.teamA.streak = 0;
  state.scores.teamB.streak = 0;
  renderScoreboard();
  addHistory("Dilewati");
  presentCard();
}

function finishGame() {
  stopTimer();
  const teamAName = getTeamName("teamA");
  const teamBName = getTeamName("teamB");
  const teamAWin = state.scores.teamA.points > state.scores.teamB.points;
  const teamBWin = state.scores.teamB.points > state.scores.teamA.points;
  const message = teamAWin
    ? `${teamAName} menang dengan ${state.scores.teamA.points} poin.`
    : teamBWin
      ? `${teamBName} menang dengan ${state.scores.teamB.points} poin.`
      : "Skornya seri. Cocok untuk tie-break tambahan.";

  elements.roundBadge.textContent = `Ronde ${state.totalRounds} / ${state.totalRounds}`;
  elements.cardTheme.textContent = "Game selesai";
  elements.cardDifficulty.textContent = "Siap ronde baru";
  elements.cardDirection.textContent = "Sesi selesai";
  elements.cardPrompt.textContent = "Permainan selesai";
  elements.cardHint.textContent = message;
  elements.cardAnswer.textContent = 'Tekan "Mulai Game Baru" untuk deck acak berikutnya.';
  elements.cardAnswer.classList.remove("hidden-answer");
  elements.revealBtn.disabled = true;
  elements.teamABtn.disabled = true;
  elements.teamBBtn.disabled = true;
  elements.skipBtn.disabled = true;
}

function startNewGame() {
  const { deck, totalRounds } = buildDeck();
  resetGameState();

  if (!deck.length) {
    elements.cardTheme.textContent = "Filter kosong";
    elements.cardDifficulty.textContent = "Tidak ada kartu";
    elements.cardDirection.textContent = "Ubah difficulty, tema, atau panjang teks.";
    elements.cardPrompt.textContent = "Belum ada kombinasi yang cocok";
    elements.cardHint.textContent = "Gunakan opsi campur semua kalau ingin deck paling aman.";
    elements.cardAnswer.textContent = "Kombinasi filter sekarang belum punya kartu.";
    elements.cardAnswer.classList.remove("hidden-answer");
    return;
  }

  state.deck = deck;
  state.totalRounds = totalRounds;
  presentCard();
}

function bindEvents() {
  elements.newGameBtn.addEventListener("click", startNewGame);
  elements.revealBtn.addEventListener("click", () => revealAnswer(false));
  elements.teamABtn.addEventListener("click", () => awardPoint("teamA"));
  elements.teamBBtn.addEventListener("click", () => awardPoint("teamB"));
  elements.skipBtn.addEventListener("click", skipRound);
  elements.resetScoreBtn.addEventListener("click", resetGameState);
  elements.teamAName.addEventListener("input", saveNames);
  elements.teamBName.addEventListener("input", saveNames);
  elements.timerSelect.addEventListener("change", () => {
    if (!state.currentCard || state.answerVisible) {
      elements.timerBadge.textContent = `${elements.timerSelect.value} detik`;
    }
  });
}

function init() {
  loadSavedNames();
  bindEvents();
  updateTeamButtons();
  renderScoreboard();
  renderHistory();
  updateBestScore();
  resetBoardView();
}

init();

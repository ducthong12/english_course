const gameSentences = () => {
  const all = window.units[level].map((row) => row[4]);
  return shuffled([...new Set(all)])
    .filter((s) => s.split(/ +/).length >= 4 && s.split(/ +/).length <= 14)
    .slice(0, 8);
};
function openPracticeGames() {
  studyShell("Trò chơi ôn từ");
  content.innerHTML =
    '<p>Chọn một cách luyện. Mỗi lượt có 8 câu, có thể chơi lại với bộ câu mới.</p><button class="libItem" id="spellGame"><strong>Nghe và viết từ</strong>Nghe phát âm rồi tự gõ từ tiếng Anh.</button><button class="libItem" id="meaningGame"><strong>Nhìn nghĩa chọn từ</strong>Chọn từ khớp với nghĩa tiếng Việt.</button><button class="libItem" id="sentenceGame"><strong>Xếp câu</strong>Chạm các mảnh từ để tạo lại câu mẫu.</button>';
  $("#spellGame").onclick = () => wordGame("spell");
  $("#meaningGame").onclick = () => wordGame("meaning");
  $("#sentenceGame").onclick = () => sentenceGame();
}
function wordGame(mode, practiceDeck) {
  const band =
    { Kids3: "A1", Kids6: "A1", Office: "B1", IELTS: "B2" }[level] || level;
  const pool = window.lexicon.filter(
    (w) => w[2] === band && !w[0].includes(" "),
  );
  const deck = practiceDeck || shuffled(pool).slice(0, 8);
  const title = {
    spell: "Nghe và viết từ",
    meaning: "Nhìn nghĩa chọn từ",
    recall: "Tự viết từ trong sổ tay",
  }[mode];
  let index = 0,
    score = 0,
    wrong = [];
  function draw() {
    if (index === deck.length) {
      finishGame(
        score,
        deck.length,
        wrong.map((w) => w[0] + " · " + w[1]),
        () => wordGame(mode, shuffled(wrong)),
        mode === "recall" ? openNotebook : openPracticeGames,
      );
      return;
    }
    const w = deck[index],
      options =
        mode === "meaning"
          ? shuffled([
              w,
              ...shuffled(
                pool.filter((x) => x[0] !== w[0] && x[1] !== w[1]),
              ).slice(0, 2),
            ])
          : [];
    studyShell(title);
    content.innerHTML =
      "<small>Câu " +
      (index + 1) +
      " / " +
      deck.length +
      " · " +
      (mode === "recall" ? "Sổ tay cá nhân" : band) +
      "</small>" +
      (mode !== "meaning"
        ? (mode === "spell"
            ? '<button class="primary" id="gameHear">▶ Nghe từ</button>'
            : '<h3 class="recallPrompt">' + escapeHTML(w[1]) + "</h3>") +
          '<form id="spellForm"><label class="field">Từ hoặc cụm từ tiếng Anh<input id="spellInput" required autocomplete="off" autocapitalize="none" spellcheck="false"></label><button class="secondary">Kiểm tra</button></form>'
        : "<h3>" +
          escapeHTML(w[1]) +
          "</h3>" +
          choices(options.map((x) => x[0]))) +
      '<p id="gameResult" role="status"></p>';
    let checked = false;
    function answer(ok) {
      if (checked) return;
      checked = true;
      if (ok) score++;
      else wrong.push(w);
      content
        .querySelectorAll("#spellForm input, #spellForm button, [data-answer]")
        .forEach((el) => (el.disabled = true));
      $("#gameResult").textContent =
        (ok ? "Đúng rồi. " : "Lần sau thử lại nhé. ") + w[0] + " · " + w[1];
      const b = document.createElement("button");
      b.className = "primary";
      b.textContent = index + 1 === deck.length ? "Xem kết quả" : "Tiếp theo";
      b.onclick = () => {
        index++;
        draw();
      };
      content.append(b);
      b.focus();
    }
    if (mode !== "meaning") {
      if (mode === "spell") $("#gameHear").onclick = () => speak(w[0]);
      $("#spellForm").onsubmit = (e) => {
        e.preventDefault();
        answer(
          normalizedAnswer($("#spellInput").value) === normalizedAnswer(w[0]),
        );
      };
    } else
      content
        .querySelectorAll("[data-answer]")
        .forEach(
          (b) =>
            (b.onclick = () => answer(options[Number(b.dataset.answer)] === w)),
        );
  }
  draw();
}
function sentenceGame(deck = gameSentences()) {
  let index = 0,
    score = 0,
    wrong = [];
  function draw() {
    if (index === deck.length) {
      finishGame(
        score,
        deck.length,
        wrong,
        () => sentenceGame(shuffled(wrong)),
        openPracticeGames,
      );
      return;
    }
    const target = deck[index],
      tokens = target.split(/ +/),
      pieces = shuffled(tokens.map((word, id) => ({ word, id })));
    let selected = [],
      checked = false;
    studyShell("Xếp câu");
    content.innerHTML =
      "<small>Câu " +
      (index + 1) +
      " / " +
      deck.length +
      '</small><button class="secondary" id="sentenceHear">▶ Nghe câu mẫu</button><p>Chạm từng từ để xếp câu. Chạm từ đã chọn để trả lại.</p><div id="builtSentence" class="wordTiles"></div><div id="sentencePieces" class="wordTiles"></div><button class="primary" id="checkSentence">Kiểm tra</button><p id="gameResult" role="status"></p>';
    function paint() {
      $("#builtSentence").innerHTML = selected
        .map(
          (p) =>
            '<button class="secondary" data-return="' +
            p.id +
            '">' +
            escapeHTML(p.word) +
            "</button>",
        )
        .join("");
      $("#sentencePieces").innerHTML = pieces
        .filter((p) => !selected.some((s) => s.id === p.id))
        .map(
          (p) =>
            '<button class="secondary" data-take="' +
            p.id +
            '">' +
            escapeHTML(p.word) +
            "</button>",
        )
        .join("");
      content.querySelectorAll("[data-take]").forEach(
        (b) =>
          (b.onclick = () => {
            if (!checked) {
              selected.push(
                pieces.find((p) => p.id === Number(b.dataset.take)),
              );
              paint();
            }
          }),
      );
      content.querySelectorAll("[data-return]").forEach(
        (b) =>
          (b.onclick = () => {
            if (!checked) {
              selected = selected.filter(
                (p) => p.id !== Number(b.dataset.return),
              );
              paint();
            }
          }),
      );
    }
    $("#sentenceHear").onclick = () => speak(target);
    $("#checkSentence").onclick = () => {
      if (checked) return;
      if (selected.length !== tokens.length) {
        $("#gameResult").textContent = "Hãy dùng đủ các mảnh từ.";
        return;
      }
      checked = true;
      const ok =
        normalizedAnswer(selected.map((p) => p.word).join(" ")) ===
        normalizedAnswer(target);
      if (ok) score++;
      else wrong.push(target);
      $("#gameResult").textContent =
        (ok ? "Chính xác. " : "Đối chiếu câu mẫu. ") + target;
      const b = document.createElement("button");
      b.className = "primary";
      b.textContent = index + 1 === deck.length ? "Xem kết quả" : "Tiếp theo";
      b.onclick = () => {
        index++;
        draw();
      };
      content.append(b);
      b.focus();
    };
    paint();
  }
  draw();
}
function finishGame(score, total, wrong, retry, back) {
  studyShell("Kết quả lượt luyện");
  content.innerHTML =
    '<div class="gameScore"><strong>' +
    score +
    " / " +
    total +
    '</strong><span>Câu trả lời đúng</span><progress aria-label="Tỷ lệ trả lời đúng" max="' +
    total +
    '" value="' +
    score +
    '"></progress></div>' +
    (wrong.length
      ? '<h3>Cần ôn lại</h3><ul class="missedList">' +
        wrong.map((w) => "<li>" + escapeHTML(w) + "</li>").join("") +
        "</ul>"
      : "<p>Bạn đã hoàn thành tốt cả lượt.</p>") +
    '<div class="actionRow">' +
    (wrong.length
      ? '<button class="primary" id="retryMissed">Luyện lại ' +
        wrong.length +
        " câu sai</button>"
      : "") +
    '<button class="secondary" id="againGame">' +
    (back === openNotebook ? "Về sổ tay" : "Chọn trò chơi") +
    "</button></div>";
  if (wrong.length) $("#retryMissed").onclick = retry;
  $("#againGame").onclick = back;
}

function showLibraryPage(query = "", category = "") {
  const page = document.querySelector("#libraryPage");
  const modes = [
    {
      id: "words",
      title: "Từ vựng theo chủ đề",
      detail:
        lexicon.length.toLocaleString("vi-VN") +
        " từ & cụm từ · " +
        wordPacks.length +
        " bộ chủ đề",
      image: "books",
      open: openWordPacks,
    },
    {
      id: "speaking",
      title: "Nghe và luyện nói",
      detail: "30 hội thoại · chọn vai, nghe chép và đọc theo",
      image: "speaking",
      open: () => openShelf("speaking"),
    },
    {
      id: "reading",
      title: "Đọc và nghe",
      detail: readings.length + " bài song ngữ · bấm từ để tra và lưu",
      image: "Kids6",
      open: openReadings,
    },
    {
      id: "grammar",
      title: "Ngữ pháp theo chủ điểm",
      detail:
        catalog[level].grammar.length +
        " bài · các thì, liên từ và cấu trúc câu",
      image: "puzzle",
      open: () => openShelf("grammar"),
    },
    {
      id: "writing",
      title: level === "Kids3" ? "Chơi cùng bé" : "Luyện viết",
      detail: catalog[level].writing.length + " bài · lưu nháp và tự rà soát",
      image: "notebook",
      open: () => openShelf("writing"),
    },
    {
      id: "queue",
      title: "Nghe liên tục",
      detail: "Phát hội thoại, theo dõi lượt nói và tự chuyển bài",
      image: "A2",
      open: openListeningQueue,
    },
  ];
  page.innerHTML =
    '<section class="libraryIntro"><div><h1>Thư viện học tập<span>.</span></h1><p>Tìm bài vừa sức, học từ trong ngữ cảnh và ôn lại điều đã học.</p></div><label class="picker">Lộ trình<select id="libraryCourse">' +
    Object.keys(courses)
      .map((k) => '<option value="' + k + '">' + labels[k] + "</option>")
      .join("") +
    `</select></label></section>
    <section class="libraryTools" aria-label="Tìm học liệu">
      <div class="libraryQuery">
        <label class="field">Tìm học liệu<input type="search" id="librarySearch" placeholder="Nhập từ, tên bài hoặc chủ đề…"></label>
        <label class="field">Phạm vi<select id="libraryScope">
          <option value="">Toàn thư viện</option><option value="words">Từ điển Anh – Việt</option><option value="podcast">Video podcast</option>
          ${Object.keys(skills)
            .map(
              (key) =>
                `<option value="${key}">Bài học · ${skillName(key)}</option>`,
            )
            .join("")}
        </select></label>
      </div>
    </section>
    <div class="libraryShortcuts" aria-label="Luyện tập cá nhân">
      <button id="libraryNotebook"><img src="art/notebook.webp" alt=""><strong>Sổ tay của tôi</strong><small>Lật thẻ và luyện nhớ từ</small></button>
      <button id="librarySaved"><img src="art/books.webp" alt=""><strong>Bài yêu thích</strong><small>Mở lại bài đã đánh dấu</small></button>
      <button id="libraryGames"><img src="art/puzzle.webp" alt=""><strong>Trò chơi ôn tập</strong><small>Luyện nhanh trong 8 câu</small></button>
    </div>
    <section id="libraryBrowse">
      <a class="podcastLink" href="#podcasts"><img src="art/speaking.webp" alt="">
        <div><strong>Video podcast</strong><p>${podcasts.length} tập tiếng Anh · Từ hội thoại hằng ngày đến phỏng vấn dài</p></div>
        <span aria-hidden="true">→</span></a>
      <h2>Khám phá học liệu</h2><div id="libraryModes" class="libraryGrid">` +
    modes
      .map(
        (m, i) =>
          '<button class="libraryCard" data-mode="' +
          m.id +
          '"><div class="libraryArt tone' +
          i +
          '"><img alt="" src="art/' +
          m.image +
          '.webp"></div><div><h2>' +
          escapeHTML(m.title) +
          "</h2><p>" +
          escapeHTML(m.detail) +
          '</p><span aria-hidden="true">↗</span></div></button>',
      )
      .join("") +
    `</div></section><section id="libraryResults" hidden>
      <div class="resultsHead"><h2 id="resultCount" role="status" tabindex="-1"></h2><button class="subtle" id="clearLibrary">Xóa bộ lọc</button></div>
      <div class="lessonList" id="libraryMatches"></div>
      <div class="resultPager" id="resultPager" hidden><button class="secondary" id="prevPage">← Trước</button><span id="resultPage"></span><button class="secondary" id="nextPage">Sau →</button></div>
    </section>`;
  $("#libraryCourse").value = level;
  enhanceCoursePicker($("#libraryCourse"));
  const search = $("#librarySearch"),
    scope = $("#libraryScope");
  search.value = query;
  scope.value = category;
  $("#libraryCourse").onchange = async () => {
    await choose($("#libraryCourse").value);
    if (search.isConnected && location.hash === "#library")
      showLibraryPage(search.value, scope.value);
  };
  page
    .querySelectorAll("[data-mode]")
    .forEach(
      (b) =>
        (b.onclick = () => modes.find((m) => m.id === b.dataset.mode).open()),
    );
  $("#libraryNotebook").onclick = openNotebook;
  $("#librarySaved").onclick = openBookmarks;
  $("#libraryGames").onclick = openPracticeGames;
  const items = Object.entries(catalog[level]).flatMap(([skill, list]) =>
    list.map((l) => ({
      title: l.title,
      detail: l.detail,
      label: skillName(skill),
      skill,
      id: l.id,
    })),
  );
  for (const p of podcasts) {
    items.push({
      title: p.vi,
      detail: p.title + " · " + p.series,
      label: "Podcast · " + p.band,
      skill: "podcast",
      id: p.id,
    });
  }
  for (const [title, detail, label] of lexicon) {
    items.push({ title, detail, label, skill: "words" });
  }
  const index = items.map((item) => ({
    item,
    title: foldText(item.title),
    detail: foldText(item.detail),
  }));
  let matches = [],
    pageIndex = 0;
  const pageSize = 12;
  function findMatches() {
    const q = foldText(search.value);
    const browsing = !q && !scope.value;
    $("#libraryBrowse").hidden = !browsing;
    $("#libraryResults").hidden = browsing;
    if (browsing) return;
    const exact = [],
      prefixes = [],
      others = [];
    for (const { item, title, detail } of index) {
      if (scope.value && item.skill !== scope.value) continue;
      if (title === q) exact.push(item);
      else if (title.startsWith(q)) prefixes.push(item);
      else if (title.includes(q) || detail.includes(q)) others.push(item);
    }
    matches = [...exact, ...prefixes, ...others];
    pageIndex = 0;
    drawResults();
  }
  function drawResults() {
    const start = pageIndex * pageSize;
    $("#resultCount").textContent =
      matches.length.toLocaleString("vi-VN") + " kết quả";
    $("#libraryMatches").innerHTML =
      matches
        .slice(start, start + pageSize)
        .map(
          (item, i) => `
      <button class="searchHit" data-hit="${start + i}">
        <span><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.detail)}</small></span>
        <span class="hitType">${escapeHTML(item.label)}</span>
      </button>`,
        )
        .join("") || "<p>Thử từ khóa khác hoặc mở rộng phạm vi tìm kiếm.</p>";
    $("#resultPager").hidden = matches.length <= pageSize;
    $("#resultPage").textContent =
      "Trang " + (pageIndex + 1) + " / " + Math.ceil(matches.length / pageSize);
    $("#prevPage").disabled = !pageIndex;
    $("#nextPage").disabled = start + pageSize >= matches.length;
  }
  $("#libraryMatches").onclick = (e) => {
    const button = e.target.closest("[data-hit]");
    if (!button) return;
    const item = matches[Number(button.dataset.hit)];
    if (item.skill === "words") openWordNote(item.title);
    else if (item.skill === "podcast") openPodcast(item.id);
    else openCatalogLesson(item.skill, item.id);
  };
  function turnPage(delta) {
    pageIndex += delta;
    drawResults();
    $("#resultCount").focus();
  }
  $("#prevPage").onclick = () => turnPage(-1);
  $("#nextPage").onclick = () => turnPage(1);
  $("#clearLibrary").onclick = () => {
    search.value = "";
    scope.value = "";
    findMatches();
    search.focus();
  };
  search.oninput = scope.onchange = findMatches;
  findMatches();
}

const podcasts = [
  {
    id: "x72gP4HrU58",
    series: "BBC · Real Easy English",
    band: "A2",
    seconds: 350,
    title: "Talking about family",
    vi: "Gia đình",
    task: "Ghi ba từ chỉ người thân. Dùng hai từ vừa nghe để giới thiệu gia đình bạn.",
  },
  {
    id: "0b1sPJq1BaA",
    series: "BBC · Real Easy English",
    band: "A2",
    seconds: 311,
    title: "Talking about friends",
    vi: "Tình bạn",
    task: "Nghe xem điều gì khiến một người bạn trở nên quan trọng. Dùng một tính từ vừa nghe để tả bạn thân.",
  },
  {
    id: "sJ7sRSK2in4",
    series: "BBC · Real Easy English",
    band: "A2",
    seconds: 342,
    title: "Talking about routines",
    vi: "Thói quen hằng ngày",
    task: "Ghi hai hoạt động cùng thời điểm diễn ra. Kể lại buổi sáng của bạn theo đúng thứ tự.",
  },
  {
    id: "lrTRNbC3BDQ",
    series: "BBC · Real Easy English",
    band: "A2",
    seconds: 284,
    title: "Talking about weekend plans",
    vi: "Kế hoạch cuối tuần",
    task: "Tách hoạt động dự định làm và thời gian đi kèm. Nhắc lại một câu hỏi về cuối tuần.",
  },
  {
    id: "bVRIpmjTSxM",
    series: "BBC · Real Easy English",
    band: "A2",
    seconds: 302,
    title: "Talking about restaurants",
    vi: "Đi ăn ở nhà hàng",
    task: "Nghe tên món ăn và cách người nói mô tả trải nghiệm đi ăn. Giới thiệu một quán bạn thích bằng hai câu.",
  },
  {
    id: "QBddNulwhKo",
    series: "BBC · Real Easy English",
    band: "A2",
    seconds: 325,
    title: "Talking about seasons",
    vi: "Các mùa trong năm",
    task: "Ghi tên một mùa và lý do người nói thích hoặc ngại mùa đó. Nghe lại để bắt từ chỉ thời tiết.",
  },
  {
    id: "Fxi4uYmCrPo",
    series: "BBC · Real Easy English",
    band: "A2",
    seconds: 338,
    title: "Talking about public transport",
    vi: "Phương tiện công cộng",
    task: "Liệt kê các phương tiện được nhắc tới. Chọn một phương tiện và kể lại một nhận xét của người nói.",
  },
  {
    id: "N2StxicQois",
    series: "BBC · Real Easy English",
    band: "A2",
    seconds: 368,
    title: "Talking about holidays",
    vi: "Kỳ nghỉ",
    task: "Ghi một địa điểm và một hoạt động khi đi nghỉ. Nghe lại để xem người nói đang kể chuyện cũ hay nói về dự định.",
  },
  {
    id: "S7mfygW40Cs",
    series: "BBC · Real Easy English",
    band: "A2",
    seconds: 363,
    title: "Talking about days out",
    vi: "Đi chơi trong ngày",
    task: "Tìm một ý tưởng cho chuyến đi trong ngày. Dùng một cụm từ trong tập để rủ bạn cùng đi.",
  },
  {
    id: "JgB6-RWnV9M",
    series: "BBC · Real Easy English",
    band: "A2",
    seconds: 302,
    title: "Talking about travel",
    vi: "Chuyện đi lại",
    task: "Nghe cách mỗi người thường di chuyển. So sánh một lựa chọn của họ với cách bạn đi học hoặc đi làm.",
  },
  {
    id: "UcfT3qOhyF0",
    series: "BBC · Real Easy English",
    band: "A2",
    seconds: 413,
    title: "I love autumn!",
    vi: "Mùa thu ở Anh",
    task: "Ghi hai thay đổi khi sang thu và cảm nhận của người nói. Thử tả mùa mưa nơi bạn sống.",
  },
  {
    id: "fUGRyWAyAPA",
    series: "BBC · Real Easy English",
    band: "A2",
    seconds: 452,
    title: "Do you shop online often?",
    vi: "Mua sắm trực tuyến",
    task: "Chia giấy thành hai cột lợi và bất tiện. Ghi một ý nghe được vào mỗi cột rồi nói bạn thích mua sắm kiểu nào.",
  },
  {
    id: "VFA53-P4yPo",
    series: "BBC · Real Easy English",
    band: "A2",
    seconds: 382,
    title: "Feeling confident in job interviews",
    vi: "Phỏng vấn xin việc",
    task: "Ghi một câu hỏi phỏng vấn hoặc lời khuyên bạn nghe được. Dừng video và nói câu trả lời của riêng bạn.",
  },
  {
    id: "YAsDeXcYyTg",
    series: "BBC · 6 Minute English",
    band: "B1",
    seconds: 408,
    title: "Scared to speak English?",
    vi: "Nỗi ngại nói tiếng Anh",
    task: "Tìm một nguyên nhân gây căng thẳng khi nói. Dùng một cụm từ trong tập để kể về lần bạn từng ngại giao tiếp.",
  },
  {
    id: "wkjSBC-_bDA",
    series: "BBC · 6 Minute English",
    band: "B1",
    seconds: 382,
    title: "How do you learn to speak a language?",
    vi: "Cách học nói ngoại ngữ",
    task: "Chọn một cách học được đề cập. Nghe lại để ghi lý do người nói cho rằng cách đó hữu ích.",
  },
  {
    id: "PL90RepTkhk",
    series: "BBC · 6 Minute English",
    band: "B1",
    seconds: 377,
    title: "Texting or talking?",
    vi: "Nhắn tin hay gọi điện",
    task: "Ghi một tình huống người nói thích nhắn tin. Nói lại lý do rồi nêu khi nào bạn sẽ chọn gọi điện.",
  },
  {
    id: "16hzMhzgaM0",
    series: "BBC · 6 Minute English",
    band: "B1",
    seconds: 380,
    title: "Life in the modern office",
    vi: "Văn phòng hiện đại",
    task: "Tìm cụm từ chỉ giờ làm việc thông thường. Ghi thêm một thay đổi trong cách mọi người làm việc.",
  },
  {
    id: "8E8DQnmd4zs",
    series: "BBC · 6 Minute English",
    band: "B1",
    seconds: 377,
    title: "Flexible working",
    vi: "Làm việc linh hoạt",
    task: "Nghe xem điều gì có thể thay đổi trong một ngày làm việc linh hoạt. Tóm tắt một ưu điểm và một khó khăn.",
  },
  {
    id: "ktgDXNML2uI",
    series: "BBC · 6 Minute English",
    band: "B2",
    seconds: 391,
    title: "No more bosses",
    vi: "Khi công ty không có sếp",
    task: "Tìm một kết quả mà doanh nghiệp cho là nhờ bỏ cấp quản lý. Phân biệt lời kể của doanh nghiệp với nhận xét của người dẫn.",
  },
  {
    id: "zFpk5FsNndM",
    series: "BBC · 6 Minute English",
    band: "B1",
    seconds: 375,
    title: "Is music getting faster?",
    vi: "Nhịp điệu âm nhạc",
    task: "Chú ý các từ chỉ tốc độ và so sánh. Dùng chúng để giải thích điều các tác giả muốn tìm hiểu về âm nhạc.",
  },
  {
    id: "j2PdEQpu5js",
    series: "BBC · 6 Minute English",
    band: "B1",
    seconds: 380,
    title: "A good night's sleep",
    vi: "Giấc ngủ và sinh hoạt",
    task: "Ghi hai cụm từ liên quan đến giấc ngủ. Nghe lại và chép một câu có từ nối chỉ nguyên nhân.",
  },
  {
    id: "pjFlVc-EDzc",
    series: "BBC · 6 Minute English",
    band: "B1",
    seconds: 393,
    title: "Food and sleep",
    vi: "Bữa ăn và giấc ngủ",
    task: "Ghi một đồ ăn hoặc thức uống được nhắc tới. Chú ý từ nào thể hiện người nói đang nêu khả năng hay khẳng định.",
  },
  {
    id: "_PIlvBI9rXY",
    series: "BBC · 6 Minute English",
    band: "B2",
    seconds: 374,
    title: "How reading shapes your brain",
    vi: "Đọc sách và não bộ",
    task: "Tách câu hỏi chính của chương trình khỏi một ví dụ minh họa. Tóm tắt mỗi ý bằng một câu tiếng Anh.",
  },
  {
    id: "mpxwlItsDA8",
    series: "BBC · 6 Minute English",
    band: "B1",
    seconds: 384,
    title: "Can we live without plastic?",
    vi: "Cuộc sống ít nhựa",
    task: "Ghi một vật dụng bằng nhựa và một khó khăn khi thay thế nó. Nói bạn sẽ thay đổi thói quen nào trước.",
  },
  {
    id: "bRzP7hwIGWE",
    series: "BBC · 6 Minute English",
    band: "B2",
    seconds: 382,
    title: "Plastic waste and enzymes",
    vi: "Bài toán tái chế nhựa",
    task: "Tìm câu nêu trở ngại của việc tái chế và câu giới thiệu một giải pháp. Nghe lại để nhận diện cách người dẫn chuyển ý.",
  },
  {
    id: "af7VzZTzmlg",
    series: "BBC · 6 Minute English",
    band: "B2",
    seconds: 382,
    title: "Keeping kids off smartphones",
    vi: "Trẻ em và điện thoại",
    task: "Ghi một quan điểm về việc trẻ dùng điện thoại và lý do đi kèm. Dùng lời của bạn để trình bày lại quan điểm đó.",
  },
  {
    id: "r1-_sMXltf0",
    series: "All Ears English",
    band: "B1",
    seconds: 123,
    title: "Speaking up in meetings",
    vi: "Phát biểu trong cuộc họp",
    task: "Chọn một cách tham gia cuộc họp chủ động hơn. Tạm dừng rồi thử nói một câu xin góp ý bằng tiếng Anh.",
  },
  {
    id: "XE1icmMYySU",
    series: "All Ears English",
    band: "B1",
    seconds: 1126,
    title: "Getting caught up",
    vi: "Hỏi lại thông tin đã bỏ lỡ",
    task: "Ghi cách hỏi đồng nghiệp về phần họp bạn đã bỏ lỡ. Đọc theo rồi thay cuộc họp bằng một buổi học.",
  },
  {
    id: "I80WziGozI0",
    series: "All Ears English",
    band: "B1",
    seconds: 1204,
    title: "Casual or fine dining?",
    vi: "Lời mời đi ăn",
    task: "Nghe những từ giúp đoán một nhà hàng bình dân hay trang trọng. Viết hai lời mời để người nghe nhận ra sự khác biệt.",
  },
  {
    id: "oArtqDUYhP4",
    series: "All Ears English",
    band: "B2",
    seconds: 1430,
    title: "How long should small talk be?",
    vi: "Trò chuyện xã giao",
    task: "Tìm một dấu hiệu cho biết người kia muốn tiếp tục trò chuyện. Thử nói một câu kết thúc cuộc nói chuyện lịch sự.",
  },
  {
    id: "i0uXZVVYaJE",
    series: "All Ears English",
    band: "B2",
    seconds: 873,
    title: "Following a change of topic",
    vi: "Theo kịp khi đổi chủ đề",
    task: "Nghe một cụm từ báo hiệu người nói sắp đi chệch chủ đề. Ghi chủ đề trước và sau khi bạn nghe cụm đó.",
  },
  {
    id: "5qf1t9XKQOM",
    series: "All Ears English",
    band: "B2",
    seconds: 1150,
    title: "Four American English pronunciation tips",
    vi: "Nghe âm bị lược trong giọng Mỹ",
    task: "Ghi một ví dụ theo hai cách, dạng viết đầy đủ và cách bạn thực sự nghe thấy. Nghe lại ở tốc độ thường rồi đọc theo.",
  },
  {
    id: "SRluyg698u4",
    series: "Luke's English Podcast",
    band: "B2",
    seconds: 4157,
    title: "Learning English with podcasts",
    vi: "Học tiếng Anh qua podcast",
    task: "Chọn đoạn Luke bàn về kỹ năng nghe. Ghi một cách luyện cụ thể rồi thử áp dụng với hai phút tiếp theo.",
  },
  {
    id: "OHOBLx1KRz8",
    series: "Luke's English Podcast",
    band: "B2",
    seconds: 4527,
    title: "Being a tourist",
    vi: "Trải nghiệm làm du khách",
    task: "Chọn đoạn nói về Paris hoặc London. Ghi một gợi ý cho du khách và cách người còn lại phản hồi.",
  },
  {
    id: "DqoCps4xEa8",
    series: "Luke's English Podcast",
    band: "B2",
    seconds: 6308,
    title: "Travelling tales with Peter",
    vi: "Chuyện đi xa và sốc văn hóa",
    task: "Nghe một mẩu chuyện về trải nghiệm ở nước ngoài. Tóm tắt bối cảnh, tình huống bất ngờ và phản ứng của người kể.",
  },
  {
    id: "Vh0JdIjbbhE",
    series: "Luke's English Podcast",
    band: "B2",
    seconds: 6831,
    title: "The Lumber-Room",
    vi: "Truyện ngắn và lời bình",
    task: "Nghe phần truyện trước lời bình của Luke. Ghi điều cậu bé muốn làm và dự đoán chuyện gì sẽ xảy ra trước khi nghe kết thúc.",
  },
];

function podcastDuration(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return (
    (hours ? hours + ":" + pad(minutes) : minutes) + ":" + pad(seconds % 60)
  );
}

function showPodcasts() {
  const page = $("#libraryPage");
  const series = [...new Set(podcasts.map((p) => p.series))];
  page.innerHTML = `
    <section class="libraryIntro">
      <div><a href="#library">← Thư viện học tập</a>
      <h1>Video podcast<span>.</span></h1>
      <p>Nghe lần đầu để nắm ý chính, sau đó bật phụ đề nếu có để kiểm tra những chỗ bạn bỏ lỡ.</p></div>
    </section>
    <div class="libraryQuery podcastFilters">
      <label class="field">Tìm tập<input type="search" id="podSearch" placeholder="Tên tập, chủ đề hoặc kênh…"></label>
      <label class="field">Trình độ gợi ý<select id="podBand"><option value="">Tất cả</option><option>A2</option><option>B1</option><option>B2</option></select></label>
      <label class="field">Thời lượng<select id="podTime"><option value="">Tất cả</option><option value="short">Dưới 10 phút</option><option value="medium">10–30 phút</option><option value="long">Trên 30 phút</option></select></label>
      <label class="field">Chương trình<select id="podSeries"><option value="">Tất cả chương trình</option>
        ${series.map((s) => `<option>${escapeHTML(s)}</option>`).join("")}</select></label>
    </div>
    <div class="resultsHead podcastResults"><h2 id="podCount" role="status"></h2><button class="subtle" id="resetPod">Xóa bộ lọc</button></div>
    <div class="libraryGrid" id="podList"></div>`;
  const search = $("#podSearch"),
    band = $("#podBand"),
    time = $("#podTime"),
    channel = $("#podSeries");
  const list = $("#podList");
  function draw() {
    const query = foldText(search.value);
    const filtered = podcasts.filter((p) => {
      const duration =
        p.seconds < 600 ? "short" : p.seconds <= 1800 ? "medium" : "long";
      return (
        (!band.value || band.value === p.band) &&
        (!time.value || time.value === duration) &&
        (!channel.value || channel.value === p.series) &&
        foldText([p.title, p.vi, p.series].join(" ")).includes(query)
      );
    });
    $("#podCount").textContent = filtered.length + " tập";
    list.innerHTML =
      filtered
        .map(
          (p) => `
      <button class="libraryCard podcastCard" data-podcast="${p.id}">
        <div class="podCover"><img loading="lazy" src="https://i.ytimg.com/vi/${p.id}/mqdefault.jpg" alt="">
        <small>${podcastDuration(p.seconds)}</small></div>
        <div><small>${p.band} · ${escapeHTML(p.series)}</small>
        <h2>${escapeHTML(p.vi)}</h2><p lang="en">${escapeHTML(p.title)}</p></div>
      </button>`,
        )
        .join("") || "<p>Thử đổi từ khóa hoặc xóa bộ lọc.</p>";
  }
  search.oninput = band.onchange = time.onchange = channel.onchange = draw;
  $("#resetPod").onclick = () => {
    search.value = band.value = time.value = channel.value = "";
    draw();
    search.focus();
  };
  list.onclick = (e) => {
    const button = e.target.closest("[data-podcast]");
    if (button) openPodcast(button.dataset.podcast);
  };
  draw();
}

function openPodcast(id) {
  const episode = podcasts.find((p) => p.id === id);
  if (!episode) {
    studyShell("Video podcast");
    content.textContent = "Tập này đã được gỡ khỏi thư viện.";
    return;
  }
  const { title, series, seconds, band, vi, task } = episode;
  studyShell(vi);
  $("#modalLabel").textContent =
    series + " · " + band + " · " + podcastDuration(seconds);
  content.innerHTML = `
    <div class="rule"><strong>Nghe có mục tiêu</strong><p>${escapeHTML(task)}</p></div>
    <iframe class="podPlayer" src="https://www.youtube-nocookie.com/embed/${id}" title="${escapeHTML(title)}"
      referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
    <div class="actionRow"><strong lang="en">${escapeHTML(title)}</strong>
      <a class="secondary" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Mở trên YouTube ↗</a>
    </div>`;
  attachBookmark("podcast", episode);
}

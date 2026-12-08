window.grammarBank.push(
  {
    level: "A1",
    id: "there-place",
    title: "Miêu tả nơi chốn với there is và there are",
    rule: "Dùng there is với một vật hoặc danh từ không đếm được, there are với nhiều vật. Khi hỏi, đưa is hoặc are lên đầu.",
    questions: [
      {
        prompt: "There ___ a bench near the gate.",
        answer: "is",
        others: ["are", "am"],
        why: "A bench là một chiếc ghế nên dùng is.",
      },
      {
        prompt: "There ___ two windows in my room. (be)",
        answer: "are",
        why: "Two windows là số nhiều nên dùng are.",
      },
      {
        prompt: "___ there any milk in the fridge?",
        answer: "Is",
        others: ["Are", "Do"],
        why: "Milk là danh từ không đếm được nên câu hỏi bắt đầu bằng Is there.",
      },
      {
        prompt: "___ there any shops near here? (be)",
        answer: "Are",
        why: "Shops ở số nhiều nên đảo are lên trước there.",
      },
    ],
  },
  {
    level: "A1",
    id: "ask-wh",
    title: "Chọn từ để hỏi theo thông tin cần biết",
    rule: "Who hỏi về người, where hỏi nơi chốn, when hỏi thời gian và whose hỏi về chủ sở hữu.",
    questions: [
      {
        prompt: "___ is your teacher? — Ms Brown.",
        answer: "Who",
        others: ["Where", "When"],
        why: "Ms Brown là tên người, vì vậy câu hỏi cần Who.",
      },
      {
        prompt: "___ is my key? — In your bag. (Hỏi nơi chốn.)",
        answer: "Where",
        why: "In your bag cho biết vị trí của chìa khóa.",
      },
      {
        prompt: "___ coat is this? — It is Ben's.",
        answer: "Whose",
        others: ["Who", "When"],
        why: "Sau chỗ trống là coat và câu trả lời cho biết chủ nhân.",
      },
      {
        prompt:
          "___ is the school trip? — Next Monday. (Hỏi thời gian bằng một từ.)",
        answer: "When",
        why: "Next Monday là mốc thời gian nên dùng When.",
      },
    ],
  },
  {
    level: "A1",
    id: "habit-place",
    title: "Vị trí của always, often và never",
    rule: "Các trạng từ này thường đứng trước động từ thường và sau động từ be. Never đã mang nghĩa phủ định.",
    questions: [
      {
        prompt: "Ben ___ a comic before school. (Chọn vị trí đúng của often.)",
        answer: "often reads",
        others: ["reads often", "often reading"],
        why: "Often đứng trước động từ thường. Ben chỉ một người nên read thêm s.",
      },
      {
        prompt: "I am ___ late for class. (Điền từ có nghĩa “không bao giờ”.)",
        answer: "never",
        why: "Never đứng sau am và tự mang nghĩa phủ định.",
      },
      {
        prompt: "Choose the usual word order with be.",
        answer: "We are always ready.",
        others: ["We are ready always.", "Always we ready are."],
        why: "Always thường nằm giữa are và tính từ ready.",
      },
      {
        prompt:
          "My parents ___ eat dinner at home. (Điền từ có nghĩa “luôn luôn”.)",
        answer: "always",
        why: "Đặt always trước động từ thường eat.",
      },
    ],
  },
  {
    level: "A2",
    id: "used-habit",
    title: "Thói quen cũ với used to",
    rule: "Used to đi với động từ nguyên mẫu để kể thói quen hoặc trạng thái đã thay đổi. Trong câu hỏi với did, viết use to.",
    questions: [
      {
        prompt: "I ___ walk to school, but now I take the bus.",
        answer: "used to",
        others: ["uses to", "was used to"],
        why: "Lời kể khẳng định về thói quen cũ cần used to.",
      },
      {
        prompt: "Did your family ___ to live here? (use hoặc used)",
        answer: "use",
        why: "Did đã biểu thị quá khứ nên dùng use ở dạng nguyên mẫu.",
      },
      {
        prompt: "We used to ___ a small garden.",
        answer: "have",
        others: ["had", "having"],
        why: "Sau used to chỉ thói quen cũ là động từ nguyên mẫu have.",
      },
      {
        prompt: "My aunt used to ___ near the sea. (live)",
        answer: "live",
        why: "Used to đã mang nghĩa quá khứ, live giữ nguyên.",
      },
    ],
  },
  {
    level: "A2",
    id: "enough-too",
    title: "Quá mức và đủ mức với too, enough",
    rule: "Đặt too trước tính từ để nói vượt quá mức phù hợp. Enough đứng sau tính từ và trước danh từ.",
    questions: [
      {
        prompt: "This shelf is ___ high for me to reach.",
        answer: "too",
        others: ["enough", "many"],
        why: "Too high cho biết kệ cao đến mức người nói không với tới.",
      },
      {
        prompt: "The soup is cool ___ to eat now. (too hoặc enough)",
        answer: "enough",
        why: "Enough đứng sau tính từ cool.",
      },
      {
        prompt: "We have ___ chairs for all six guests.",
        answer: "enough",
        others: ["too", "much"],
        why: "Enough đặt trước danh từ số nhiều chairs để diễn tả đủ số lượng.",
      },
      {
        prompt:
          "We need space for both books. Is the bag big ___? (Điền từ có nghĩa “đủ”.)",
        answer: "enough",
        why: "Big enough nghĩa là đủ lớn để chứa cả hai cuốn sách.",
      },
    ],
  },
  {
    level: "A2",
    id: "possessive-alone",
    title: "Phân biệt my và mine, their và theirs",
    rule: "Dùng my, your, our, their trước danh từ. Khi thay cho cả cụm danh từ, dùng mine, yours, ours, theirs.",
    questions: [
      {
        prompt: "This is my seat. That one is ___.",
        answer: "yours",
        others: ["your", "you"],
        why: "Sau is cần từ thay cho your seat nên chọn yours.",
      },
      {
        prompt: "We bought these tickets. They are ___. (we)",
        answer: "ours",
        why: "Ours thay cho our tickets và đứng độc lập.",
      },
      {
        prompt: "The twins keep ___ bikes outside.",
        answer: "their",
        others: ["theirs", "them"],
        why: "Có danh từ bikes ngay phía sau nên dùng their.",
      },
      {
        prompt: "That blue pen belongs to me. It is ___. (I)",
        answer: "mine",
        why: "Mine thay cho my pen để tránh lặp danh từ.",
      },
    ],
  },
  {
    level: "B1",
    id: "tags-confirm",
    title: "Câu hỏi đuôi để xác nhận",
    rule: "Với câu hỏi đuôi xác nhận thông thường, đổi khẳng định thành phủ định hoặc ngược lại. Lặp trợ động từ và thay chủ ngữ bằng đại từ.",
    questions: [
      {
        prompt: "You have seen this film, ___ you?",
        answer: "haven't",
        others: ["don't", "aren't"],
        why: "Have seen ở hiện tại hoàn thành nên phần đuôi dùng haven't.",
      },
      {
        prompt: "Mia didn't call, ___ she? (Dùng trợ động từ.)",
        answer: "did",
        why: "Mệnh đề chính có didn't nên phần đuôi dùng did.",
      },
      {
        prompt: "Your parents live nearby, ___ they?",
        answer: "don't",
        others: ["aren't", "haven't"],
        why: "Live là động từ thường ở hiện tại đơn, chủ ngữ số nhiều cần don't.",
      },
      {
        prompt: "We aren't late, ___ we? (be)",
        answer: "are",
        why: "Phần chính phủ định với aren't nên phần đuôi dùng are.",
      },
    ],
  },
  {
    level: "B1",
    id: "gerund-prep",
    title: "Động từ sau giới từ",
    rule: "Khi một động từ đứng sau giới từ như in, without hoặc before, dùng dạng V-ing. To trong look forward to cũng là giới từ.",
    questions: [
      {
        prompt: "She left without ___ goodbye.",
        answer: "saying",
        others: ["say", "to say"],
        why: "Sau giới từ without dùng saying.",
      },
      {
        prompt: "I look forward to ___ you next week. (meet)",
        answer: "meeting",
        why: "To thuộc cụm look forward to nên theo sau là meeting.",
      },
      {
        prompt: "Are you interested in ___ the club?",
        answer: "joining",
        others: ["join", "to join"],
        why: "In là giới từ nên join chuyển thành joining.",
      },
      {
        prompt: "Please check the address before ___ the parcel. (send)",
        answer: "sending",
        why: "Sau before và không có chủ ngữ riêng, dùng sending.",
      },
    ],
  },
  {
    level: "B1",
    id: "past-adjust",
    title: "Quen với và dần quen với",
    rule: "Be used to diễn tả trạng thái đã quen. Get used to diễn tả quá trình thích nghi. Cả hai theo sau bởi danh từ hoặc V-ing.",
    questions: [
      {
        prompt: "After a year here, I am used to ___ on the left.",
        answer: "driving",
        others: ["drive", "drove"],
        why: "Am used to diễn tả đã quen, sau to dùng driving.",
      },
      {
        prompt: "It took me a month to get used to ___ early. (wake up)",
        answer: "waking up",
        why: "Giữ nguyên up và chuyển wake thành waking sau get used to.",
      },
      {
        prompt:
          "Which phrase stresses the process of adapting? I am slowly ___ the noise.",
        answer: "getting used to",
        others: ["getting use to", "get used to"],
        why: "Getting used to nhấn mạnh quá trình dần thích nghi.",
      },
      {
        prompt: "Our team is used to ___ across time zones. (work)",
        answer: "working",
        why: "Be used to đi cùng working để nói đây là việc đã quen.",
      },
    ],
  },
  {
    level: "B2",
    id: "reduced-clauses",
    title: "Rút gọn mệnh đề với phân từ",
    rule: "Cụm phân từ đầu câu thường có cùng chủ thể với mệnh đề chính. Dùng V-ing cho nghĩa chủ động và phân từ quá khứ cho nghĩa bị động.",
    questions: [
      {
        prompt: "___ from the hill, the village looks tiny.",
        answer: "Seen",
        others: ["Seeing", "To seeing"],
        why: "Ngôi làng được nhìn từ trên đồi nên dùng Seen.",
      },
      {
        prompt:
          "___ the delay, the organiser offered everyone tea. (notice, dùng V-ing)",
        answer: "Noticing",
        why: "Người tổ chức là người nhận thấy sự chậm trễ nên dùng Noticing.",
      },
      {
        prompt: "___ in three languages, the guide is easy to share.",
        answer: "Written",
        others: ["Writing", "Wrote"],
        why: "Cuốn hướng dẫn được viết bằng ba ngôn ngữ nên dùng Written.",
      },
      {
        prompt: "Having ___ the figures, we sent the report. (check)",
        answer: "checked",
        why: "Having cộng phân từ quá khứ diễn tả việc kiểm tra đã xong trước khi gửi.",
      },
    ],
  },
  {
    level: "B2",
    id: "emphasis-cleft",
    title: "Câu chẻ để nhấn mạnh thông tin",
    rule: "Mẫu It was X that… nhấn mạnh một thành phần. Mẫu What… was… đặt điều cần nhấn mạnh sau was.",
    questions: [
      {
        prompt: "It was the deadline ___ worried us most.",
        answer: "that",
        others: ["what", "where"],
        why: "The deadline là chủ thể của worried trong phần sau câu chẻ.",
      },
      {
        prompt: "___ we need is a quieter room. (What hoặc That)",
        answer: "What",
        why: "What we need tạo thành cụm danh từ làm chủ ngữ của is.",
      },
      {
        prompt: "It was on Tuesday ___ the results arrived.",
        answer: "that",
        others: ["what", "which"],
        why: "Cụm thời gian on Tuesday được nhấn mạnh bằng It was… that…",
      },
      {
        prompt: "What surprised me most ___ the price. (be, quá khứ đơn)",
        answer: "was",
        why: "Cả mệnh đề What surprised me most được xem là một ý số ít.",
      },
    ],
  },
  {
    level: "B2",
    id: "past-expectation",
    title: "Kế hoạch nhìn từ quá khứ",
    rule: "Would diễn tả tương lai nhìn từ quá khứ. Was hoặc were going to diễn tả dự định đã có ở thời điểm đó, dù sau này có thể thay đổi.",
    questions: [
      {
        prompt: "At the time, nobody knew the trip ___ take so long.",
        answer: "would",
        others: ["will have", "has"],
        why: "Knew đặt góc nhìn trong quá khứ, còn chuyến đi kéo dài là việc về sau.",
      },
      {
        prompt:
          "We ___ going to cycle, but it started raining. (be, quá khứ đơn)",
        answer: "were",
        why: "We đi với were trong cấu trúc dự định quá khứ.",
      },
      {
        prompt: "She promised she would ___ as soon as she arrived.",
        answer: "call",
        others: ["called", "calling"],
        why: "Would cần động từ nguyên mẫu call.",
      },
      {
        prompt: "I was about to ___ when the phone rang. (leave)",
        answer: "leave",
        why: "Was about to đi với động từ nguyên mẫu và diễn tả hành động sắp xảy ra.",
      },
    ],
  },
  {
    level: "IELTS",
    id: "data-by-to",
    title: "Phân biệt tăng thêm và tăng đến",
    rule: "By chỉ mức thay đổi, to chỉ giá trị cuối, còn from… to… cho biết cả điểm đầu và điểm cuối. Với hai tỷ lệ phần trăm, có thể diễn đạt chênh lệch bằng percentage points.",
    questions: [
      {
        prompt: "Sales rose from 80 to 100. Sales increased ___ 20 units.",
        answer: "by",
        others: ["to", "at"],
        why: "Lấy 100 trừ 80 được mức tăng 20 đơn vị nên dùng by.",
      },
      {
        prompt:
          "The final figure was 72. The total climbed ___ 72. (Điền giới từ.)",
        answer: "to",
        why: "72 là giá trị cuối nên dùng to.",
      },
      {
        prompt: "The share rose from 30% to 35%, an increase of ___.",
        answer: "five percentage points",
        others: ["five percent", "thirty-five points"],
        why: "Hai tỷ lệ chênh nhau năm điểm phần trăm. Mức tăng tương đối so với 30% lớn hơn 5%.",
      },
      {
        prompt: "Attendance fell ___ 900 to 750. (Điền giới từ chỉ điểm đầu.)",
        answer: "from",
        why: "From đi với mốc ban đầu 900, còn to giới thiệu mốc cuối 750.",
      },
    ],
  },
  {
    level: "IELTS",
    id: "parallel-essay",
    title: "Liệt kê song song trong bài luận",
    rule: "Các thành phần cùng chức năng trong danh sách nên có cấu trúc tương ứng. Chú ý dạng từ được dùng ngay trước and hoặc or.",
    questions: [
      {
        prompt: "The plan aims to cut costs, save time and ___ access.",
        answer: "improve",
        others: ["improving", "improvement"],
        why: "Cut, save và improve cùng dùng chung to của aims to.",
      },
      {
        prompt: "The course covers reading, writing and ___. (speak)",
        answer: "speaking",
        why: "Reading và writing là hai dạng V-ing nên dùng speaking để hoàn tất danh sách.",
      },
      {
        prompt: "The survey measured both satisfaction and ___.",
        answer: "productivity",
        others: ["productive", "productively"],
        why: "Satisfaction là danh từ, từ đứng sau and cần là danh từ cùng chức năng.",
      },
      {
        prompt:
          "The system must be reliable, affordable and ___. (Dùng tính từ của access.)",
        answer: "accessible",
        why: "Sau be là các tính từ song song, accessible mang nghĩa dễ tiếp cận.",
      },
    ],
  },
  {
    level: "IELTS",
    id: "compare-like",
    title: "So sánh đúng đối tượng với that và those",
    rule: "Trong so sánh, that of thay cho cụm danh từ số ít và those of thay cho cụm số nhiều. Dùng chúng để giữ hai vế cùng loại thông tin.",
    questions: [
      {
        prompt: "The population of Easton was twice ___ of Hillford.",
        answer: "that",
        others: ["those", "these"],
        why: "Population là danh từ số ít. That of Hillford thay cho the population of Hillford.",
      },
      {
        prompt:
          "The costs of rail travel exceeded ___ of bus travel. (that hoặc those)",
        answer: "those",
        why: "Costs ở số nhiều nên dùng those để thay thế.",
      },
      {
        prompt: "The average income in May was lower than ___ in June.",
        answer: "that",
        others: ["those", "them"],
        why: "Hai vế đều nói về average income, một đại lượng số ít.",
      },
      {
        prompt:
          "The results of the second trial differed from ___ of the first. (that hoặc those)",
        answer: "those",
        why: "Those of the first thay cho the results of the first trial.",
      },
    ],
  },
  {
    level: "Office",
    id: "deadline-by",
    title: "Hạn chót với by và khoảng kéo dài với until",
    rule: "By nêu thời hạn muộn nhất để hoàn tất việc. Until cho biết trạng thái hoặc hành động tiếp diễn tới một mốc.",
    questions: [
      {
        prompt: "Please submit the signed form ___ noon at the latest.",
        answer: "by",
        others: ["until", "during"],
        why: "Việc nộp đơn cần hoàn tất chậm nhất vào buổi trưa.",
      },
      {
        prompt: "The support desk will stay open ___ six. (by hoặc until)",
        answer: "until",
        why: "Stay open là trạng thái kéo dài đến sáu giờ.",
      },
      {
        prompt: "We need the final numbers ___ Friday at the latest.",
        answer: "by",
        others: ["until", "for"],
        why: "At the latest báo hiệu hạn chót để có đủ số liệu.",
      },
      {
        prompt:
          "Please keep the link active ___ the review ends. (by hoặc until)",
        answer: "until",
        why: "Liên kết phải hoạt động liên tục đến khi đợt rà soát kết thúc.",
      },
    ],
  },
  {
    level: "Office",
    id: "email-attach",
    title: "Mẫu câu gửi tệp và dẫn chiếu email",
    rule: "Trong email, dùng attach something to something và refer to something. Attached có thể đứng trước danh từ để mô tả tài liệu đi kèm.",
    questions: [
      {
        prompt: "I have attached the quote ___ this email.",
        answer: "to",
        others: ["on", "at"],
        why: "Attach đi với giới từ to khi nói tệp được đính vào email.",
      },
      {
        prompt: "Please refer ___ the table on page two. (Điền giới từ.)",
        answer: "to",
        why: "Refer to hướng người đọc đến tài liệu cần xem.",
      },
      {
        prompt: "Please review the ___ spreadsheet before the call.",
        answer: "attached",
        others: ["attach", "attachment"],
        why: "Attached là phân từ dùng như tính từ bổ nghĩa cho spreadsheet.",
      },
      {
        prompt: "I have ___ a revised agenda for tomorrow. (attach)",
        answer: "attached",
        why: "Have đi với phân từ quá khứ attached để báo việc vừa hoàn tất.",
      },
    ],
  },
  {
    level: "Office",
    id: "polite-mind",
    title: "Xin phép và nhờ giúp với would you mind",
    rule: "Dùng Would you mind + V-ing để nhờ người khác làm việc. Dùng Would you mind if I + quá khứ đơn để xin phép một cách lịch sự.",
    questions: [
      {
        prompt: "Would you mind ___ the calendar invite?",
        answer: "resending",
        others: ["resend", "to resend"],
        why: "Sau mind, hành động nhờ người khác làm có dạng V-ing.",
      },
      {
        prompt:
          "Would you mind if I ___ a colleague to the call? (invite, dùng quá khứ đơn)",
        answer: "invited",
        why: "Invited trong cấu trúc if I tạo sắc thái xin phép lịch sự.",
      },
      {
        prompt: "Would you mind ___ me know by lunch?",
        answer: "letting",
        others: ["let", "to let"],
        why: "Cụm let me know chuyển thành letting me know sau mind.",
      },
      {
        prompt: "Would you mind ___ the meeting back an hour? (move)",
        answer: "moving",
        why: "Bỏ e cuối của move rồi thêm ing để có moving.",
      },
    ],
  },
  {
    level: "Kids6",
    id: "have-animal",
    title: "Tả con vật với have và has",
    rule: "Dùng has khi nói về một con vật bằng it. Dùng have với I, you và nhiều con vật.",
    questions: [
      {
        prompt: "My rabbit ___ long ears.",
        answer: "has",
        others: ["have", "am"],
        why: "My rabbit chỉ một chú thỏ nên dùng has.",
      },
      {
        prompt: "Two ducks ___ orange feet. (have hoặc has)",
        answer: "have",
        why: "Two ducks là hai chú vịt nên dùng have.",
      },
      {
        prompt: "I ___ a little fish.",
        answer: "have",
        others: ["has", "is"],
        why: "I luôn dùng have ở hiện tại đơn trong câu này.",
      },
      {
        prompt: "Look at the cat! It ___ a long tail. (have hoặc has)",
        answer: "has",
        why: "It thay cho một chú mèo, vì vậy ta chọn has.",
      },
    ],
  },
  {
    level: "Kids6",
    id: "like-activities",
    title: "Kể sở thích với like và V-ing",
    rule: "Sau like có thể dùng động từ thêm ing để nói về một hoạt động yêu thích. Với he hoặc she, like đổi thành likes ở hiện tại đơn.",
    questions: [
      {
        prompt: "I like ___ pictures after school.",
        answer: "drawing",
        others: ["draws", "drew"],
        why: "Drawing là hoạt động vẽ tranh mà bạn nhỏ thích.",
      },
      {
        prompt: "Ben likes ___ in the pool. (swim, thêm ing)",
        answer: "swimming",
        why: "Swim gấp đôi m cuối rồi thêm ing thành swimming.",
      },
      {
        prompt: "My sister ___ reading comics.",
        answer: "likes",
        others: ["like", "liking"],
        why: "My sister là một người nên like thêm s.",
      },
      {
        prompt: "We like ___ kites in the park. (fly, thêm ing)",
        answer: "flying",
        why: "Fly giữ nguyên y khi thêm ing thành flying.",
      },
    ],
  },
  {
    level: "Kids6",
    id: "lets-play",
    title: "Rủ bạn chơi với let's",
    rule: "Let's đứng trước động từ nguyên mẫu khi rủ nhau cùng làm gì. Thêm not sau let's khi muốn rủ nhau tránh một việc.",
    questions: [
      {
        prompt: "Let's ___ a sandcastle!",
        answer: "build",
        others: ["builds", "building"],
        why: "Sau Let's dùng build để rủ bạn xây lâu đài cát.",
      },
      {
        prompt: "Let's ___ to the park! (go)",
        answer: "go",
        why: "Go giữ nguyên sau Let's.",
      },
      {
        prompt: "The baby is asleep. Let's ___ shout.",
        answer: "not",
        others: ["no", "don't"],
        why: "Let's not shout là lời nhắc nhau đừng hét to.",
      },
      {
        prompt: "Let's ___ a song together! (sing)",
        answer: "sing",
        why: "Let's sing là lời rủ mọi người cùng hát.",
      },
    ],
  },
  {
    level: "Kids3",
    id: "little-pairs",
    title: "Ghép hai hình với and",
    rule: "Người lớn đọc chậm hai tên đồ vật có and ở giữa. Bé chỉ cặp hình có cả hai đồ vật theo đúng thứ tự.",
    questions: [
      {
        prompt: "Người lớn đọc “A cat and a dog.” Bé tìm cặp nào?",
        answer: "🐱 🐶",
        others: ["🐱 🐰", "🐶 🐸"],
        why: "Cat là mèo, dog là chó. And nối hai bạn lại.",
      },
      {
        prompt: "Người lớn đọc “An apple and a banana.” Bé chọn hai quả nhé.",
        answer: "🍎 🍌",
        others: ["🍎 🍐", "🍇 🍌"],
        why: "Apple là táo và banana là chuối.",
      },
      {
        prompt: "Người lớn đọc “A bus and a car.” Bé chỉ hai xe nhé.",
        answer: "🚌 🚗",
        others: ["🚲 🚗", "🚌 🚂"],
        why: "Bus là xe buýt và car là ô tô.",
      },
      {
        prompt: "Người lớn đọc “The sun and a cloud.” Bé chọn hình nào?",
        answer: "☀️ ☁️",
        others: ["☀️ 🌙", "⭐ ☁️"],
        why: "Sun là mặt trời và cloud là đám mây.",
      },
    ],
  },
  {
    level: "Kids3",
    id: "first-next",
    title: "Nghe hai bước với first và then",
    rule: "First báo việc làm trước, then báo việc tiếp theo. Người lớn đọc câu và cho bé chỉ hình hoặc làm động tác theo thứ tự.",
    questions: [
      {
        prompt: "“First clap, then wave.” Bé làm gì trước?",
        answer: "👏 Vỗ tay",
        others: ["👋 Vẫy tay", "🤫 Giữ im lặng"],
        why: "Clap đứng ngay sau first nên bé vỗ tay trước.",
      },
      {
        prompt: "“First wave, then smile.” Bé làm gì sau khi vẫy tay?",
        answer: "😊 Mỉm cười",
        others: ["👏 Vỗ tay", "🦶 Giậm chân"],
        why: "Then smile có nghĩa là sau đó mỉm cười.",
      },
      {
        prompt:
          "“First touch your nose, then touch your ear.” Bé chạm vào đâu trước?",
        answer: "👃 Mũi",
        others: ["👂 Tai", "👁️ Mắt"],
        why: "Nose là mũi. Bé chạm mũi trước rồi mới chạm tai.",
      },
      {
        prompt:
          "“First point to the moon, then point to the star.” Bé chỉ vào đâu sau cùng?",
        answer: "⭐ Ngôi sao",
        others: ["🌙 Mặt trăng", "☀️ Mặt trời"],
        why: "Sau then là the star, tức ngôi sao.",
      },
    ],
  },
  {
    level: "Kids3",
    id: "who-what",
    title: "Hỏi ai và hỏi vật gì",
    rule: "Người lớn đọc câu tiếng Anh rồi hỏi bé. Who hỏi về người, what hỏi về đồ vật hoặc con vật trong các câu này.",
    questions: [
      {
        prompt: "“Mum has a kite. Who has a kite?” Bé chọn ai?",
        answer: "👩 Mẹ",
        others: ["🪁 Diều", "👨 Bố"],
        why: "Who hỏi ai cầm diều. Mum là mẹ.",
      },
      {
        prompt: "“Dad has a hat. What does Dad have?” Bố có gì?",
        answer: "🎩 Mũ",
        others: ["👨 Bố", "👟 Giày"],
        why: "What hỏi món đồ. Hat là mũ.",
      },
      {
        prompt: "“The girl has a doll. Who has a doll?” Ai có búp bê?",
        answer: "👧 Bạn gái",
        others: ["🧸 Gấu bông", "👦 Bạn trai"],
        why: "The girl là bạn gái đang có búp bê.",
      },
      {
        prompt: "“The boy has a duck. What does he have?” Bạn nhỏ có con gì?",
        answer: "🦆 Vịt",
        others: ["👦 Bạn trai", "🐣 Gà con"],
        why: "Duck là vịt. Bé có thể nhắc lại “a duck”.",
      },
    ],
  },
);

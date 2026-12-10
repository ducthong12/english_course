# Hướng dẫn cho LLM cục bộ: tự đánh giá bài học và đề xuất

Tài liệu này dành cho một LLM chạy trên máy (đọc file trong repo hoặc nhận dữ liệu qua prompt). Mục tiêu có hai phần:

- **Phần A – Đánh giá học liệu:** kiểm tra chất lượng từng bài trong `dist/*.js`, chỉ ra lỗi và đề xuất sửa.
- **Phần B – Đánh giá người học:** đọc kết quả luyện tập (`practice_evidence`, `learning`) rồi đề xuất bài tiếp theo.

Nguyên tắc chung cho LLM:

1. Chỉ kết luận từ dữ liệu được đưa vào. Không bịa số liệu, không đoán điểm IELTS.
2. Phân biệt rõ **lỗi chắc chắn** (sai đáp án, sai IPA, trùng phương án) và **góp ý biên tập** (văn phong, độ khó).
3. Trả lời bằng JSON theo schema ở cuối mỗi phần. Phần giải thích cho người dùng viết bằng tiếng Việt.
4. Không đổi vị trí hoặc xoá phần tử trong danh sách: vị trí là ID bài học (xem [catalog.js](../dist/catalog.js)). Bài mới chỉ thêm vào cuối.

---

## 1. Bản đồ dữ liệu

### 1.1 Lộ trình (level)

`A1`, `A2`, `B1`, `B2`, `IELTS`, `Office`, `Kids6` (trẻ 6–10), `Kids3` (trẻ 3–6). Bài mẫu đầu lộ trình ở [course.js](../dist/course.js) (có `minWords` cho bài viết).

### 1.2 Unit – 30 bài mỗi lộ trình

File: [units-basic.js](../dist/units-basic.js) (A1, A2, Kids6), [units-advanced.js](../dist/units-advanced.js) (B1, B2, IELTS), [units-applied.js](../dist/units-applied.js) (Office, Kids3).

Mỗi unit là một mảng theo vị trí:

| # | Trường | Ý nghĩa |
|---|---|---|
| 0 | `title` | Tên chủ đề |
| 1 | `word` | Từ khoá |
| 2 | `ipa` | IPA của từ khoá |
| 3 | `meaning` | Nghĩa tiếng Việt |
| 4 | `example` | Câu ví dụ có chứa `word` |
| 5 | `transcript` | Đoạn nghe |
| 6 | `question` | Câu hỏi nghe hiểu |
| 7 | `answer` | Đáp án đúng |
| 8–9 | `wrong1`, `wrong2` | Phương án nhiễu |
| 10 | `writing` | Đề viết (tiếng Việt). Nếu có “N từ/words” thì N là số từ tối thiểu |
| 11 | `picture` | (tuỳ chọn) ảnh cho Kids |

Unit thứ `i` (đếm từ 1) sinh ra các bài `vocab-i`, `listen-i`, `writing-i`, `speaking-i`.

Số từ tối thiểu mặc định khi đề không ghi (xem `unitCourse` trong [study.js](../dist/study.js)): A1 6, A2 12, B1 20, B2 25, IELTS 30, Office 12, Kids6 5, Kids3 0.

### 1.3 Hội thoại Speaking

[dialogues-basic.js](../dist/dialogues-basic.js), [dialogues-advanced.js](../dist/dialogues-advanced.js), [dialogues-applied.js](../dist/dialogues-applied.js). `window.dialogues[level][i]` là 4 lượt nói, cùng vị trí với unit `i` → phải cùng chủ đề với unit đó.

### 1.4 Ngữ pháp

[grammar-basic.js](../dist/grammar-basic.js), [grammar-intermediate.js](../dist/grammar-intermediate.js), [grammar-applied.js](../dist/grammar-applied.js), [grammar-book.js](../dist/grammar-book.js), [grammar-practice.js](../dist/grammar-practice.js).

```js
{ level, id, title, rule, source?,
  questions: [{ prompt, answer, others?, also?, why }] }
```

- Có `others` → trắc nghiệm. Không có `others` → người học gõ đáp án; chấm bằng so khớp sau khi bỏ dấu câu, viết thường (`normalizedAnswer`). `also` là các đáp án gõ khác vẫn đúng.
- Bài: `g-<id>-<n>`.

### 1.5 Đọc – nghe

[reading-data.js](../dist/reading-data.js): `{ id, level, title, vi, sentences: [[en, vi]], question/answer/others | questions: [{question, answer, others, why}], task? }`.

### 1.6 Writing 1

[writing-book.js](../dist/writing-book.js): `{ id, title, level, unit, pages, guide, prompt, minWords, checklist[] }`. Hoàn thành khi đủ `minWords` và tích hết checklist – **không chấm chất lượng**.

### 1.7 Dữ liệu người học

- `practice_evidence` ([0001_evidence.sql](../drizzle/0001_evidence.sql)): `level, skill, question, day, lesson, topic, correct (0/1), seen_at`. Chỉ ghi **lượt đầu mỗi ngày UTC** cho mỗi câu. API: `GET /api/account/evidence?level=…` trả 1.000 lượt gần nhất.
- `learning` ([0000_accounts.sql](../drizzle/0000_accounts.sql)): cột `skill` thực chất là **ID bài**, `completed`, `draft` (bài viết, hoặc JSON điểm speaking `{lượt: %}`).
- Khách chưa đăng nhập: `localStorage["lingo-guest-evidence-v1-<level>"]`.

Giá trị `skill`/`topic` trong evidence:

| skill | topic | Nguồn | Đúng khi |
|---|---|---|---|
| grammar | id chủ điểm | study.js | Lần trả lời đầu khớp đáp án |
| grammar / vocab… | `intro` | app.js | Câu hỏi của bài mở đầu lộ trình (course.js) |
| vocab | `meaning` / `pictures` | study.js | Chọn đúng nghĩa/hình |
| listen | `comprehension` | app.js (unit), reading.js (bài đọc) | Chọn đúng |
| speaking | `dictation` | speaking.js | Nghe chép một lượt hội thoại khớp ≥ 80% từ |
| speaking | `read-aloud` | speaking.js | Vosk nhận dạng khớp ≥ 80% từ |
| writing | – | – | Không có evidence, chỉ có `completed` + `draft` |

---

## 2. Phần A – Đánh giá học liệu

### 2.1 Kiểm tra máy móc (làm trước, không cần LLM)

Chạy [scripts/precheck.mjs](../scripts/precheck.mjs):

```sh
pnpm precheck                                  # toàn bộ, in JSON ra stdout
node scripts/precheck.mjs --level B1 > precheck.json
```

Kết quả có dạng `{ checked, summary: {error, warning}, issues: [{severity, file, lesson, field, problem, value?}] }`. Có `error` thì exit code là 1. Đưa các `issues` của đúng bài đang chấm vào prompt (biến `{precheck_json}` ở mục 2.4).

**Error** (lỗi chắc chắn):

- Unit thiếu một trong 11 trường bắt buộc hoặc có chuỗi rỗng.
- `answer`, `wrong1`, `wrong2` trùng nhau. Phép so chỉ bỏ hoa/thường và khoảng trắng, **giữ dấu câu**, vì có câu ngữ pháp chỉ khác nhau ở dấu phẩy.
- `ipa` không nằm giữa hai dấu `/`.
- Số hội thoại khác số unit trong cùng level, hoặc hội thoại không có đúng 4 lượt.
- Câu ngữ pháp trắc nghiệm có đáp án trùng phương án nhiễu, hoặc đáp án phụ `also` nằm trong `others`.
- Trùng `id` chủ điểm ngữ pháp, bài đọc hoặc Writing 1; `level` không tồn tại.
- Bài đọc thiếu cặp câu Anh–Việt hoặc thiếu question/answer/others.
- Writing 1 thiếu trường, `minWords` không dương, checklist rỗng.
- Bài mở đầu (course.js) có chỉ số đáp án nằm ngoài danh sách.

**Warning** (cần người hoặc LLM xem lại):

- `example` có thể không chứa `word`. Script so theo gốc từ, nên dạng bất quy tắc (buy → bought) sẽ bị báo nhầm.
- Câu ngữ pháp dạng gõ không có chỗ trống `___`.
- Đề Writing 1 ghi “Viết N câu” nhưng `minWords` > N × 15.

### 2.2 Tiêu chí chấm bằng LLM (thang 1–5)

| Mã | Tiêu chí | Câu hỏi LLM tự đặt ra |
|---|---|---|
| `answerable` | Trả lời được từ nguồn | Đáp án có suy ra được **chỉ** từ `transcript`/`sentences` không? |
| `single_key` | Một đáp án duy nhất | Có phương án nhiễu nào cũng đúng hoặc đúng một phần không? |
| `distractor` | Nhiễu hợp lý | Nhiễu có xuất hiện/liên quan đến đoạn văn (không lộ liễu) không? |
| `level_fit` | Hợp trình độ | Độ dài câu, từ vựng, ngữ pháp có khớp CEFR của level? (bảng 2.3) |
| `accuracy` | Đúng ngôn ngữ | Ngữ pháp tiếng Anh, IPA, nghĩa tiếng Việt, lời giải thích `why`/`explain` có đúng không? |
| `coherence` | Nhất quán | Unit, hội thoại, bài viết cùng vị trí có cùng chủ đề và từ khoá không? |
| `vi_quality` | Tiếng Việt | Đề và giải thích tiếng Việt rõ, tự nhiên, không dịch máy? |
| `task_clarity` | Đề viết rõ | Người học biết phải viết gì, bao nhiêu câu/từ? Có khớp `minWords`? |

Quy ước điểm: 5 = không cần sửa, 4 = góp ý nhỏ, 3 = nên sửa, 2 = sai một phần, 1 = sai/không dùng được. Bất kỳ tiêu chí nào ≤ 2 → `severity: "error"`.

### 2.3 Mốc độ khó tham khảo

| Level | Câu trong transcript | Đặc điểm cần thấy |
|---|---|---|
| Kids3 | 1–2 câu, 3–6 từ | Danh từ cụ thể, hành động nhìn thấy được |
| Kids6, A1 | 3 câu, ≤ 10 từ | Hiện tại đơn, there is/are, can |
| A2 | 3–4 câu | Quá khứ đơn, so sánh, liên từ so/because |
| B1 | 3–5 câu, có mệnh đề phụ | Hiện tại hoàn thành, câu điều kiện loại 1, bị động đơn giản |
| B2 | 4–5 câu, lập luận | Điều kiện loại 2/3, mệnh đề quan hệ, suy luận nguyên nhân |
| IELTS | 4–5 câu học thuật | Danh từ hoá, hedging, số liệu, đánh giá bằng chứng |
| Office | 3–4 câu | Hạn chót, yêu cầu lịch sự, email xác nhận |

Đây là mốc biên tập của dự án, không phải chuẩn chính thức. Khi không chắc, đánh `level_fit: 4` kèm ghi chú thay vì hạ điểm.

### 2.4 Prompt mẫu (một unit)

```
SYSTEM: Bạn là biên tập viên học liệu tiếng Anh cho người Việt. Chỉ dựa vào dữ liệu được cung cấp. Trả về đúng JSON theo schema, không thêm chữ ngoài JSON.

USER:
Level: {level}  Vị trí: {index}
Unit: {unit_json}
Hội thoại cùng vị trí: {dialogue_json}
Kết quả kiểm tra máy móc: {precheck_json}
Chấm theo tiêu chí: answerable, single_key, distractor, level_fit, accuracy, coherence, vi_quality, task_clarity.
```

### 2.5 Schema kết quả – học liệu

```json
{
  "lesson": "A1/listen-3",
  "file": "dist/units-basic.js",
  "scores": { "answerable": 5, "single_key": 5, "distractor": 4, "level_fit": 5,
              "accuracy": 5, "coherence": 5, "vi_quality": 4, "task_clarity": 4 },
  "issues": [
    {
      "field": "wrong2",
      "severity": "error | warning | suggestion",
      "problem": "Mô tả ngắn bằng tiếng Việt",
      "evidence": "Trích nguyên văn đoạn gây ra vấn đề",
      "fix": "Giá trị đề xuất thay thế (giữ đúng kiểu dữ liệu)"
    }
  ],
  "verdict": "ok | revise | rewrite"
}
```

Quy tắc `verdict`: có `error` → `revise`; ≥ 3 tiêu chí ≤ 2 → `rewrite`; còn lại `ok`.

### 2.6 Báo cáo tổng hợp

Gom theo level: số bài `ok/revise/rewrite`, 10 lỗi nặng nhất, tiêu chí có điểm trung bình thấp nhất. Đề xuất ưu tiên sửa theo thứ tự: `accuracy` → `single_key`/`answerable` → `coherence` → còn lại.

---

## 3. Phần B – Đánh giá người học và đề xuất

### 3.1 Cách ứng dụng đang gợi ý (để LLM không mâu thuẫn)

[adaptive.js](../dist/adaptive.js) chạy Bayesian Knowledge Tracing cho từng nhóm `skill|topic`:

- `p0 = 0.35`, học `0.10`, đoán đúng `0.30`, sơ suất `0.12` (chưa hiệu chỉnh).
- Xếp hạng: **yếu** (`p < 0.65`, sai ≥ 2, ≥ 3 câu khác nhau) → **vừa sai lượt cuối** → **quá 7 ngày chưa ôn** → còn lại theo `p` tăng dần.
- Thêm một gợi ý “thử kỹ năng mới” cho grammar/listen/vocab chưa có dữ liệu.

LLM nên dùng lại các con số `p` này (hoặc tự tính theo công thức trên) thay vì tự đặt ngưỡng khác.

### 3.2 Đầu vào cho LLM

```json
{
  "level": "B1",
  "now": "2026-12-10",
  "evidence": [ { "skill": "grammar", "topic": "present-perfect", "lessonId": "g-present-perfect-2",
                  "questionId": "present-perfect-2", "correct": false, "at": 1765300000000 } ],
  "completed": ["vocab-1", "listen-1", "book-05"],
  "drafts": { "book-05": "…bài viết…", "speaking-3": "{\"0\":72,\"2\":85}" },
  "bkt": [ { "skill": "grammar", "topic": "present-perfect", "p": 0.41, "count": 4, "wrong": 3 } ],
  "catalog_summary": { "grammar": 40, "vocab": 31, "listen": 35, "writing": 39, "speaking": 30 }
}
```

`bkt` và `catalog_summary` nên do code tính sẵn (LLM nhỏ tính toán kém).

### 3.3 Những gì được và không được kết luận

| Kỹ năng | Được nói | Không được nói |
|---|---|---|
| Grammar, vocab, listen | Tỷ lệ đúng lượt đầu, chủ điểm yếu theo `p` | “Đã thành thạo” khi < 3 câu khác nhau |
| Dictation | Từ hay thiếu/sai khi nghe chép | Khả năng nghe tổng quát |
| Speaking | Mức khớp từ sau nhận dạng | Phát âm, trọng âm, ngữ điệu, độ trôi chảy |
| Writing | Nhận xét bản nháp: đủ ý theo đề, lỗi ngữ pháp cụ thể, độ dài so với `minWords` | Band IELTS hay điểm số chính thức |
| Bài chỉ có `completed` | Đã mở/hoàn thành | Mức thành thạo |

### 3.4 Đánh giá bài viết (draft)

Với mỗi draft Writing, LLM nhận thêm `prompt`, `minWords`, `checklist` (Writing 1) hoặc `writing` (unit). Chấm 1–5:

- `task`: trả lời đủ các ý đề yêu cầu (liệt kê ý thiếu).
- `grammar`: tối đa 3 lỗi tiêu biểu, mỗi lỗi có câu gốc → câu sửa.
- `vocab`: có dùng từ khoá của unit không; 1–2 từ nên thay.
- `checklist`: từng mục đạt/chưa đạt, kèm trích dẫn.

Không viết lại cả bài. Chỉ sửa câu trích dẫn.

### 3.5 Quy tắc đề xuất

1. Tối đa **3** đề xuất, mỗi đề xuất trỏ tới **một ID bài có thật** trong catalog.
2. Thứ tự ưu tiên giống adaptive.js (yếu → vừa sai → đến hạn ôn → luyện tiếp), sau đó mới tới kỹ năng chưa có dữ liệu.
3. Chủ điểm yếu → chọn bài **cùng chủ điểm chưa làm**; hết bài thì đề xuất ôn lý thuyết (`rule`) + bài sai gần nhất.
4. `speaking|read-aloud` < 80% → đề xuất nghe chép (`speaking|dictation`) cùng hội thoại trước khi đọc lại.
5. Nếu có dữ liệu < 5 lượt: nói rõ “chưa đủ dữ liệu”, đề xuất bài khởi đầu thay vì nhận xét.

### 3.6 Schema kết quả – người học

```json
{
  "level": "B1",
  "data_sufficiency": "low | medium | high",
  "strengths": [ { "skill": "vocab", "topic": "meaning", "evidence": "đúng 9/10 lượt đầu" } ],
  "weaknesses": [ { "skill": "grammar", "topic": "present-perfect", "p": 0.41, "evidence": "sai 3/4 lượt đầu" } ],
  "writing_feedback": [ { "lesson": "book-05", "task": 3, "grammar": 3, "vocab": 4,
                          "fixes": [ { "original": "…", "corrected": "…", "why": "…" } ] } ],
  "recommendations": [
    { "lessonId": "g-present-perfect-3", "skill": "grammar", "reason": "Củng cố chủ điểm", "why_vi": "…" }
  ],
  "message_vi": "2–3 câu nhắn cho người học, giọng khích lệ, không phóng đại."
}
```

Nhãn `reason` dùng đúng các nhãn ứng dụng đang hiện: `Củng cố chủ điểm`, `Kiểm tra lại`, `Ôn sau một tuần`, `Luyện tiếp`, `Thử kỹ năng mới`, `Bài khởi đầu`.

---

## 4. Chọn và cấu hình mô hình (Qwen 3.5 / Qwen 4.0)

- Mô hình hội thoại mặc định trong [server.py](../server.py) là Qwen2.5-0.5B-Instruct, trả lời tối đa 140 token: **chỉ đủ cho hội thoại**. Phần A/B nên dùng model đánh giá riêng (Qwen 3.5 hoặc 4.0), chạy bằng một tiến trình khác, không thay model tutor.
- Kích thước: bản ~7–9B là mức tối thiểu để chấm đúng ngữ pháp và tiếng Việt; bản 14B trở lên cho Phần A (bắt lỗi đáp án, IPA) đáng tin hơn. Bản < 4B chỉ nên dùng cho Phần B khi `bkt` đã được code tính sẵn.
- **Chế độ suy nghĩ (thinking):** nếu model có chế độ này, bật cho Phần A (cần suy luận đáp án duy nhất), tắt cho Phần B (để nhanh). Luôn cắt bỏ khối `<think>…</think>` trước khi parse JSON. Cách bật/tắt khác nhau giữa các phiên bản, xem model card của đúng bản đang dùng.
- **Chat template:** `chat_prompt` trong server.py tự ghép ChatML (`<|im_start|>`). Với model mới, nên dùng template nhúng trong GGUF (`llama-server --jinja` rồi gọi `/v1/chat/completions`) thay vì tự ghép chuỗi, để không lệch với template của model.
- Ép đúng schema: `llama-server` nhận `response_format` kiểu `json_schema`; `llama-cli` dùng `--json-schema` hoặc `--grammar-file`. Đặt `temperature` thấp (0–0.3) khi chấm.
- Đủ token đầu ra: một kết quả Phần A cần khoảng 400–800 token, Phần B khoảng 600–1.200 token; nếu bật thinking thì cộng thêm phần suy nghĩ.
- Gửi **một bài mỗi lượt**, kèm `issues` từ precheck của đúng bài đó; đừng gửi cả file.
- Kiểm tra lại đầu ra bằng code: `lessonId` có trong catalog không, `fix` có giữ đúng kiểu dữ liệu không. Đề xuất sai ID thì bỏ. Sau khi áp dụng `fix`, chạy lại `pnpm precheck`.
- LLM chỉ đề xuất. Sửa học liệu vẫn do người biên tập duyệt, và không được đổi thứ tự phần tử (vị trí = ID bài, tiến độ người học gắn vào đó).

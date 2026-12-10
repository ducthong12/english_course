// Mechanical content checks from docs/LLM-EVALUATION.md §2.1.
// Usage: node scripts/precheck.mjs [--level A1] > precheck.json
// Exit code 1 when any "error" is found.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const files = [
  "course.js", "data-init.js",
  "grammar-basic.js", "grammar-intermediate.js", "grammar-applied.js", "grammar-book.js", "grammar-practice.js",
  "units-basic.js", "units-advanced.js", "units-applied.js",
  "dialogues-basic.js", "dialogues-advanced.js", "dialogues-applied.js",
  "writing-book.js", "reading-data.js",
];
const window = {};
const ctx = vm.createContext({ window });
const origin = { units: {}, dialogues: {}, grammar: new Map() };
for (const f of files) {
  const before = { units: Object.keys(window.units || {}), dialogues: Object.keys(window.dialogues || {}), g: window.grammarBank?.length ?? 0 };
  vm.runInContext(readFileSync(dist + f, "utf8"), ctx, { filename: f });
  for (const k of Object.keys(window.units || {})) if (!before.units.includes(k)) origin.units[k] = f;
  for (const k of Object.keys(window.dialogues || {})) if (!before.dialogues.includes(k)) origin.dialogues[k] = f;
  for (const t of (window.grammarBank || []).slice(before.g)) origin.grammar.set(t, f);
}

const onlyLevel = process.argv.includes("--level") ? process.argv[process.argv.indexOf("--level") + 1] : null;
const want = (level) => !onlyLevel || level === onlyLevel;
const issues = [];
const add = (severity, file, lesson, field, problem, value) =>
  issues.push({ severity, file: "dist/" + file, lesson, field, problem, ...(value === undefined ? {} : { value }) });
const norm = (s) => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?;:"“”]/g, "").replace(/\s+/g, " ").trim();
const blank = (v) => typeof v !== "string" || !v.trim();
// Options may differ only by punctuation (e.g. commas in relative clauses), so keep it when comparing.
const same = (s) => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
const dupes = (list) => list.map(same).filter((v, i, a) => a.indexOf(v) !== i);

// ponytail: stem heuristic (drop last 1–2 letters), so irregular forms (buy→bought) show as warnings.
function exampleHasWord(word, example) {
  const ex = norm(example);
  return norm(word).split(" ").every((w) => ex.includes(w.length > 4 ? w.slice(0, -2) : w.length > 3 ? w.slice(0, -1) : w));
}

// Course intro lessons (course.js)
for (const [level, c] of Object.entries(window.courses)) {
  if (!want(level)) continue;
  if (!c.choices?.[c.answer]) add("error", "course.js", level + "/intro", "answer", "Chỉ số đáp án nằm ngoài danh sách choices", c.answer);
  if (!c.grammarChoices?.[c.grammarAnswer]) add("error", "course.js", level + "/intro", "grammarAnswer", "Chỉ số đáp án ngữ pháp nằm ngoài danh sách", c.grammarAnswer);
  for (const [f, list] of [["choices", c.choices], ["grammarChoices", c.grammarChoices]])
    if (list && dupes(list).length) add("error", "course.js", level + "/intro", f, "Phương án trùng nhau", dupes(list));
}

// Units + dialogues
const FIELDS = ["title", "word", "ipa", "meaning", "example", "transcript", "question", "answer", "wrong1", "wrong2", "writing"];
for (const [level, units] of Object.entries(window.units)) {
  if (!want(level)) continue;
  const file = origin.units[level];
  units.forEach((row, i) => {
    const id = `${level}/unit-${i + 1}`;
    const u = Object.fromEntries(FIELDS.map((f, k) => [f, row[k]]));
    for (const f of FIELDS) if (blank(u[f])) add("error", file, id, f, "Trường bắt buộc bị thiếu hoặc rỗng");
    if (row.length > 12) add("error", file, id, "row", "Unit có hơn 12 phần tử", row.length);
    const d = dupes([u.answer, u.wrong1, u.wrong2]);
    if (d.length) add("error", file, id, "answer", "Đáp án trùng với phương án nhiễu", d);
    if (!blank(u.ipa) && !/^\/.+\/$/.test(u.ipa.trim())) add("error", file, id, "ipa", "IPA phải nằm giữa hai dấu /", u.ipa);
    if (!blank(u.word) && !blank(u.example) && !exampleHasWord(u.word, u.example))
      add("warning", file, id, "example", `Câu ví dụ có thể không chứa từ khoá "${u.word}"`, u.example);
  });
  const dialogues = window.dialogues[level];
  if (!dialogues) { add("error", file, level, "dialogues", "Không có hội thoại cho level này"); continue; }
  if (dialogues.length !== units.length)
    add("error", origin.dialogues[level], level, "dialogues", `Số hội thoại (${dialogues.length}) khác số unit (${units.length})`);
  dialogues.forEach((turns, i) => {
    if (!Array.isArray(turns) || turns.length !== 4 || turns.some(blank))
      add("error", origin.dialogues[level], `${level}/speaking-${i + 1}`, "turns", "Hội thoại phải có đúng 4 lượt không rỗng", turns?.length);
  });
}

// Grammar
const topicIds = new Map();
for (const t of window.grammarBank) {
  if (!want(t.level)) continue;
  const file = origin.grammar.get(t);
  if (topicIds.has(t.id)) add("error", file, "g-" + t.id, "id", "Trùng id chủ điểm với " + topicIds.get(t.id));
  topicIds.set(t.id, file);
  for (const f of ["level", "id", "title", "rule"]) if (blank(t[f])) add("error", file, "g-" + t.id, f, "Trường bắt buộc bị thiếu hoặc rỗng");
  if (!window.courses[t.level]) add("error", file, "g-" + t.id, "level", "Level không tồn tại", t.level);
  const prompts = (t.questions || []).map((q) => q.prompt);
  if (dupes(prompts).length) add("error", file, "g-" + t.id, "questions", "Câu hỏi trùng nhau", dupes(prompts));
  (t.questions || []).forEach((q, i) => {
    const id = `g-${t.id}-${i + 1}`;
    for (const f of ["prompt", "answer", "why"]) if (blank(q[f])) add("error", file, id, f, "Trường bắt buộc bị thiếu hoặc rỗng");
    if (q.others) {
      if (dupes([q.answer, ...q.others]).length) add("error", file, id, "others", "Đáp án hoặc phương án nhiễu bị trùng", dupes([q.answer, ...q.others]));
      for (const a of q.also || []) if (q.others.map(norm).includes(norm(a))) add("error", file, id, "also", "Đáp án phụ lại nằm trong phương án nhiễu", a);
    } else if (!blank(q.prompt) && !q.prompt.includes("___")) {
      add("warning", file, id, "prompt", "Câu gõ đáp án không có chỗ trống ___", q.prompt);
    }
  });
}

// Readings
const readingIds = new Set();
for (const r of window.readings) {
  if (!want(r.level)) continue;
  const id = "story-" + r.id;
  if (readingIds.has(r.id)) add("error", "reading-data.js", id, "id", "Trùng id bài đọc");
  readingIds.add(r.id);
  if (!window.courses[r.level]) add("error", "reading-data.js", id, "level", "Level không tồn tại", r.level);
  for (const f of ["title", "vi"]) if (blank(r[f])) add("error", "reading-data.js", id, f, "Trường bắt buộc bị thiếu hoặc rỗng");
  (r.sentences || []).forEach((s, i) => {
    if (!Array.isArray(s) || s.length !== 2 || s.some(blank)) add("error", "reading-data.js", id, `sentences[${i}]`, "Mỗi câu cần cặp [tiếng Anh, tiếng Việt]");
  });
  if (!r.sentences?.length) add("error", "reading-data.js", id, "sentences", "Bài đọc không có câu nào");
  (r.questions || [r]).forEach((q, i) => {
    const f = r.questions ? `questions[${i}]` : "question";
    if (blank(q.question) || blank(q.answer) || !q.others?.length) add("error", "reading-data.js", id, f, "Câu hỏi thiếu question/answer/others");
    else if (dupes([q.answer, ...q.others]).length) add("error", "reading-data.js", id, f, "Đáp án hoặc phương án nhiễu bị trùng", dupes([q.answer, ...q.others]));
  });
}

// Writing 1
const VI_NUM = { một: 1, hai: 2, ba: 3, bốn: 4, năm: 5, sáu: 6, bảy: 7, tám: 8 };
const bookIds = new Set();
for (const b of window.writingBook) {
  if (!want(b.level)) continue;
  if (bookIds.has(b.id)) add("error", "writing-book.js", b.id, "id", "Trùng id bài viết");
  bookIds.add(b.id);
  if (!window.courses[b.level]) add("error", "writing-book.js", b.id, "level", "Level không tồn tại", b.level);
  for (const f of ["title", "guide", "prompt", "pages"]) if (blank(b[f])) add("error", "writing-book.js", b.id, f, "Trường bắt buộc bị thiếu hoặc rỗng");
  if (!(b.minWords > 0)) add("error", "writing-book.js", b.id, "minWords", "minWords phải là số dương", b.minWords);
  if (!b.checklist?.length || b.checklist.some(blank)) add("error", "writing-book.js", b.id, "checklist", "Checklist rỗng hoặc có mục rỗng");
  // ponytail: ~15 words per sentence ceiling; tune if long-sentence prompts trip it.
  const m = String(b.prompt).toLowerCase().match(/viết (\d+|một|hai|ba|bốn|năm|sáu|bảy|tám)(?: (?:đến|hoặc) (\d+|hai|ba|bốn|năm|sáu|bảy|tám))? câu(?! hỏi)/);
  if (m) {
    const most = Number(VI_NUM[m[2] ?? m[1]] ?? m[2] ?? m[1]);
    if (b.minWords > most * 15) add("warning", "writing-book.js", b.id, "minWords", `Đề yêu cầu tối đa ${most} câu nhưng minWords = ${b.minWords}`, b.prompt);
  }
}

const count = (s) => issues.filter((i) => i.severity === s).length;
console.log(JSON.stringify({
  checked: {
    levels: Object.keys(window.units).filter(want),
    units: Object.entries(window.units).filter(([l]) => want(l)).reduce((n, [, u]) => n + u.length, 0),
    grammarTopics: topicIds.size,
    readings: readingIds.size,
    writingBook: bookIds.size,
  },
  summary: { error: count("error"), warning: count("warning") },
  issues,
}, null, 2));
process.exitCode = count("error") ? 1 : 0;

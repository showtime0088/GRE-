const days = [
  { label: "26", muted: true },
  { label: "27", muted: true },
  { label: "28", muted: true },
  { label: "29", muted: true },
  { label: "30", muted: true },
  { label: "01", done: true },
  { label: "02" },
  { label: "03" },
  { label: "04" },
  { label: "05" },
  { label: "06" },
  { label: "07" },
  { label: "08" },
  { label: "09" },
  { label: "10" },
  { label: "11" },
  { label: "12" },
  { label: "13" },
  { label: "14" },
  { label: "15" },
  { label: "16" },
  { label: "17" },
  { label: "18" },
  { label: "19" },
  { label: "20" },
  { label: "21" },
  { label: "22" },
  { label: "23" },
  { label: "24" },
  { label: "25" },
  { label: "26" },
  { label: "27" },
  { label: "28" },
  { label: "29" },
  { label: "30", today: true },
];

const calendarGrid = document.querySelector("#calendar-grid");
const checkinButton = document.querySelector("#checkin-button");
const checkinText = document.querySelector("#checkin-text");
const searchForm = document.querySelector("#question-search");
const searchInput = searchForm.querySelector("input");
const searchButton = searchForm.querySelector("button");
const searchResult = document.querySelector("#search-result");
const taskStatus = document.querySelector("#task-status");

days.forEach((day) => {
  const item = document.createElement("span");
  item.textContent = day.label;
  if (day.muted) item.classList.add("muted");
  if (day.done) item.classList.add("done");
  if (day.today) item.classList.add("today");
  calendarGrid.appendChild(item);
});

checkinButton.addEventListener("click", () => {
  const today = calendarGrid.querySelector(".today");
  today.classList.add("done");
  today.classList.remove("today");
  checkinButton.textContent = "今日已打卡";
  checkinButton.disabled = true;
  checkinText.textContent = "已连续学习 2 天";
});

function runSearch() {
  const keyword = searchInput.value.trim();
  if (!keyword) {
    searchResult.textContent = "输入关键词后可检索题库、解析和错题记录。";
    searchInput.focus();
    return;
  }
  searchResult.textContent = `已为你找到与「${keyword}」相关的 24 道题、6 篇解析和 3 个词汇考点。`;
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  runSearch();
});

searchButton.addEventListener("click", () => {
  runSearch();
});

document.querySelectorAll("[data-task]").forEach((button) => {
  button.addEventListener("click", () => {
    taskStatus.textContent = `已选择：${button.dataset.task}。系统将按正确率自动调整下一组难度。`;
  });
});

document.querySelectorAll("[data-module]").forEach((card) => {
  card.addEventListener("click", () => {
    taskStatus.textContent = `已进入「${card.querySelector("h3").textContent}」模块，可继续接入真实题库接口。`;
  });
});

document.querySelector("[data-open='practice']").addEventListener("click", () => {
  document.querySelector("#practice").scrollIntoView({ behavior: "smooth", block: "start" });
  searchInput.focus({ preventScroll: true });
});

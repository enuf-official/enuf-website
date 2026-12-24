import { categories, notices } from "./notice-data.js";

const locale = document.documentElement.lang;
const englishDate = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });
const filters = document.querySelector(".filters");
const list = document.querySelector("#notice-list");
const count = document.querySelector("#notice-count");
const template = document.querySelector("#notice-template");
const dialog = document.querySelector("#notice-dialog");
const detailCategory = document.querySelector("#detail-category");
const detailDate = document.querySelector("#detail-date");
const detailTitle = document.querySelector("#detail-title");
const detailBody = document.querySelector("#detail-body");
const noticeById = new Map(notices.map((notice) => [notice.id, notice]));
const orderedNotices = [...notices].sort((first, second) =>
  Number(Boolean(second.pinned)) - Number(Boolean(first.pinned)) || second.date.localeCompare(first.date)
);

function setDate(element, date) {
  element.dateTime = date;
  const formatted = locale === "ko" ? date.replaceAll("-", ".") : englishDate.format(new Date(date));
  element.textContent = `${formatted} UTC`;
}

function renderNotices(category) {
  const matching = orderedNotices.filter((notice) => category === "all" || notice.category === category);
  const rows = matching.map((notice) => {
    const row = template.content.cloneNode(true);
    const button = row.querySelector(".notice-row");
    const type = categories[notice.category];
    button.dataset.noticeId = notice.id;
    button.dataset.category = notice.category;
    button.classList.toggle("is-pinned", Boolean(notice.pinned));
    const icon = notice.pinned ? "pin" : type.icon;
    row.querySelector(".notice-icon use").setAttribute("href", `/assets/animal-defense-notices/icons.svg#icon-${icon}`);
    row.querySelector(".badge").textContent = type.label[locale];
    row.querySelector(".pinned-label").hidden = !notice.pinned;
    row.querySelector(".notice-title").textContent = notice[locale].title;
    setDate(row.querySelector("time"), notice.date);
    return row;
  });

  list.replaceChildren(...rows);
  const total = matching.length;
  count.textContent = locale === "ko" ? `총 ${total}건` : `${total} ${total === 1 ? "notice" : "notices"}`;
  if (matching.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-message";
    empty.textContent = locale === "ko" ? "이 분류에 등록된 공지가 없습니다." : "There are no notices in this category.";
    list.append(empty);
  }
}

filters.addEventListener("click", (event) => {
  const selected = event.target.closest(".filter");
  if (!selected || selected.getAttribute("aria-pressed") === "true") return;

  filters.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
  selected.setAttribute("aria-pressed", "true");
  renderNotices(selected.dataset.category);
});

function textElement(tag, text) {
  const element = document.createElement(tag);
  text.split(/\*\*([^*]+)\*\*/g).forEach((part, index) => {
    if (index % 2 === 0) return element.append(part);
    const strong = document.createElement("strong");
    strong.textContent = part;
    element.append(strong);
  });
  return element;
}

function renderBlock(block) {
  if (typeof block === "string") return textElement("p", block);
  if (block.heading) return textElement("h3", block.heading);
  if (block.items) {
    const list = document.createElement("ul");
    list.append(...block.items.map((item) => textElement("li", item)));
    return list;
  }

  const table = document.createElement("table");
  table.createCaption().textContent = block.caption;
  const header = table.createTHead().insertRow();
  for (const column of block.columns) {
    const cell = textElement("th", column);
    cell.scope = "col";
    header.append(cell);
  }
  const body = table.createTBody();
  for (const cells of block.rows) {
    const row = body.insertRow();
    for (const value of cells) row.insertCell().textContent = value;
  }
  return table;
}

list.addEventListener("click", (event) => {
  const row = event.target.closest("[data-notice-id]");
  if (!row) return;

  const notice = noticeById.get(row.dataset.noticeId);
  const { title, body } = notice[locale];
  detailCategory.dataset.category = notice.category;
  detailCategory.textContent = categories[notice.category].label[locale];
  setDate(detailDate, notice.date);
  detailTitle.textContent = title;
  detailBody.replaceChildren(...body.map(renderBlock));
  dialog.showModal();
  detailTitle.focus();
  dialog.scrollTop = 0;
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

renderNotices("all");

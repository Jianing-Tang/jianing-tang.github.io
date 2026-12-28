// 首页只从 profile.js 读取个人资料；论文顺序保持原数组顺序。
const person = window.profile || {};
if (person.english) document.title = person.english;

document.querySelectorAll("[data-field]").forEach(node => {
  const value = person[node.dataset.field];
  if (value) node.textContent = value;
});

const role = document.getElementById("role");
role.textContent = [person.role, person.institution].filter(Boolean).join(" · ");
role.hidden = !role.textContent;
document.getElementById("year").textContent = new Date().getFullYear();

// 无照片或加载失败时取消双栏，避免空白和破图。
const intro = document.getElementById("home");
const portrait = document.getElementById("portrait");
function removePortrait() {
  portrait.remove();
  intro.classList.add("no-photo");
}
if (person.photo) {
  portrait.src = person.photo;
  portrait.onerror = removePortrait;
} else {
  removePortrait();
}

document.querySelectorAll("[data-link]").forEach(link => {
  const key = link.dataset.link;
  const value = (person[key] || "").trim();
  if (!value) return;
  if (key === "email") {
    link.href = "mailto:" + value;
  } else if (/^https:\/\//i.test(value)) {
    link.href = value;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else if (key === "cv" && !value.includes(":") && !value.startsWith("/")) {
    link.href = value;
  } else {
    return;
  }
  link.hidden = false;
});
const linksBox = document.querySelector(".inline-links");
if (![...linksBox.querySelectorAll("a")].some(link => !link.hidden)) linksBox.hidden = true;

function appendText(parent, tag, value, className) {
  const node = document.createElement(tag);
  node.textContent = value || "";
  if (className) node.className = className;
  parent.append(node);
  return node;
}

// 作者字符串原样保留，只对本人姓名添加字重。
function appendAuthors(parent, value) {
  const node = document.createElement("p");
  node.className = "paper-authors";
  const parts = (value || "").split("Jianing Tang");
  parts.forEach((part, index) => {
    if (index) appendText(node, "strong", "Jianing Tang", "own-name");
    node.append(document.createTextNode(part));
  });
  parent.append(node);
}

let paperCount = 0;
for (const paper of person.publications || []) {
  if (!paper.title) continue;
  paperCount++;
  const group = document.getElementById(paper.group === "first" ? "first-author-publications" : "other-publications");
  const entry = document.createElement("article");
  entry.className = "publication";
  const heading = document.createElement("h4");
  if (paper.doi) {
    const link = document.createElement("a");
    link.href = "https://doi.org/" + encodeURI(paper.doi);
    link.textContent = paper.title;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    heading.append(link);
  } else {
    heading.textContent = paper.title;
  }
  entry.append(heading);
  appendAuthors(entry, paper.authors);
  appendText(entry, "p", [paper.venue, paper.year].filter(Boolean).join(" · "), "paper-meta");
  group.append(entry);
  if ((paper.authors || "").includes("*")) document.getElementById("equal-note").hidden = false;
}

for (const id of ["first-author-publications", "other-publications"]) {
  const group = document.getElementById(id);
  group.hidden = !group.querySelector(".publication");
}
if (!paperCount) {
  document.getElementById("publications").hidden = true;
  document.querySelector('[data-nav="publications"]').hidden = true;
}

let educationCount = 0;
for (const education of person.education || []) {
  if (!education.title) continue;
  educationCount++;
  const entry = document.createElement("article");
  entry.className = "education-entry";
  appendText(entry, "p", education.year, "education-year");
  const body = document.createElement("div");
  appendText(body, "h3", education.title);
  appendText(body, "p", education.detail);
  entry.append(body);
  document.getElementById("education-list").append(entry);
}
if (!educationCount) {
  document.getElementById("education").hidden = true;
  document.querySelector('[data-nav="education"]').hidden = true;
}

// 数据来自定稿 PDF 第 12 页表 5 与图 6。点估计和 Bootstrap 平均差值不可互相替代。
const comparisonData = [
  {
    label: "整体 C-index",
    shortLabel: "C-index",
    digits: 3,
    values: { age: 0.643, rsf: 0.679, gb: 0.684 },
    differences: [
      { model: "RSF", mean: 0.0361, low: -0.0241, high: 0.0956, p: 0.228 },
      { model: "GB", mean: 0.0412, low: -0.0156, high: 0.0967, p: 0.162 }
    ],
    note: "两种基因模型的整体 C-index 点估计均高于年龄模型，但配对 Bootstrap 差值的 95% CI 均跨越 0，差异未达到统计学显著性。"
  },
  {
    label: "1 年时间依赖 AUC",
    shortLabel: "1 年 AUC",
    digits: 4,
    values: { age: 0.7006, rsf: 0.8001, gb: 0.8055 },
    differences: [
      { model: "RSF", mean: 0.1000, low: 0.0148, high: 0.1785, p: 0.024 },
      { model: "GB", mean: 0.1057, low: 0.0255, high: 0.1833, p: 0.020 }
    ],
    note: "1 年时，两种基因模型的 AUC 均高于年龄模型。下表为配对重抽样的平均差值。"
  },
  {
    label: "2 年时间依赖 AUC",
    shortLabel: "2 年 AUC",
    digits: 4,
    values: { age: 0.6815, rsf: 0.7846, gb: 0.7921 },
    differences: [
      { model: "RSF", mean: 0.1025, low: 0.0061, high: 0.1959, p: 0.036 },
      { model: "GB", mean: 0.1096, low: 0.0091, high: 0.2006, p: 0.028 }
    ],
    note: "2 年 AUC 评价一个随访时点的区分能力。"
  },
  {
    label: "3 年时间依赖 AUC",
    shortLabel: "3 年 AUC",
    digits: 4,
    values: { age: 0.6908, rsf: 0.8088, gb: 0.8233 },
    differences: [
      { model: "RSF", mean: 0.1181, low: 0.0158, high: 0.2178, p: 0.016 },
      { model: "GB", mean: 0.1320, low: 0.0312, high: 0.2289, p: 0.008 }
    ],
    note: "3 年时的配对平均差值在三个 AUC 时点中最大。"
  }
];

const author = document.getElementById("author");
if (window.profile && window.profile.english) author.textContent = window.profile.english;
const controls = document.getElementById("metric-controls");
const chart = document.getElementById("metric-chart");
const differenceRows = document.getElementById("difference-rows");
const allMetricRows = document.getElementById("all-metric-rows");
const note = document.getElementById("metric-note");
const svgNS = "http://www.w3.org/2000/svg";
const modelRows = [
  { key: "age", label: "年龄模型", color: "#50545a" },
  { key: "rsf", label: "RSF", color: "#195a8d" },
  { key: "gb", label: "GB", color: "#ba5c31" }
];

function svgElement(tag, attrs, text) {
  const node = document.createElementNS(svgNS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  if (text !== undefined) node.textContent = text;
  return node;
}

function tableCell(row, tag, value) {
  const cell = document.createElement(tag);
  cell.textContent = value;
  if (tag === "th") cell.scope = "row";
  row.append(cell);
}

function formatNumber(value, digits) {
  return Number(value).toFixed(digits);
}

// 表 5 的所有数值与交互图共用 comparisonData。
for (const metric of comparisonData) {
  const row = document.createElement("tr");
  tableCell(row, "th", metric.shortLabel);
  for (const model of modelRows) tableCell(row, "td", formatNumber(metric.values[model.key], metric.digits));
  allMetricRows.append(row);
}
document.getElementById("table-details").hidden = false;

function drawMetric(metric) {
  const chartWidth = Math.max(320, Math.min(760, chart.clientWidth || 720));
  const svg = svgElement("svg", { viewBox: "0 0 " + chartWidth + " 230", "aria-hidden": "true", focusable: "false" });
  const plotStart = chartWidth < 500 ? 88 : 112;
  const plotWidth = chartWidth - plotStart - (chartWidth < 500 ? 66 : 90);
  const axisY = 184;
  const tickValues = [0, 0.25, 0.5, 0.75, 1];
  for (const tick of tickValues) {
    const x = plotStart + tick * plotWidth;
    svg.append(svgElement("line", { x1: x, y1: 18, x2: x, y2: axisY, class: "chart-grid" }));
    svg.append(svgElement("text", { x, y: 207, "text-anchor": "middle", class: "chart-tick" }, String(tick)));
  }
  svg.append(svgElement("line", { x1: plotStart, y1: axisY, x2: plotStart + plotWidth, y2: axisY, class: "chart-axis" }));

  modelRows.forEach((model, index) => {
    const y = 34 + index * 51;
    const value = metric.values[model.key];
    const width = value * plotWidth;
    svg.append(svgElement("text", { x: 0, y: y + 17, class: "chart-label" }, model.label));
    svg.append(svgElement("rect", { x: plotStart, y, width, height: 20, fill: model.color }));
    svg.append(svgElement("text", { x: plotStart + width + 9, y: y + 17, class: "chart-value" }, formatNumber(value, metric.digits)));
  });

  chart.replaceChildren(svg);
  chart.setAttribute("aria-label", metric.label + "：年龄模型 " +
    formatNumber(metric.values.age, metric.digits) + "，RSF " +
    formatNumber(metric.values.rsf, metric.digits) + "，GB " +
    formatNumber(metric.values.gb, metric.digits));
  note.textContent = metric.note;
  differenceRows.replaceChildren();
  for (const result of metric.differences) {
    const row = document.createElement("tr");
    tableCell(row, "th", result.model);
    tableCell(row, "td", formatNumber(result.mean, 4));
    tableCell(row, "td", formatNumber(result.low, 4) + " 至 " + formatNumber(result.high, 4));
    tableCell(row, "td", formatNumber(result.p, 3));
    differenceRows.append(row);
  }
}

let activeMetric = comparisonData[0];
document.getElementById("interactive").hidden = false;
comparisonData.forEach((metric, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = metric.shortLabel;
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => {
    activeMetric = metric;
    for (const control of controls.children) control.setAttribute("aria-pressed", String(control === button));
    drawMetric(metric);
  });
  controls.append(button);
  if (index === 0) button.click();
});

// 无 JS 时图 6 展开；交互完成后将原图折叠在附近供核对和放大。
document.getElementById("forest-details").open = false;
window.addEventListener("resize", () => drawMetric(activeMetric));

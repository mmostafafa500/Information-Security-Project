let items = [];
let gapsView = false;
let done = [];
try { done = JSON.parse(localStorage.getItem("done") || "[]"); } catch (e) { done = []; }

const files = ["data/mai.json", "data/raghad.json", "data/omar.json", "data/eyad.json"];
const riskRank = { High: 1, Medium: 2, Low: 3 };

function esc(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;")
    .replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

Promise.all(files.map(f => fetch(f).then(r => {
  if (!r.ok) throw new Error(f + " not found");
  return r.json();
})))
  .then(arrays => {
    items = arrays.flat().sort((a, b) => a.id - b.id);
    const sel = document.getElementById("domainFilter");
    [...new Set(items.map(i => i.section))].forEach(d => sel.add(new Option(d, d)));
    render();
  })
  .catch(err => {
    document.getElementById("list").textContent =
      "Error loading data. Check the JSON files for typos (missing or extra commas). " + err;
  });

function render() {
  const hide = document.getElementById("hideDone").checked;
  const dom = document.getElementById("domainFilter").value;
  const box = document.getElementById("list");
  let list = items.filter(i => !dom || i.section === dom);

  if (gapsView) {
    list = list.filter(i => !done.includes(i.id))
      .sort((a, b) => a.urgencyRank - b.urgencyRank || riskRank[a.risk] - riskRank[b.risk] || a.id - b.id);
  } else if (hide) {
    list = list.filter(i => !done.includes(i.id));
  }

  box.innerHTML = gapsView
    ? `<div class="gaps-title"><b>Prioritized unresolved action items</b>: ${list.length} gaps, ordered from most to least urgent</div>`
    : "";

  list.forEach(i => {
    const isDone = done.includes(i.id);
    const el = document.createElement("div");
    el.className = "item " + i.risk.toLowerCase() + (isDone ? " completed" : "");
    el.innerHTML = `
      <label><input type="checkbox" ${isDone ? "checked" : ""} onchange="toggle(${i.id})">
        <b>#${i.id} ${esc(i.tldr)}</b></label>
      <p><span class="badge ${i.risk.toLowerCase()}">Risk: ${esc(i.risk)}</span>
         <span class="badge urg">Urgency: ${esc(i.urgency)}</span>
         <i>${esc(i.section)}</i></p>
      <p><b>Audit question:</b> ${esc(i.question)}</p>
      <p><b>Standard &amp; control:</b>
         <a href="${esc(i.link)}" target="_blank" rel="noopener" title="${esc(i.quote)}">${esc(i.standard)}</a></p>
      <p class="quote"><b>Text of the requirement:</b> ${esc(i.quote)}</p>
      <b>Action items:</b>
      <ul>${i.actions.map(a => `<li>${esc(a)}</li>`).join("")}</ul>
      <p><b>Justification:</b> ${esc(i.justification)}</p>`;
    box.appendChild(el);
  });

  const pct = items.length ? Math.round(done.length / items.length * 100) : 0;
  document.getElementById("progress").textContent =
    `${done.length} of ${items.length} items completed (${pct}%)`;
  document.querySelector("#bar div").style.width = pct + "%";
  document.getElementById("exportBtn").textContent =
    gapsView ? "Back to full checklist" : "Show prioritized gaps";
}

function toggle(id) {
  done = done.includes(id) ? done.filter(x => x !== id) : [...done, id];
  try { localStorage.setItem("done", JSON.stringify(done)); } catch (e) {}
  render();
}

document.getElementById("hideDone").onchange = render;
document.getElementById("domainFilter").onchange = render;
document.getElementById("exportBtn").onclick = () => { gapsView = !gapsView; render(); };
document.getElementById("resetBtn").onclick = () => {
  if (confirm("Clear all completed items?")) {
    done = [];
    try { localStorage.removeItem("done"); } catch (e) {}
    render();
  }
};
document.getElementById("printBtn").onclick = () => window.print();
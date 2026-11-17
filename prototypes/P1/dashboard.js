"use strict";

const byId = (id) => document.getElementById(id);
const capabilities = ["Wire Harness", "Cable Assembly", "PCB Assembly", "Plastic Injection", "Box Build / Full Device"];
const statuses = { confirmed: "Confirmed opportunity", potential: "Potential need", none: "No signal found", pending: "Research pending" };
const samples = [
  ["Asterion Controls", "Dayton, OH · Controls plant", [3, 2, 0, 0, 0], "confirmed", "2026-11-12", "Harness supplier request", "Check eligibility and request an introduction", "Morgan Lee · Commodity Manager", "Supplier portal and a council introduction", "A purchasing bulletin explicitly requests harness suppliers for a control cabinet program. Check whether submissions are still open.", "Sanbor’s harness assembly matches the requested category."],
  ["Briar Motion Systems", "Erie, PA · Drives plant", [2, 0, 3, 0, 0], "potential", "2026-11-14", "New motor-controls line", "Ask engineering about board sourcing", "Jordan Ellis · Manufacturing Engineering Lead", "Regional manufacturing council event", "A plant announcement describes a new motor-controls line. Its sourcing model is unknown.", "New control boards may create a PCB assembly need."],
  ["Cascadia Instruments", "Rochester, NY · Instrumentation plant", [0, 2, 0, 0, 3], "none", "", "", "Map purchasing ownership", "Supplier Development Manager · Name unverified", "Supplier registration page", "Reviewed company announcements and supplier notices. No buying trigger was found in this review.", "Existing instrument product lines align with Sanbor’s full-device assembly capability."],
  ["Dovetail Medical Devices", "Allentown, PA · Device plant", [0, 0, 0, 3, 2], "confirmed", "2026-11-04", "Molded enclosure supplier request", "Verify quality requirements before outreach", "Taylor Kim · Strategic Sourcing Lead", "Vendor registration and sourcing intake", "A vendor notice requests a molded enclosure supplier. Qualification and timing need verification.", "Plastic injection matches the published component request."],
  ["Ember Rail Systems", "Pittsburgh, PA · Integration facility", [2, 3, 0, 0, 0], "potential", "2026-10-28", "Fleet retrofit award", "Confirm who owns retrofit cable sourcing", "Sam Rivera · Supply Chain Lead", "Transit suppliers roundtable", "A project award names a fleet retrofit. Component purchasing plans are unspecified.", "The retrofit may require replacement cable assemblies."],
  ["Fieldstone Automation", "Newark, DE · Integration center", [0, 0, 2, 0, 2], "none", "", "", "Monitor supplier notices", "Operations Manager · Name unverified", "Public vendor inquiry form", "Reviewed public vendor notices and company updates. No buying trigger was found in this review.", "Published automation products use control boards and integrated enclosures."]
].map(([name, facility, ratings, status, date, signal, action, contact, route, evidence, fit]) =>
  ({ name, facility, ratings, status, date, signal, action, contact, route, evidence, fit }));

const companies = [...samples];
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const dateLabel = (date) => date ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(date)) : "—";
const capabilitySelect = byId("capability");
capabilities.forEach((name, index) => capabilitySelect.add(new Option(name, index)));
const profile = byId("profile");
const inlineProfile = profile.tagName === "SECTION";
const signalInbox = byId("rows").dataset.view === "signals";
let selectedCompany;

function score(company) {
  if (!company.ratings) return 0;
  return capabilitySelect.value === "" ? Math.max(...company.ratings) : company.ratings[Number(capabilitySelect.value)];
}

function matches(company) {
  if (!company.ratings) return [];
  const selected = capabilitySelect.value;
  return capabilities.filter((_, index) => company.ratings[index] && (selected === "" || Number(selected) === index));
}

function visibleCompanies() {
  const query = byId("search").value.trim().toLowerCase();
  const status = byId("status").value;
  const sort = byId("sort").value;
  return companies.filter((company) => `${company.name} ${company.facility}`.toLowerCase().includes(query)
    && (!status || company.status === status || (status === "dated" && company.date))
    && (capabilitySelect.value === "" || score(company) > 0))
    .sort((a, b) => {
      const byName = a.name.localeCompare(b.name);
      if (sort === "name") return byName;
      if (sort === "date") return (b.date || "").localeCompare(a.date || "") || byName;
      return score(b) - score(a) || byName;
    });
}

function render() {
  const visible = visibleCompanies();
  const metrics = [["Companies in list", companies.length], ...["confirmed", "potential", "pending"].map(
    (status) => [({ confirmed: "Confirmed opportunities", potential: "Potential needs", pending: "Awaiting research" })[status],
      companies.filter((company) => company.status === status).length])];
  if (byId("metrics")) {
    byId("metrics").innerHTML = metrics.map(([label, value]) => `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`).join("");
  }
  byId("count").textContent = `${visible.length} of ${companies.length} companies`;
  byId("export").disabled = !visible.length;
  if (inlineProfile) {
    if (!visible.includes(selectedCompany)) selectedCompany = visible[0];
    renderProfileList(visible);
    return;
  }
  if (signalInbox) {
    renderSignalFeed(visible);
    return;
  }
  byId("rows").innerHTML = visible.map((company) => `
    <tr><td><strong>${escapeHtml(company.name)}</strong><span class="sub">${escapeHtml(company.facility)}</span></td>
    <td><span class="score">${score(company) ? `${score(company)} / 3` : "Unrated"}</span></td>
    <td>${matches(company).join(", ") || "—"}</td>
    <td><span class="tag ${company.status}">${statuses[company.status]}</span></td>
    <td>${company.signal || "—"}<span class="sub">${company.date ? dateLabel(company.date) : ""}</span></td>
    <td>${company.action}</td>
    <td><button class="link" data-company="${companies.indexOf(company)}" aria-label="Open ${escapeHtml(company.name)} profile">Profile →</button></td></tr>`
  ).join("") || '<tr><td colspan="7">No companies match these filters.</td></tr>';
}

function renderSignalFeed(visible) {
  byId("rows").innerHTML = visible.map((company) => `
    <li class="signal-item">
      <div class="signal-date">${company.date ? `<time datetime="${company.date}">${dateLabel(company.date)}</time>` : "Undated"}</div>
      <div class="signal-card">
        <div class="signal-meta"><span class="tag ${company.status}">${statuses[company.status]}</span>
          <span class="score">${score(company) ? `Fit ${score(company)}/3` : "Unrated"}</span></div>
        <h3>${company.signal || statuses[company.status]}</h3>
        <p class="signal-company"><strong>${escapeHtml(company.name)}</strong> · ${escapeHtml(company.facility || "Facility unknown")}</p>
        ${company.evidence ? `<p>${company.evidence}</p><p><strong>Sanbor relevance</strong> · ${company.fit}</p>` : ""}
        <div class="signal-action"><span><strong>Next step</strong> · ${company.action}</span>
          <button class="link" data-company="${companies.indexOf(company)}" aria-label="Review ${escapeHtml(company.name)} profile">${company.evidence ? "Profile & evidence" : "Company profile"} →</button></div>
      </div>
    </li>`).join("") || '<li class="empty-signal">No companies match these filters.</li>';
}

byId("rows").addEventListener("click", (event) => {
  const button = event.target.closest("[data-company]");
  if (!button) return;
  const company = companies[Number(button.dataset.company)];
  if (inlineProfile) {
    selectedCompany = company;
    renderProfileList(visibleCompanies());
    if (window.matchMedia("(max-width: 760px)").matches) byId("profile-title").focus();
    else byId("rows").querySelector('[aria-current="true"]').focus();
    return;
  }
  renderProfile(company);
  profile.scrollTop = 0;
  profile.showModal();
});

function renderProfileList(visible) {
  byId("rows").innerHTML = visible.map((company) => `
    <li><button class="prospect" data-company="${companies.indexOf(company)}"${company === selectedCompany ? ' aria-current="true"' : ""}>
      <strong>${escapeHtml(company.name)}</strong>
      <span class="sub">${escapeHtml(company.facility || "Facility unknown")}</span>
      <span class="prospect-tags"><span class="tag ${company.status}">${statuses[company.status]}</span>
      <span class="score">${score(company) ? `Fit ${score(company)}/3` : "Unrated"}</span></span>
    </button></li>`).join("") || '<li class="empty">No companies match these filters.</li>';
  if (selectedCompany) renderProfile(selectedCompany);
  else {
    byId("profile-title").textContent = "No company selected";
    byId("profile-body").innerHTML = "<p>Adjust the filters to find a target.</p>";
  }
}

function renderProfile(company) {
  byId("profile-title").textContent = company.name;
  const facility = escapeHtml(company.facility || "Facility unknown");
  if (company.status === "pending") {
    byId("profile-body").innerHTML = `<p>${facility} · Source: imported CSV row ${company.row}</p>
      <p>Research pending. Confirm the relevant facility and assess fit, contacts, and buying signals before prioritizing.</p>`;
  } else {
    const ratings = capabilities.flatMap((name, index) => company.ratings[index] ? [`${name} ${company.ratings[index]}/3`] : []).join(" · ");
    const fit = `<section class="profile-card fit"><h3>Company fit</h3><p>${ratings}</p><p>${company.fit} <a href="#source-facility">[1]</a></p></section>`;
    const contacts = `<section class="profile-card contacts"><h3>Facility contacts</h3><p>${company.contact} <a href="#source-facility">[1]</a></p>
      <p>Ways in: ${company.route} <a href="#source-facility">[1]</a></p></section>`;
    const signal = `<section class="profile-card signal"><h3>Buying signal</h3><p><span class="tag ${company.status}">${statuses[company.status]}</span></p>
      <p>${company.signal ? `${company.signal} · ${dateLabel(company.date)}<br>` : ""}${company.evidence} <a href="#source-signal">[2]</a></p><p>${company.fit}</p></section>`;
    const action = `<section class="profile-card next-action"><h3>Recommended outreach</h3><p>${company.action}. Review the source and confirm the contact or opportunity before outreach. <a href="#source-facility">[1]</a> <a href="#source-signal">[2]</a></p></section>`;
    byId("profile-body").innerHTML = `
      <p>${facility} <a href="#source-facility">[1]</a></p>
      <div class="profile-grid">
        ${signalInbox ? signal + action + contacts + fit : inlineProfile ? contacts + action + fit + signal : fit + contacts + signal + action}
      </div>
      <section class="evidence"><h3>Source evidence</h3>
        <details id="source-facility"><summary>[1] Mock facility and supplier directory · Reviewed Nov 16, 2026</summary><p>Sample record for ${facility}. Supports the listed facility, role and entry point. Fit ratings are a prototype analyst assessment based on the sample capability match.</p></details>
        <details id="source-signal"><summary>[2] Mock research record · ${company.date ? `Dated ${dateLabel(company.date)} · ` : ""}Reviewed Nov 16, 2026</summary><p>${company.evidence}</p></details>
      </section>`;
  }
}

byId("profile-body").addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#source-"]');
  if (!link) return;
  event.preventDefault();
  const source = byId(link.hash.slice(1));
  source.open = true;
  source.scrollIntoView({ block: "nearest" });
  source.querySelector("summary").focus({ preventScroll: true });
});

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  let closed = false;
  text = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  for (let index = 0; index <= text.length; index++) {
    const character = text[index] ?? "\n";
    if (quoted) {
      if (character !== '"') field += character;
      else if (text[index + 1] === '"') { field += '"'; index++; }
      else { quoted = false; closed = true; }
    } else if (character === "," || character === "\n") {
      row.push(field.trim());
      field = "";
      closed = false;
      if (character === "\n") {
        rows.push(row);
        row = [];
      }
    } else if (character === '"' && !field && !closed) {
      quoted = true;
    } else {
      if (closed || character === '"') throw new Error("A quoted CSV field is malformed.");
      field += character;
    }
  }
  if (quoted) throw new Error("A quoted CSV field is missing its closing quote.");
  return rows;
}

function validateCsv(text) {
  const [header, ...records] = parseCsv(text);
  const columns = header.map((cell) => cell.toLowerCase());
  const nameColumn = columns.indexOf("company");
  const facilityColumn = columns.indexOf("facility");
  if (nameColumn < 0) throw new Error("Add a Company column to the first row.");
  if (columns.lastIndexOf("company") !== nameColumn || columns.lastIndexOf("facility") !== facilityColumn) {
    throw new Error("Use only one Company column and one Facility column.");
  }
  const known = new Set(companies.map((company) => company.name.toLowerCase()));
  const accepted = [];
  const issues = [];
  records.forEach((record, index) => {
    if (record.length === 1 && record[0] === "") return;
    const row = index + 2;
    const name = record[nameColumn];
    if (record.length !== header.length) issues.push(`Row ${row} · Column count differs from the header.`);
    else if (!name) issues.push(`Row ${row} · Company name is required.`);
    else if (known.has(name.toLowerCase())) issues.push(`Row ${row} · Duplicate company (${name}).`);
    else {
      known.add(name.toLowerCase());
      accepted.push({ name, facility: record[facilityColumn] || "", row, status: "pending", action: "Research company" });
    }
  });
  return { accepted, issues };
}

const upload = byId("upload");
const file = byId("file");
const validation = byId("validation");
const review = byId("review");
const confirm = byId("confirm");
let pending = [];
let validationRun = 0;

function resetValidation() {
  validationRun++;
  pending = [];
  validation.textContent = "";
  confirm.disabled = true;
  review.disabled = !file.files.length;
}

byId("import").addEventListener("click", () => {
  file.value = "";
  resetValidation();
  upload.showModal();
});
file.addEventListener("change", resetValidation);
review.addEventListener("click", async () => {
  const selected = file.files[0];
  resetValidation();
  const run = validationRun;
  review.disabled = true;
  try {
    if (selected.size > 2_000_000) throw new Error("Choose a CSV file smaller than 2 MB.");
    const result = validateCsv(await selected.text());
    if (run !== validationRun) return;
    pending = result.accepted;
    validation.innerHTML = `<p><strong>${pending.length} ready to import · ${result.issues.length} skipped</strong></p>
      ${result.issues.length ? `<ul>${result.issues.map((issue) => `<li>${escapeHtml(issue)}</li>`).join("")}</ul>` : ""}`;
    confirm.disabled = !pending.length;
  } catch (error) {
    if (run === validationRun) validation.textContent = error.message;
  } finally {
    if (run === validationRun) review.disabled = false;
  }
});
confirm.addEventListener("click", () => {
  companies.push(...pending);
  byId("search").value = "";
  capabilitySelect.value = "";
  byId("status").value = "pending";
  byId("notice").textContent = `${pending.length} companies added. Showing companies awaiting research.`;
  resetValidation();
  upload.close();
  render();
});

function csvCell(value) {
  const text = String(value ?? "");
  const safe = /^[\s]*[=+@-]/.test(text) ? "'" + text : text;
  return '"' + safe.replace(/"/g, '""') + '"';
}

function exportCsv() {
  const records = [
    ["Company", "Facility", "Fit Score (1–3)", "Capability Match", "Opportunity Status", "Signal Date", "Signal", "Recommended Action", "Contact", "Entry Point", "Fit Rationale", "Evidence", "Source"],
    ...visibleCompanies().map((company) => [company.name, company.facility, score(company) || "", matches(company).join("; "),
      statuses[company.status], company.date, company.signal, company.action, company.contact, company.route, company.fit, company.evidence,
      company.row ? `Imported CSV row ${company.row}` : "Mock facility and supplier directory / mock research record; reviewed 2026-11-16"])
  ];
  const objectUrl = URL.createObjectURL(new Blob(["\uFEFF", records.map((record) => record.map(csvCell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = "footinthedoor-shortlist.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  byId("notice").textContent = `Exported ${records.length - 1} companies from the current view.`;
}

Object.entries(statuses).forEach(([key, label]) => byId("status").add(new Option(label, key)));
byId("search").addEventListener("input", render);
[capabilitySelect, byId("status"), byId("sort")].forEach((select) => select.addEventListener("change", render));
byId("export").addEventListener("click", exportCsv);
render();

"use strict";

const url = new URL(window.location.href);
const english = url.searchParams.get("lang") === "en";
const locale = english ? "en" : "ka";
const t = (ka, en) => english ? en : ka;
const localized = values => values[english ? 1 : 0];
const select = selector => document.querySelector(selector);
const selectAll = selector => [...document.querySelectorAll(selector)];
const productGrid = select("#products");
const productDialog = select("#product-dialog");
const quoteForm = select("#quote-form");
const selected = new Map();
const comparison = new Set();
const brandEmail = "";
let filter = "all";
let announcementTimer;
let dialogTrigger;

const productById = id => catalog.find(item => item.id === id);

function applyLanguage() {
  if (english) {
    document.documentElement.lang = "en";
    document.title = "MITSIERI · Imeretian Qvevri & Clay";
    select('meta[name="description"]').content = "Imeretian qvevri and handmade clayware. Made-to-order vessels for family cellars and wineries in Georgia and abroad.";
    selectAll("[data-en]").forEach(node => { node.textContent = node.dataset.en; });
    for (const attribute of ["alt", "placeholder", "aria"]) {
      selectAll(`[data-en-${attribute}]`).forEach(node => node.setAttribute(attribute === "aria" ? "aria-label" : attribute, node.getAttribute(`data-en-${attribute}`)));
    }
  }
  const language = select("#language");
  language.textContent = t("EN", "KA");
  language.lang = t("en", "ka");
  language.hreflang = language.lang;
  language.setAttribute("aria-label", t("English", "ქართული"));
  function updateLanguageLink() {
    const otherUrl = new URL(window.location.href);
    if (english) otherUrl.searchParams.delete("lang");
    else otherUrl.searchParams.set("lang", "en");
    language.href = otherUrl.href;
  }
  updateLanguageLink();
  window.addEventListener("hashchange", updateLanguageLink);
}

function announce(message) {
  const live = select("#announcement");
  live.hidden = false;
  live.textContent = message;
  clearTimeout(announcementTimer);
  announcementTimer = setTimeout(() => { live.hidden = true; }, 3200);
}

function typeLabel(product) {
  if (product.type === "clay") return t("თიხის ნაწარმი", "Clayware");
  if (product.type === "custom") return t("ინდივიდუალური", "Made to order");
  return t("ქვევრი", "Qvevri");
}

function diagram(product) {
  const description = t("სქემატური ნახაზი. H — სიმაღლე, D — სიგანე, d — ღიობი.", "Schematic. H is height, D is width, and d is the opening.");
  const top = product.id === "tall" ? 19 : 27;
  const opening = product.type === "clay" ? "" : `<path d="M61 ${top - 8}H115m-54-3v6m54-6v6"/><text x="84" y="${top - 11}">d</text>`;
  return `<svg class="diagram" viewBox="0 0 180 178" role="img" aria-label="${description}" xmlns="http://www.w3.org/2000/svg"><path d="${product.shape}" fill="#ead4c1" stroke="currentColor" stroke-width="1.7"/><g fill="none" stroke="currentColor"><path d="M22 26v125m-4-125h8m-8 125h8M38 162h100m-100-4v8m100-8v8"/>${opening}</g><text x="7" y="93">H</text><text x="85" y="176">D</text></svg>`;
}

function renderCatalog() {
  const term = select("#search").value.trim().toLocaleLowerCase(locale);
  const matches = catalog.filter(product => {
    const categoryMatches = filter === "all" || product.type === filter || (filter === "qvevri" && product.type === "custom");
    const text = [...product.name, ...product.description].join(" ").toLocaleLowerCase(locale);
    return categoryMatches && text.includes(term);
  });
  productGrid.innerHTML = matches.map(product => {
    const name = localized(product.name);
    const caption = product.type === "clay" ? t("ფორმის ილუსტრაცია", "Illustrative profile") : typeLabel(product);
    const compare = product.type === "clay" ? "" : `<label><input type="checkbox" data-compare="${product.id}" ${comparison.has(product.id) ? "checked" : ""}>${t("შედარება", "Compare")}</label>`;
    return `<article class="product">
      <div class="product-photo" data-image="${product.id}"><img src="assets/${product.image}" alt="${name}" style="object-position:${product.position}" width="640" height="440" loading="lazy"><span>${caption}</span></div>
      <div class="product-content"><h3>${name}</h3><p>${localized(product.description)}</p>
      <div class="product-actions"><button class="button button--plain" type="button" data-product="${product.id}" aria-label="${name} · ${t("დეტალები", "Details")}">${t("დეტალები და ზომები", "Details & dimensions")}</button>${compare}</div></div></article>`;
  }).join("") || `<p class="empty">${t("ასეთი ნივთი ვერ მოიძებნა.", "No items match your search.")}</p>`;
}

function renderComparison() {
  select("#comparison").hidden = comparison.size === 0;
  select("#compare-body").innerHTML = [...comparison].map(id => {
    const product = productById(id);
    return `<article class="compare-item"><strong>${localized(product.name)}</strong>${diagram(product)}<p>${t("ინდივიდუალური ზომები", "Custom dimensions")}</p></article>`;
  }).join("");
}

function openProduct(product, trigger) {
  dialogTrigger = trigger;
  const isClay = product.type === "clay";
  const example = [100, 250, 500, 1000, 1500].map(size => `<button type="button" data-capacity="${size}" aria-pressed="false">${size} ${t("ლ", "L")}</button>`).join("");
  const height = t("სიმაღლე", "Height");
  const diameter = t("მაქს. დიამეტრი", "Max. diameter");
  const mouth = t("ყელის შიდა დიამეტრი", "Clear mouth diameter");
  const weight = t("წონა", "Empty weight");
  const depth = t("სიღრმე", "Depth");
  const pending = t("შეკვეთით ზუსტდება", "Agreed per order");
  const rows = [[height, "height"], [diameter, "diameter"], isClay ? [depth, "depth"] : [mouth, "mouth"]];
  if (!isClay) rows.push([weight, "weight"]);
  const capacityLabel = t("სასურველი ტევადობა (ლ)", "Requested capacity (L)");
  select("#product-detail").innerHTML = `<div class="detail-layout">
    <img class="detail-photo" src="assets/${product.image}" alt="${localized(product.name)}" style="object-position:${product.position}">
    <div class="detail-content"><p class="kicker">${typeLabel(product)}</p><h2 id="product-title">${localized(product.name)}</h2>
    <p>${localized(product.use)}</p>${diagram(product)}
    <dl>${rows.map(([label, field]) => `<div><dt>${label}</dt><dd>${product.measurements?.[field] || pending}</dd></div>`).join("")}</dl>
    ${isClay ? "" : `<div class="capacity"><label for="capacity">${capacityLabel}</label>
      ${example}<input id="capacity" type="number" min="0.1" step="any" inputmode="decimal" placeholder="${t("სხვა ტევადობა", "Any other capacity")}"></div>
      <p class="form-note">${t("რიცხვები მოთხოვნის მაგალითებია. ნახაზი სქემატურია.", "The volumes are request examples. The drawing is schematic.")}</p>`}
    <button class="button" type="button" data-add="${product.id}">${t("დაამატე მოთხოვნაში", "Add to inquiry")}</button></div></div>`;
  productDialog.showModal();
  history.replaceState(null, "", `#product-${product.id}`);
  window.dispatchEvent(new Event("hashchange"));
}

function itemLabel(item) {
  const suffix = item.capacity ? ` · ${item.capacity} ${t("ლ", "L")}` : "";
  return `${localized(productById(item.id).name)}${suffix}`;
}

function renderSelected() {
  const container = select("#selected-items");
  container.replaceChildren();
  if (!selected.size) {
    container.textContent = t("მოდელები ჯერ არ დაგიმატებია.", "No items selected yet.");
    return;
  }
  for (const [key, item] of selected) {
    const row = document.createElement("div");
    row.className = "selected-line";
    const name = document.createElement("span");
    name.textContent = itemLabel(item);
    const quantity = document.createElement("input");
    quantity.type = "number";
    quantity.min = "1";
    quantity.step = "1";
    quantity.value = item.quantity;
    quantity.setAttribute("aria-label", `${t("რაოდენობა", "Quantity")} · ${itemLabel(item)}`);
    quantity.addEventListener("change", () => {
      if (quantity.value && quantity.checkValidity()) item.quantity = Number(quantity.value);
      quantity.value = item.quantity;
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = t("ამოღება", "Remove");
    remove.setAttribute("aria-label", `${remove.textContent} · ${itemLabel(item)}`);
    remove.addEventListener("click", () => { selected.delete(key); renderSelected(); });
    row.append(name, quantity, remove);
    container.append(row);
  }
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-product]");
  if (button) openProduct(productById(button.dataset.product), button);
});
productGrid.addEventListener("change", event => {
  const checkbox = event.target.closest("[data-compare]");
  if (!checkbox) return;
  if (checkbox.checked) comparison.add(checkbox.dataset.compare);
  else comparison.delete(checkbox.dataset.compare);
  renderComparison();
});
selectAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    filter = button.dataset.filter;
    selectAll("[data-filter]").forEach(node => node.setAttribute("aria-pressed", node === button ? "true" : "false"));
    renderCatalog();
  });
});
select("#search").addEventListener("input", renderCatalog);

function syncCapacityButtons(value) {
  selectAll("[data-capacity]").forEach(button => button.setAttribute("aria-pressed", button.dataset.capacity === value ? "true" : "false"));
}
productDialog.addEventListener("input", event => {
  if (event.target.id === "capacity") syncCapacityButtons(event.target.value);
});
productDialog.addEventListener("click", event => {
  const preset = event.target.closest("[data-capacity]");
  const add = event.target.closest("[data-add]");
  const input = select("#capacity");
  if (preset) {
    input.value = preset.dataset.capacity;
    syncCapacityButtons(input.value);
  }
  if (add && (!input || input.reportValidity())) {
    const capacity = input?.value || "";
    const id = add.dataset.add;
    const key = `${id}:${capacity}`;
    const item = selected.get(key) || { id, capacity, quantity: 0 };
    item.quantity++;
    selected.set(key, item);
    renderSelected();
    productDialog.close();
    announce(t("მოდელი მოთხოვნაში დაემატა.", "Item added to your inquiry."));
  }
});
productDialog.addEventListener("close", () => {
  if (location.hash.startsWith("#product-")) {
    history.replaceState(null, "", "#collection");
    window.dispatchEvent(new Event("hashchange"));
  }
  dialogTrigger?.focus();
});

function prepareRequest() {
  const values = new FormData(quoteForm);
  const note = String(values.get("notes")).trim();
  const customSizes = [
    [t("ტევადობა (ლ)", "Capacity (L)"), "capacity"],
    [t("სიმაღლე (სმ)", "Height (cm)"), "height"],
    [t("მაქს. დიამეტრი (სმ)", "Max. diameter (cm)"), "diameter"],
    [t("ყელის დიამეტრი (სმ)", "Mouth diameter (cm)"), "mouth"]
  ].filter(([, field]) => values.get(field));
  if (!selected.size && !note && !customSizes.length) {
    const details = quoteForm.elements.notes;
    details.setCustomValidity(t("მიუთითე ინდივიდუალური ზომა ან დაამატე ნივთი კატალოგიდან.", "Enter a custom size or add an item from the catalogue."));
    details.reportValidity();
    details.setCustomValidity("");
    return;
  }
  const title = t("მიწიერი — შეკვეთის მოთხოვნა", "MITSIERI — order inquiry");
  const row = (label, field) => values.get(field) ? `${label}: ${values.get(field)}` : "";
  const lines = [
    title,
    row(t("სახელი / მარანი", "Name / winery"), "name"),
    row(t("ელფოსტა", "Email"), "email"),
    row(t("მიწოდების ადგილი", "Destination"), "destination"),
    row(t("სასურველი თარიღი", "Desired date"), "date"),
    ...customSizes.map(([label, field]) => row(label, field)),
    ...[...selected.values()].map(item => `• ${itemLabel(item)} × ${item.quantity}`),
    note
  ].filter(Boolean);
  const request = lines.join("\n");
  select("#request-text").value = request;
  select("#quote-output").hidden = false;
  select("#email-request").href = `mailto:${brandEmail}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(request)}`;
  select("#request-text").focus();
  announce(t("მოთხოვნის ტექსტი მზადაა.", "Your request draft is ready."));
}

quoteForm.addEventListener("submit", event => {
  event.preventDefault();
  prepareRequest();
});
select("#copy-request").addEventListener("click", async () => {
  const draft = select("#request-text");
  try {
    await navigator.clipboard.writeText(draft.value);
    announce(t("ტექსტი დაკოპირდა.", "Request copied."));
  } catch {
    draft.select();
    announce(t("ტექსტი მონიშნულია კოპირებისთვის.", "The request is selected for copying."));
  }
});
select("#download-request").addEventListener("click", () => {
  const blob = new Blob([select("#request-text").value], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "mitsieri-inquiry.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});

const menu = select(".menu-toggle");
const navigation = select("#navigation");
function setMenu(open) {
  navigation.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
navigation.addEventListener("click", event => { if (event.target.closest("a")) setMenu(false); });
applyLanguage();
renderCatalog();
renderSelected();
const linkedProduct = productById(location.hash.slice("#product-".length));
if (location.hash.startsWith("#product-") && linkedProduct) {
  const trigger = select(`[data-product="${linkedProduct.id}"]`);
  openProduct(linkedProduct, trigger);
}

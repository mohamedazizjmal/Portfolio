import { PROFILE as P } from "./profile.js";

const $ = (s) => document.querySelector(s);
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const ICONS = {
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3v-11zm6.5 0h3.8v1.5h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13v5.43h-4v-4.82c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.9h-4v-11z"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3h7v7M10 14 21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
};

/* ---------- Hero ---------- */
const c = P.contact;
$("#name").textContent = P.name;
$("#sub").textContent = P.heroSub;
$(".logo").innerHTML = `${esc(P.displayName)}<span>.</span>`;
$("#year").textContent = new Date().getFullYear();
if (c.cv) $("#cv-btn").setAttribute("href", c.cv);

const socials = [
  c.linkedin && ["LinkedIn", c.linkedin, ICONS.linkedin, true],
  c.github && ["GitHub", c.github, ICONS.github, true],
  c.email && ["Email", `mailto:${c.email}`, ICONS.email, false],
  c.phone && ["Phone", `tel:${c.phone}`, ICONS.phone, false],
].filter(Boolean)
  .map(([label, href, icon, ext]) =>
    `<a class="social" href="${esc(href)}" aria-label="${label}" title="${label}"${ext ? ' target="_blank" rel="noopener"' : ""}>${icon}</a>`)
  .join("");
$("#socials").innerHTML = socials;
$("#contact-socials").innerHTML = socials;

$("#stats").innerHTML = P.stats
  .map((s) => `<div><dt>${esc(s.value.replace("{projects}", P.projects.length))}</dt><dd>${esc(s.label)}</dd></div>`)
  .join("");

/* ---------- Projects ---------- */
const tags = ["All", ...new Set(P.projects.map((p) => p.tag))];
$("#filters").innerHTML = tags
  .map((t, i) => `<button type="button" data-filter="${esc(t)}" aria-pressed="${i === 0}">${esc(t)}</button>`)
  .join("");

$("#project-list").innerHTML = P.projects
  .map(
    (p, i) => `
  <article class="project${i === 0 ? " featured" : ""}" data-tag="${esc(p.tag)}">
    <div class="p-top">
      <span class="p-kind">${esc(p.kind)}</span>
      <span class="p-year">${esc(p.year)}</span>
    </div>
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.summary)}</p>
    <p class="p-result">${esc(p.result)}</p>
    <ul class="chips">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    <ul class="p-details" id="pd-${i}" hidden>${p.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
    <div class="p-actions">
      ${p.link ? `<a class="p-link primary" href="${esc(p.link)}" target="_blank" rel="noopener">${ICONS.ext}Live demo</a>` : ""}
      ${p.code ? `<a class="p-link" href="${esc(p.code)}" target="_blank" rel="noopener">${ICONS.github}Code</a>` : ""}
      ${p.api ? `<a class="p-link" href="${esc(p.api)}" target="_blank" rel="noopener">${ICONS.ext}API docs</a>` : ""}
      <button class="p-link" type="button" data-toggle="${i}" aria-expanded="false" aria-controls="pd-${i}">How it works</button>
      <button class="p-link" type="button" data-ask="${esc(p.name)}">${ICONS.chat}Ask the AI</button>
    </div>
  </article>`
  )
  .join("");

/* ---------- Experience, education, skills, contact ---------- */
$("#experience-list").innerHTML = P.experience
  .map(
    (e) => `
  <li>
    <span class="when">${esc(e.period)}</span>
    <h3>${esc(e.role)}</h3>
    <p class="org">${esc(e.org)}</p>
    <p class="sum">${esc(e.summary)}</p>
    ${e.points.length ? `<ul>${e.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
  </li>`
  )
  .join("");

$("#education-list").innerHTML =
  "<h3>Education</h3>" +
  P.education
    .map(
      (e) => `
  <div class="edu-item">
    <p class="deg">${esc(e.degree)}</p>
    <p>${esc(e.school)}</p>
    <p class="edu-when">${esc(e.period)}${e.detail ? ` — ${esc(e.detail)}` : ""}</p>
  </div>`
    )
    .join("") +
  (P.certifications?.length
    ? `<h3>Certifications</h3><ul class="edu-list">${P.certifications.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`
    : "") +
  (P.languages?.length
    ? `<h3>Languages</h3><ul class="chips">${P.languages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`
    : "");

$("#skill-list").innerHTML = P.skills
  .map((s) => `<div class="skill"><h3>${esc(s.group)}</h3><ul class="chips">${s.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`)
  .join("");

$("#contact-status").textContent = P.status;
$("#contact-mail").textContent = c.email;
$("#contact-mail").href = `mailto:${c.email}`;

/* ---------- Interactions ---------- */
document.addEventListener("click", (ev) => {
  const f = ev.target.closest("[data-filter]");
  if (f) {
    document.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === f)));
    const tag = f.dataset.filter;
    document.querySelectorAll(".project").forEach((card) => {
      card.hidden = tag !== "All" && card.dataset.tag !== tag;
    });
  }
  const t = ev.target.closest("[data-toggle]");
  if (t) {
    const list = document.getElementById(`pd-${t.dataset.toggle}`);
    const open = list.hidden;
    list.hidden = !open;
    t.setAttribute("aria-expanded", String(open));
    t.textContent = open ? "Hide details" : "How it works";
  }
  const a = ev.target.closest("[data-ask]");
  if (a) {
    openChat(true);
    ask(`Tell me more about the "${a.dataset.ask}" project. What problem does it solve and what was his role?`);
  }
  if (ev.target.closest("[data-open-chat]")) {
    $("#assistant").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    setTimeout(() => input.focus({ preventScroll: true }), 500);
  }
  if (ev.target.closest(".nav nav a")) closeMenu();
});

/* Nav: background on scroll, active link, mobile menu */
const nav = $("#nav");
const menuBtn = $("#menu-btn");
const links = $("#nav-links");
function closeMenu() {
  links.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}
menuBtn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });

const navLinks = [...document.querySelectorAll(".nav nav a")];
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${e.target.id}`));
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
["top", "assistant", "projects", "experience", "skills", "contact"].forEach((id) => spy.observe(document.getElementById(id)));

/* ---------- Assistant ---------- */
const chat = $("#chat");
const home = $("#chat-home");
const dock = $("#chat-dock");
const fab = $("#chat-fab");
const log = $("#chat-log");
const input = $("#chat-input");
const send = $("#chat-send");
const suggest = $("#chat-suggest");
const history = [];
let busy = false;
let homeVisible = false;

const SUGGESTIONS = [
  "What has he built with LLMs?",
  "What did he do during his internship?",
  "Is he available for an internship?",
  "Quelles sont ses compétences en statistiques ?",
];

function bubble(role, text = "") {
  const el = document.createElement("div");
  el.className = `msg ${role}`;
  el.textContent = text;
  log.appendChild(el);
  log.scrollTop = log.scrollHeight;
  return el;
}

bubble("bot", `Hi! I'm ${P.displayName}'s AI assistant. Ask me about his projects, skills, experience or availability.`);
suggest.innerHTML = SUGGESTIONS.map((q) => `<button type="button">${esc(q)}</button>`).join("");
suggest.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) ask(b.textContent);
});
$("#chat-form").addEventListener("submit", (e) => {
  e.preventDefault();
  ask(input.value);
});

async function ask(text) {
  text = text.trim();
  if (!text || busy) return;
  busy = true;
  send.disabled = true;
  input.value = "";
  suggest.hidden = true;
  bubble("user", text);
  history.push({ role: "user", content: text });
  const out = bubble("bot typing");
  let answer = "";

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: history }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `The assistant returned an error (${res.status}).`);
    }
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      answer += dec.decode(value, { stream: true });
      out.textContent = answer;
      log.scrollTop = log.scrollHeight;
    }
    if (!answer) throw new Error("The assistant sent an empty answer. Try rephrasing your question.");
    history.push({ role: "assistant", content: answer });
    out.className = "msg bot";
  } catch (err) {
    history.pop();
    out.className = "msg error";
    out.textContent = `${err.message} You can also reach him at ${c.email}.`;
  } finally {
    busy = false;
    send.disabled = false;
    input.focus({ preventScroll: true });
  }
}

/* Floating button opens a docked copy of the chat when its section is off-screen. */
function openChat(fromProject = false) {
  if (homeVisible) {
    input.focus({ preventScroll: true });
    return;
  }
  dock.appendChild(chat);
  dock.hidden = false;
  fab.classList.remove("show");
  fab.setAttribute("aria-expanded", "true");
  if (!fromProject) input.focus({ preventScroll: true });
}
function closeDock() {
  if (dock.hidden) return;
  home.appendChild(chat);
  dock.hidden = true;
  fab.setAttribute("aria-expanded", "false");
  fab.classList.toggle("show", !homeVisible);
}
fab.addEventListener("click", () => openChat());
$("#chat-close").addEventListener("click", closeDock);
addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDock();
    closeMenu();
  }
});

new IntersectionObserver(
  ([entry]) => {
    homeVisible = entry.isIntersecting;
    if (homeVisible) closeDock();
    fab.classList.toggle("show", !homeVisible && dock.hidden && scrollY > 300);
  },
  { threshold: 0.2 }
).observe(home);
addEventListener("scroll", () => fab.classList.toggle("show", !homeVisible && dock.hidden && scrollY > 300), { passive: true });

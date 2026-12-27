/**
 * Side panel behaviour.
 * - Click (or Enter/Space on) anything with data-open="<id>" to open that entry's panel.
 * - Links inside the panel open nested entries; "Back" walks back through them.
 * - The open entry is mirrored in the URL hash, so yoursite.com/#rag-support-bot opens it directly.
 */
const panel = document.getElementById("panel")!;
const backdrop = document.getElementById("panel-backdrop")!;
const content = document.getElementById("panel-content")!;
const crumbs = document.getElementById("panel-crumbs")!;
const backBtn = document.getElementById("panel-back")!;
const closeBtn = document.getElementById("panel-close")!;
const rootLabel = document.body.dataset.root ?? "Resume";

let stack: string[] = [];
let returnFocusTo: HTMLElement | null = null;

const template = (id: string) => document.getElementById(`detail-${id}`) as HTMLTemplateElement | null;

function markOpen(id: string | null) {
  document.querySelectorAll(".is-open").forEach((el) => el.classList.remove("is-open"));
  if (!id) return;
  document.querySelectorAll(`main [data-open="${CSS.escape(id)}"]`).forEach((el) => el.classList.add("is-open"));
}

function setHash(id: string | null) {
  const url = id ? `#${id}` : location.pathname + location.search;
  history.replaceState(null, "", url);
}

function render() {
  const id = stack[stack.length - 1];
  const tpl = template(id);
  if (!tpl) return;
  content.replaceChildren(tpl.content.cloneNode(true));
  content.scrollTop = 0;
  crumbs.textContent = [rootLabel, ...stack.map((i) => template(i)?.dataset.title ?? i)].join(" / ");
  backBtn.hidden = stack.length < 2;
  markOpen(id);
  setHash(id);
}

function open(id: string, nested: boolean) {
  if (!template(id)) return;
  if (!nested) {
    stack = [];
    returnFocusTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }
  stack.push(id);
  render();
  if (!panel.classList.contains("show")) {
    panel.classList.add("show");
    panel.removeAttribute("inert");
    panel.setAttribute("aria-hidden", "false");
    backdrop.classList.add("show");
    document.documentElement.classList.add("panel-open");
  }
  closeBtn.focus({ preventScroll: true });
}

function close() {
  if (!panel.classList.contains("show")) return;
  stack = [];
  panel.classList.remove("show");
  panel.setAttribute("inert", "");
  panel.setAttribute("aria-hidden", "true");
  backdrop.classList.remove("show");
  document.documentElement.classList.remove("panel-open");
  markOpen(null);
  setHash(null);
  returnFocusTo?.focus({ preventScroll: true });
  returnFocusTo = null;
}

function back() {
  stack.pop();
  if (stack.length) render();
  else close();
}

document.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;
  if (target.closest("a")) return;
  if (target.closest("#panel-close") || target === backdrop) return close();
  if (target.closest("#panel-back")) return back();
  const trigger = target.closest<HTMLElement>("[data-open]");
  if (trigger) open(trigger.dataset.open!, panel.contains(trigger));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") return close();
  const t = e.target as HTMLElement;
  if ((e.key === "Enter" || e.key === " ") && t.matches('[role="button"][data-open]')) {
    e.preventDefault();
    t.click();
  }
});

function openFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (id && template(id)) open(id, false);
}
window.addEventListener("hashchange", openFromHash);
openFromHash();

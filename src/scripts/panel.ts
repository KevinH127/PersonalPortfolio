/**
 * Side panel behaviour.
 * - Click anything with data-open="<id>" to open that entry's or skill's panel.
 * - Links inside the panel open nested ones; "Back" walks back through them.
 * - What's open is mirrored in the URL hash, so yoursite.com/#rag-support-bot opens it directly.
 * The panel is a native modal <dialog>: the browser handles Escape, keeping focus inside, and giving it back on close.
 */
const panel = document.getElementById("panel") as HTMLDialogElement;
const content = document.getElementById("panel-content")!;
const backBtn = document.getElementById("panel-back")!;
const closeBtn = document.getElementById("panel-close")!;

let stack: string[] = [];

const template = (id: string) => document.getElementById(`detail-${id}`) as HTMLTemplateElement | null;

function markOpen(id: string | null) {
  document.querySelectorAll(".is-open").forEach((el) => el.classList.remove("is-open"));
  if (id) document.querySelectorAll(`main [data-open="${CSS.escape(id)}"]`).forEach((el) => el.classList.add("is-open"));
}

function setHash(id: string | null) {
  history.replaceState(null, "", id ? `#${id}` : location.pathname + location.search);
}

function render() {
  const id = stack[stack.length - 1];
  content.replaceChildren(template(id)!.content.cloneNode(true));
  content.scrollTop = 0;
  panel.setAttribute("aria-label", content.querySelector("h2")!.textContent!);
  backBtn.hidden = stack.length < 2;
  closeBtn.focus({ preventScroll: true });
  markOpen(id);
  setHash(id);
}

function open(id: string, trigger?: HTMLElement) {
  if (!template(id)) return;
  if (trigger && panel.contains(trigger)) {
    stack.push(id);
  } else {
    stack = [id];
    // Closing gives focus back to whatever had it, so make that the entry's button even if its text was clicked.
    trigger?.querySelector("button")?.focus({ preventScroll: true });
  }
  if (!panel.open) panel.showModal();
  render();
}

panel.addEventListener("close", () => {
  stack = [];
  markOpen(null);
  setHash(null);
});
closeBtn.addEventListener("click", () => panel.close());
backBtn.addEventListener("click", () => {
  stack.pop();
  render();
});

document.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;
  if (target === panel) return panel.close(); // the backdrop
  if (target.closest("a")) return;
  const trigger = target.closest<HTMLElement>("[data-open]");
  const isCopying = !target.closest("button") && getSelection()?.type === "Range";
  if (trigger && !isCopying) open(trigger.dataset.open!, trigger);
});

const openFromHash = () => open(location.hash.slice(1));
window.addEventListener("hashchange", openFromHash);
openFromHash();

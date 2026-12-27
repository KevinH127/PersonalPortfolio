/** All work page: the section filters and the "Only things not on my resume" checkbox, which work together. */
const buttons = [...document.querySelectorAll<HTMLButtonElement>("[data-filter]")];
const sections = [...document.querySelectorAll<HTMLElement>("[data-section]")];
const onlyExtra = document.getElementById("only-extra") as HTMLInputElement;
const nothingExtra = document.getElementById("nothing-extra")!;
let filter = "all";

const shownIn = (el: ParentNode) => el.querySelectorAll("[data-item]:not([hidden])").length;

function apply() {
  document.querySelectorAll<HTMLElement>("[data-item]").forEach((el) => {
    el.hidden = onlyExtra.checked && el.dataset.onresume === "true";
  });
  document.querySelectorAll<HTMLElement>("[data-group]").forEach((g) => (g.hidden = shownIn(g) === 0));

  const counts = new Map(sections.map((s) => [s.dataset.section!, shownIn(s)]));
  counts.set("all", shownIn(document));
  for (const s of sections) {
    const chosen = filter === "all" || filter === s.dataset.section;
    s.hidden = !chosen || shownIn(s) === 0;
  }
  for (const b of buttons) {
    b.setAttribute("aria-pressed", String(b.dataset.filter === filter));
    b.querySelector("span")!.textContent = String(counts.get(b.dataset.filter!));
  }
  nothingExtra.hidden = counts.get(filter) !== 0;
}

for (const b of buttons)
  b.addEventListener("click", () => {
    filter = b.dataset.filter!;
    apply();
  });
onlyExtra.addEventListener("change", apply);
apply(); // browsers can restore a ticked box when you come back to the page

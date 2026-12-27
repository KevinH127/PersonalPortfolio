/** All work page: section filter buttons and the "only things not on my resume" checkbox. */
const buttons = document.querySelectorAll<HTMLButtonElement>("[data-filter]");
const onlyExtra = document.getElementById("only-extra") as HTMLInputElement;
let filter = "all";

function apply() {
  buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === filter)));

  document.querySelectorAll<HTMLElement>("[data-wsec]").forEach((sec) => {
    sec.hidden = filter !== "all" && filter !== sec.dataset.wsec;

    let shown = 0;
    sec.querySelectorAll<HTMLElement>("[data-item]").forEach((el) => {
      el.hidden = onlyExtra.checked && el.dataset.onresume === "true";
      if (!el.hidden) shown++;
    });
    sec.querySelectorAll<HTMLElement>("[data-group]").forEach((g) => {
      g.hidden = !g.querySelector("[data-item]:not([hidden])");
    });
    sec.querySelector<HTMLElement>(".empty")!.hidden = shown > 0;

    const count = sec.querySelector<HTMLElement>("[data-count]");
    if (count) count.textContent = `${shown} ${count.dataset.count}`;
  });

  // Timeline line ends: recompute first/last among visible items.
  const visible = [...document.querySelectorAll<HTMLElement>(".tl-item:not([hidden])")];
  document.querySelectorAll(".tl-item").forEach((el) => el.classList.remove("is-first", "is-last"));
  visible[0]?.classList.add("is-first");
  visible[visible.length - 1]?.classList.add("is-last");
}

buttons.forEach((b) =>
  b.addEventListener("click", () => {
    filter = b.dataset.filter ?? "all";
    apply();
  }),
);
onlyExtra.addEventListener("change", apply);
apply();

/** All work page: the "Only things not on my resume" checkbox. */
const onlyExtra = document.getElementById("only-extra") as HTMLInputElement;

function apply() {
  document.querySelectorAll<HTMLElement>("[data-item]").forEach((el) => {
    el.hidden = onlyExtra.checked && el.dataset.onresume === "true";
  });
  // Hide a section or skill group when nothing in it is left.
  document.querySelectorAll<HTMLElement>("[data-hide-if-empty]").forEach((s) => {
    s.hidden = !s.querySelector("[data-item]:not([hidden])");
  });
}
onlyExtra.addEventListener("change", apply);
apply(); // browsers can restore a ticked box when you come back to the page

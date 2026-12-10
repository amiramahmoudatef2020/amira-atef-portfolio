// Small cross-component bridge: any element can ask the case-study explorer to open a study.
export const OPEN_CASE = "open-case";

export function openCase(id) {
  window.dispatchEvent(new CustomEvent(OPEN_CASE, { detail: id }));
  document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
}

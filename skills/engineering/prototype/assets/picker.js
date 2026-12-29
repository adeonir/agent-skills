/**
 * Floating bar that switches the variants of a UI prototype.
 *
 * mountPicker({ variants, onChange, replay, position }) returns a function that removes the bar.
 *
 *   variants  [{ key: "A", name: "Current" }, ...]
 *   onChange  (key) => void. Called once on mount with the variant of the URL, then on every
 *             switch and every replay. Remount the variant on each call, also when the key repeats.
 *   replay    true adds the button and the R key that run the animation again
 *   position  "bottom" (default) or "top", for a variant that occupies the bottom of the screen
 */
export function mountPicker({ variants, onChange, replay = false, position = "bottom" }) {
  const host = document.createElement("div");
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `
    <style>
      nav {
        position: fixed;
        ${position === "top" ? "top" : "bottom"}: 20px;
        left: 50%;
        transform: translateX(-50%);
        /* The highest value browsers accept, so no variant covers the bar. */
        z-index: 2147483647;
        display: flex;
        gap: 4px;
        /* Without it, left: 50% limits the bar to half of the screen. */
        width: max-content;
        max-width: calc(100vw - 24px);
        box-sizing: border-box;
        overflow-x: auto;
        padding: 6px;
        border: 1px solid #555;
        border-radius: 12px;
        background: #1c1c1c;
        box-shadow: 0 6px 20px rgb(0 0 0 / 0.35);
      }
      button {
        flex: none;
        padding: 8px 12px;
        border: 0;
        border-radius: 8px;
        background: none;
        color: #c8c8c8;
        font: 500 13px/1 system-ui, sans-serif;
        cursor: pointer;
      }
      button:hover { color: #fff; }
      button:focus-visible { outline: 2px solid #fff; outline-offset: -2px; }
      button[aria-pressed="true"] { background: #fff; color: #111; }
    </style>
    <nav aria-label="Prototype variants"></nav>`;
  const nav = root.querySelector("nav");

  let current = 0;

  function show(index) {
    current = (index + variants.length) % variants.length;
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === current)));
    buttons[current].scrollIntoView?.({ block: "nearest", inline: "nearest" });
    const url = new URL(location.href);
    url.searchParams.set("variant", variants[current].key);
    // Routers keep their own data in the history state, so it is passed through.
    history.replaceState(history.state, "", url);
    onChange(variants[current].key);
  }

  function addButton(label, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", onClick);
    nav.append(button);
    return button;
  }

  const buttons = variants.map(({ key, name }, i) => addButton(`${key} · ${name}`, () => show(i)));
  if (replay) addButton("↻ Replay", () => show(current));

  function onKeydown(event) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.composedPath()[0];
    if (target instanceof Element && (target.matches("input, textarea, select") || target.isContentEditable)) return;
    const number = Number(event.key);
    if (event.key === "ArrowRight") show(current + 1);
    else if (event.key === "ArrowLeft") show(current - 1);
    else if (number >= 1 && number <= variants.length) show(number - 1);
    else if (replay && event.key.toLowerCase() === "r") show(current);
  }

  window.addEventListener("keydown", onKeydown);
  document.body.append(host);
  const requested = new URL(location.href).searchParams.get("variant");
  show(Math.max(0, variants.findIndex(({ key }) => key === requested)));

  return () => {
    window.removeEventListener("keydown", onKeydown);
    host.remove();
  };
}

// Add a btn and one variant class to a plain text link or button.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  for (const button of document.querySelectorAll(".btn")) {
    const text = button.textContent.trim();
    const face = document.createElement("span");
    face.className = "btn__face";
    face.innerHTML = `<span class="btn__label"></span>
      <span class="btn__arrow"><svg viewBox="0 0 36 20" aria-hidden="true">
        <path d="M1 10h33M25 2l9 8-9 8"/>
      </svg></span>`;
    const label = face.querySelector(".btn__label");
    if (button.classList.contains("btn--roll")) {
      button.setAttribute("aria-label", button.getAttribute("aria-label") || text);
      label.setAttribute("aria-hidden", "true");
      Array.from(text).forEach((char, i) => {
        const letter = document.createElement("span");
        letter.textContent = char;
        letter.dataset.char = char;
        letter.style.setProperty("--delay", i*22+"ms");
        label.append(letter);
      });
    } else label.textContent = text;
    const arrow = face.querySelector(".btn__arrow");
    if (button.classList.contains("btn--melt")) arrow.append(arrow.firstElementChild.cloneNode(true));
    button.replaceChildren(face);
    if (button.classList.contains("btn--melt")) {
      // Reveal the light lettering and dark fill together at the moving edge.
      const overlay = face.cloneNode(true);
      overlay.classList.add("btn__melt");
      overlay.setAttribute("aria-hidden", "true");
      button.append(overlay);
    }
    button.addEventListener("pointerenter", event => {
      if (event.pointerType !== "touch") button.classList.add("hovered");
    });
    button.addEventListener("pointerleave", () => button.classList.remove("hovered"));

    if (!button.classList.contains("btn--magnetic")) continue;
    // The hit area stays still, even when the visible surface moves.
    button.addEventListener("pointermove", event => {
      if (reduce.matches || event.pointerType === "touch") return;
      const box = button.getBoundingClientRect();
      const x = (event.clientX-box.left)/box.width - .5;
      const y = (event.clientY-box.top)/box.height - .5;
      button.style.setProperty("--mx", x*23+"px");
      button.style.setProperty("--my", y*14+"px");
    });
    function reset() {
      button.style.removeProperty("--mx");
      button.style.removeProperty("--my");
    }
    button.addEventListener("pointerleave", reset);
    button.addEventListener("pointercancel", reset);
  }
})();

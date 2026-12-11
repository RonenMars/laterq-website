// Copy buttons for terminal blocks. With JS off there is no button at all.
const live = document.getElementById("copy-status");
const icon = (name) => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-${name}"/></svg>`;

for (const term of document.querySelectorAll(".terminal")) {
  const pre = term.querySelector("pre");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "copy";
  btn.innerHTML = `${icon("copy")}<span>Copy</span>`;
  btn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(pre.innerText.trim());
    btn.innerHTML = `${icon("check")}<span>Copied</span>`;
    live.textContent = "Copied";
    setTimeout(() => { btn.innerHTML = `${icon("copy")}<span>Copy</span>`; live.textContent = ""; }, 2000);
  });
  term.querySelector(".term-bar").append(btn);
}

// A <pre> that overflows gets a tab stop so the keyboard can scroll it.
const focusable = () => {
  for (const pre of document.querySelectorAll(".terminal pre")) {
    if (pre.scrollWidth > pre.clientWidth) pre.tabIndex = 0;
    else pre.removeAttribute("tabindex");
  }
};
focusable();
addEventListener("resize", focusable);

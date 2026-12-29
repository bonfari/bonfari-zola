const english = document.documentElement.lang === "en";

document.addEventListener("click", async (event) => {
  const language = event.target.closest("[data-lang]");
  if (language) document.cookie = `nf_lang=${language.dataset.lang}; path=/; max-age=31536000; SameSite=Lax`;
  const button = event.target.closest("[data-copy]");
  if (!button) return;
  if ("phoneShare" in button.dataset && navigator.share && matchMedia("(pointer: coarse)").matches) {
    event.preventDefault();
    navigator.share({ text: button.dataset.copy });
    return;
  }
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
  } catch {
    prompt(english ? "Copying failed. Copy the text here:" : "Kopiëren lukte niet. Kopieer de tekst hier:", button.dataset.copy);
    return;
  }
  if (button.disabled) return;
  const label = button.innerHTML;
  button.textContent = english ? "Copied" : "Gekopieerd";
  button.disabled = true;
  setTimeout(() => { button.innerHTML = label; button.disabled = false; }, 1500);
});

if (navigator.share) {
  document.querySelectorAll("[data-share-url]").forEach((button) => {
    const { shareTitle: title, shareText: text, shareUrl: url } = button.dataset;
    button.hidden = false;
    button.addEventListener("click", () => navigator.share({ title, text, url }));
  });
}

const header = document.getElementById("mainNav");
const colourHeader = () => header.classList.toggle("is-fixed", scrollY > 0);
addEventListener("scroll", colourHeader, { passive: true });
colourHeader();

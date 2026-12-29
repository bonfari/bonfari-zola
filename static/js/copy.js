document.addEventListener("click", async (event) => {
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
    prompt("Kopiëren lukte niet. Kopieer de tekst hier:", button.dataset.copy);
    return;
  }
  if (button.disabled) return;
  const label = button.innerHTML;
  button.textContent = "Gekopieerd";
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

const installButton = document.getElementById("install-portal");
const installStatus = document.getElementById("install-status");
let installPrompt;

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  installStatus.hidden = true;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  const prompt = installPrompt;
  installPrompt = undefined;
  installButton.hidden = true;
  try {
    await prompt.prompt();
  } catch {
    installStatus.textContent = "Gunakan menu browser untuk memasang Laporan All Kebun.";
    installStatus.hidden = false;
  }
});

window.addEventListener("appinstalled", () => {
  installPrompt = undefined;
  installButton.hidden = true;
  installStatus.hidden = true;
});

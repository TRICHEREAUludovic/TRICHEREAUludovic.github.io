document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "ny_loader_shown";
  const loader = document.getElementById("ny-loader");
  if (!loader) return;
  // Fonctions utilitaires avec repli automatique : localStorage -> sessionStorage
  function isAlreadyShown() {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "1") return true;
    } catch (e) {}
    try {
      return sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch (e) {
      return false;
    }
  }
  function markAsShown() {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch (e) {}
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch (e) {}
  }
  function clearStorage() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }
  // 1. Récupération de la date locale du visiteur
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0 = Janvier
  const day = now.getDate(); // 1 à 31
  // Plage active : du 1er au 7 janvier inclus
  const isInRange = month === 0 && day >= 1 && day <= 7;
  // RÈGLE A : Hors de la plage (8 janv. -> 31 déc.) -> on nettoie et on quitte
  if (!isInRange) {
    clearStorage();
    return;
  }
  // RÈGLE B : Dans la plage, mais déjà vu -> on quitte
  if (isAlreadyShown()) {
    return;
  }
  // RÈGLE C : Dans la plage et pas encore vu -> on enregistre "1" et on lance
  markAsShown();
  // Calcul automatique de l'année passée et de l'année en cours
  const prevYearStr = String(year - 1);
  const currYearStr = String(year);
  // Gère aussi le changement de dizaine/siècle (ex: 2029 -> 2030)
  let commonPrefix = "";
  let oldSuffix = prevYearStr;
  let newSuffix = currYearStr;
  for (let i = 0; i < currYearStr.length; i++) {
    if (prevYearStr[i] === currYearStr[i]) {
      commonPrefix += currYearStr[i];
    } else {
      oldSuffix = prevYearStr.slice(i);
      newSuffix = currYearStr.slice(i);
      break;
    }
  }
  document.getElementById("ny-prefix").textContent = commonPrefix;
  document.getElementById("ny-old-digit").textContent = oldSuffix;
  document.getElementById("ny-new-digit").textContent = newSuffix;
  // Lancement de l'animation
  loader.classList.add("is-visible");
  setTimeout(() => {
    loader.classList.add("switch");
  }, 600);
  setTimeout(() => {
    loader.classList.add("hidden");
    setTimeout(() => {
      loader.classList.remove("is-visible");
    }, 800);
  }, 2000);
});

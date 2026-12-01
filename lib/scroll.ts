/**
 * Défilement vers une ancre — fluide si Lenis est monté, natif sinon.
 * Volontairement sans import de Lenis/GSAP : ce module est chargé par la
 * navigation (chemin critique), les librairies d'animation ne le sont pas.
 */
export function scrollToAnchor(hash: string) {
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return;
  // Une cible placée dans un bloc .reveal pas encore révélé (le formulaire
  // pro, #distributeurs) est mesurée avec sa translation d'entrée : on vise
  // sa position finale, sinon elle remonte sous la nav une fois révélée.
  // Les sections elles-mêmes ne sont jamais translatées : décalage nul.
  const pending = el.closest<HTMLElement>(".reveal:not(.is-in)");
  const transform = pending ? getComputedStyle(pending).transform : "none";
  const shift =
    transform && transform !== "none"
      ? new DOMMatrixReadOnly(transform).m42
      : 0;
  const lenis = window.__lenis;
  if (lenis) {
    // Lenis soustrait déjà le scroll-padding-top de <html> (hauteur de
    // nav + 16px), comme scrollIntoView : l'offset ne corrige que la
    // translation d'entrée.
    lenis.scrollTo(el, { offset: -shift });
  } else {
    el.scrollIntoView({ behavior: "auto", block: "start" });
    if (shift) window.scrollBy(0, -shift);
  }
}

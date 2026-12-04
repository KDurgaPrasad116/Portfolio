/**
 * Smoothly scrolls to a portfolio section and triggers its
 * 3D Torii Gate pass-through portal animation.
 */
export const navigateThroughTorii = (sectionId) => {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
  window.dispatchEvent(
    new CustomEvent('torii-enter', { detail: { id: sectionId } })
  );
};

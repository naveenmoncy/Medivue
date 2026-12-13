// Page scroll lock for modal dialogs (the booking dialog and the gallery lightbox).

export function lockScroll() {
  const root = document.documentElement;
  const scrollbar = window.innerWidth - root.clientWidth;
  root.style.overflow = "hidden";
  // Keep the page from shifting sideways when its scrollbar disappears.
  if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
}

export function unlockScroll() {
  document.documentElement.style.overflow = "";
  document.body.style.paddingRight = "";
}

// Shared interaction layer for GeoProof's theorem explorers.
(() => {
  'use strict';
  const stage = document.querySelector('.widget .stage');
  if (!stage) return;
  const drawer = stage.querySelector('.info-drawer');
  const toggle = document.querySelector('.proof-header .info-toggle');
  const close = drawer.querySelector('.info-close');
  const card = stage.querySelector('.card');
  const instructions = card.querySelector('h2.sr-only');
  const heading = drawer.querySelector('h3');
  if (heading) {
    heading.id ||= 'proof-about-title';
    drawer.setAttribute('aria-labelledby', heading.id);
  } else drawer.setAttribute('aria-label', toggle.textContent.trim());
  toggle.setAttribute('aria-controls', drawer.id);
  close.setAttribute('aria-label', 'Close explanation');
  function syncDrawer() {
    const open = drawer.classList.contains('open');
    toggle.setAttribute('aria-expanded', String(open));
    drawer.inert = !open;
    card.inert = open;
    if (open) {
      drawer.scrollTop = 0;
      close.focus({preventScroll: true});
    } else if (toggle.dataset.wasOpen) {
      toggle.focus({preventScroll: true});
    }
    if (open) toggle.dataset.wasOpen = 'true';
    else delete toggle.dataset.wasOpen;
  }
  syncDrawer();
  new MutationObserver(syncDrawer).observe(drawer, {attributes:true, attributeFilter:['class']});

  // Announce layers and mutually exclusive views, excluding one-shot actions.
  for (const button of card.querySelectorAll('.toggle-btn')) {
    if (/^([+−-]|Flip|Set |Snap|Make |Exterior angle at)/i.test(button.textContent.trim())) continue;
    const sync = () => button.setAttribute('aria-pressed', String(button.classList.contains('active')));
    sync();
    new MutationObserver(sync).observe(button, {attributes:true, attributeFilter:['class']});
  }

  const svg = card.querySelector('svg:not(.panel-icon)');
  if (svg && instructions) {
    instructions.id ||= 'proof-instructions';
    svg.setAttribute('aria-describedby', instructions.id);
  }
})();

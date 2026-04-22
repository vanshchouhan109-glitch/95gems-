/**
 * 95GEMS Rotterdam — Teeth Opening Preloader
 *
 * Sequence:
 *  0.0s  → Overlay visible, intro text fades in (over teeth image)
 *  1.5s  → Intro text fades out
 *  2.0s  → .split class added → teeth halves slide apart (up and down)
 *  3.8s  → Preloader removed from DOM, scroll restored
 */

(function () {
  'use strict';

  /* ── Build preloader HTML ────────────────────────────────── */
  function buildPreloader() {
    const el = document.createElement('div');
    el.id = 'preloader';
    el.setAttribute('aria-hidden', 'true');

    el.innerHTML = `
      <!-- Top half of teeth -->
      <div class="pre-half pre-top"></div>

      <!-- Bottom half of teeth -->
      <div class="pre-half pre-bottom"></div>

      <!-- Intro text (centred, shown before the split) -->
      <div class="pre-intro-text" id="pre-intro">
        <span class="pre-welcome">Welcome to</span>
        <span class="pre-title">95<em>GEMS</em></span>
      </div>
    `;

    return el;
  }

  /* ── Timing constants (ms) ───────────────────────────────── */
  const T_HIDE_INTRO = 1500; // intro text starts fading out
  const T_SPLIT      = 2000; // teeth halves split apart
  const T_REMOVE     = 3800; // DOM removal (after split transition finishes)

  /* ── Main ────────────────────────────────────────────────── */
  function initPreloader() {
    // Lock scroll
    document.body.classList.add('preloading');

    const preloader = buildPreloader();
    document.body.prepend(preloader);

    const intro = document.getElementById('pre-intro');

    /* ── Step 1: hide intro text ──────────────────────────── */
    setTimeout(() => {
      if (intro) intro.classList.add('hidden');
    }, T_HIDE_INTRO);

    /* ── Step 2: split the halves (teeth open) ────────────── */
    setTimeout(() => {
      preloader.classList.add('split');
    }, T_SPLIT);

    /* ── Step 3: remove from DOM ──────────────────────────── */
    setTimeout(() => {
      preloader.remove();
      document.body.classList.remove('preloading');
    }, T_REMOVE);
  }

  /* Run as soon as the script is parsed (before DOMContentLoaded)
     so the overlay is present immediately on paint.             */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPreloader);
  } else {
    initPreloader();
  }

})();

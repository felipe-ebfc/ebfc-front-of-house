/**
 * EBFC AI — Front of House Init Script
 * Handles:
 *   1. Welcome overlay for first-time visitors
 *   2. Title & favicon replacement
 *   3. Title mutation observer
 *
 * Auth is handled by the inline <script> in <head> (injected by nginx).
 * Injected via nginx sub_filter into the OpenClaw webchat HTML.
 */

(function () {
  'use strict';

  var WELCOMED_KEY = 'ebfc_welcomed';

  // ─── 1. Title & Favicon ───
  document.title = 'EBFC AI';

  var existingFavicons = document.querySelectorAll('link[rel*="icon"]');
  existingFavicons.forEach(function(el) { el.remove(); });
  var favicon = document.createElement('link');
  favicon.rel = 'icon';
  favicon.type = 'image/png';
  favicon.href = '/brand/img/logo-square.png';
  document.head.appendChild(favicon);

  // ─── 2. Welcome Overlay ───
  if (!localStorage.getItem(WELCOMED_KEY)) {
    function showWelcome() {
      var overlay = document.createElement('div');
      overlay.id = 'ebfc-welcome-overlay';
      overlay.innerHTML = '' +
        '<div id="ebfc-welcome-card">' +
          '<img src="/brand/img/logo-square.png" alt="EBFC AI">' +
          '<h1>EBFC <span>AI</span></h1>' +
          '<p class="tagline">Your AI companion for construction.<br>I remember what matters so you don\'t have to.</p>' +
          '<button class="start-btn" id="ebfc-start">' +
            'Start your first conversation' +
            '<svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>' +
          '</button>' +
          '<p class="version">EBFC AI PLATFORM · BETA</p>' +
        '</div>';
      document.body.appendChild(overlay);

      document.getElementById('ebfc-start').addEventListener('click', function () {
        localStorage.setItem(WELCOMED_KEY, Date.now().toString());
        overlay.classList.add('hiding');
        setTimeout(function () { overlay.remove(); }, 300);
      });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', showWelcome);
    } else {
      showWelcome();
    }
  }

  // ─── 3. Ongoing Title Watcher ───
  var titleObserver = new MutationObserver(function () {
    if (document.title !== 'EBFC AI') {
      document.title = 'EBFC AI';
    }
  });
  titleObserver.observe(document.querySelector('title') || document.head, {
    childList: true,
    subtree: true,
    characterData: true
  });
})();

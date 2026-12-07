import { escapeHtml } from '../utils/dom.js';

/**
 * Clean project preview modal:
 * Shows the project title, description, live preview iframe, and Open App link.
 */
export function createProjectModal({
  backdrop,
  dialog,
  titleEl,
  kickerEl,
  descEl,
  launchLinkEl,
  bodyEl,
  closeBtn,
}) {
  let lastFocusedEl = null;

  function open(project, triggerEl) {
    lastFocusedEl = triggerEl || document.activeElement;

    if (kickerEl) kickerEl.textContent = project.categoryLabel;
    titleEl.textContent = project.title;
    if (descEl) descEl.textContent = project.description;
    if (launchLinkEl) launchLinkEl.href = project.liveUrl;

    const src = project.embedUrl || project.liveUrl;
    bodyEl.innerHTML = `
      <div class="modal-preview-shell">
        <iframe
          src="${escapeHtml(src)}"
          title="Preview of ${escapeHtml(project.title)}"
          class="modal-preview-frame"
        ></iframe>
      </div>
    `;

    backdrop.hidden = false;
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    dialog.focus();
  }

  function close() {
    backdrop.hidden = true;
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    bodyEl.innerHTML = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  closeBtn.addEventListener('click', close);

  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !backdrop.hidden) {
      close();
    }
  });

  return { open, close };
}

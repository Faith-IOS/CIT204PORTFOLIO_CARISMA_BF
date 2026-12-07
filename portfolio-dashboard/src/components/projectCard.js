import { escapeHtml } from '../utils/dom.js';

/**
 * Clean, simple project card:
 * Displays a picture of the system, category kicker, title, description,
 * and actions to preview inline or open the app.
 */
export function renderProjectCard(project) {
  return `
    <article class="project-card" data-project-id="${escapeHtml(project.id)}" data-accent="${escapeHtml(project.accent)}">
      <button
        type="button"
        class="project-media-trigger"
        data-open-project="${escapeHtml(project.id)}"
        aria-label="Preview ${escapeHtml(project.title)}"
      >
        <div class="project-media-frame accent-${escapeHtml(project.accent)}">
          <img
            src="${escapeHtml(project.image)}"
            alt="${escapeHtml(project.imageAlt)}"
            class="project-thumb"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      </button>

      <div class="project-body">
        <span class="project-kicker kicker-${escapeHtml(project.accent)}">${escapeHtml(project.categoryLabel)}</span>
        <h3 class="project-title">${escapeHtml(project.title)}</h3>
        <p class="project-summary">${escapeHtml(project.description)}</p>

        <div class="project-footer">
          <button
            type="button"
            class="btn-preview"
            data-open-project="${escapeHtml(project.id)}"
          >
            Preview
          </button>
          <a
            href="${escapeHtml(project.liveUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-launch"
          >
            Open App ↗
          </a>
        </div>
      </div>
    </article>
  `;
}

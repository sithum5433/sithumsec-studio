/* ==========================================================================
   Projects Showcase & Category Filter
   ========================================================================== */

import { PROJECTS } from './data.js';

function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'project-card';

  const preview = document.createElement('div');
  preview.className = 'project-preview';

  const top = document.createElement('div');
  top.className = 'project-preview-top';

  const cat = document.createElement('span');
  cat.className = 'project-cat';
  cat.textContent = project.categoryLabel;

  const status = document.createElement('span');
  status.className = 'mono';
  status.textContent = project.liveUrl ? '● LIVE' : '● REPO';

  top.append(cat, status);

  const snippet = document.createElement('div');
  snippet.className = 'project-code-snippet';
  snippet.textContent = project.snippet;

  preview.append(top, snippet);

  const body = document.createElement('div');
  body.className = 'project-body';

  const title = document.createElement('h3');
  title.textContent = project.title;

  const desc = document.createElement('p');
  desc.textContent = project.description;

  const tags = document.createElement('div');
  tags.className = 'tag-list';
  project.tags.forEach((t) => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = t;
    tags.appendChild(span);
  });

  const actions = document.createElement('div');
  actions.className = 'project-actions';

  if (project.repoUrl) {
    const repoLink = document.createElement('a');
    repoLink.className = 'btn btn-secondary btn-sm';
    repoLink.href = project.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.textContent = 'GitHub';
    actions.appendChild(repoLink);
  }

  if (project.liveUrl) {
    const liveLink = document.createElement('a');
    liveLink.className = 'btn btn-primary btn-sm';
    liveLink.href = project.liveUrl;
    liveLink.target = '_blank';
    liveLink.rel = 'noopener noreferrer';
    liveLink.textContent = 'Live Demo';
    actions.appendChild(liveLink);
  }

  body.append(title, desc, tags, actions);
  card.append(preview, body);
  return card;
}

export function initProjects() {
  const grid = document.getElementById('projects-grid');
  const tabs = document.querySelectorAll('.filter-tab');
  if (!grid || tabs.length === 0) return;

  function render(filter) {
    grid.textContent = '';
    const items = filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

    items.forEach((project) => {
      grid.appendChild(createProjectCard(project));
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      render(tab.dataset.filter || 'all');
    });
  });

  render('all');
}

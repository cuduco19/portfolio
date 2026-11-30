import fs from 'fs';
import path from 'path';
import { initProjectsFilter } from '../scripts/projects-filter.js';

const html = fs.readFileSync(path.resolve('./index.html'), 'utf8');

describe('Portfolio Project Filter', () => {
  beforeEach(() => {
    document.documentElement.innerHTML = html;
    initProjectsFilter(document);
  });

  test('shows all 4 projects by default', () => {
    const visibleCards = Array.from(document.querySelectorAll('#projects .card[data-category]'))
      .filter((card) => !card.hidden);
    expect(visibleCards).toHaveLength(4);
  });

  test('filters down to 3 full-stack projects when Full-Stack & Cloud is clicked', () => {
    const fullstackBtn = document.querySelector('[data-filter="fullstack"]');
    fullstackBtn.click();

    const visibleCards = Array.from(document.querySelectorAll('#projects .card[data-category]'))
      .filter((card) => !card.hidden);
    expect(visibleCards).toHaveLength(3);
    expect(fullstackBtn.classList.contains('active')).toBe(true);
    expect(fullstackBtn.getAttribute('aria-pressed')).toBe('true');
    expect(document.getElementById('projects-filter-status').textContent).toBe('Showing 3 projects.');
  });

  test('filters down to 1 front-end project and restores all 4 when All Projects is clicked', () => {
    const frontendBtn = document.querySelector('[data-filter="frontend"]');
    const allBtn = document.querySelector('[data-filter="all"]');

    frontendBtn.click();
    const frontendCards = Array.from(document.querySelectorAll('#projects .card[data-category]'))
      .filter((card) => !card.hidden);
    expect(frontendCards).toHaveLength(1);
    expect(document.getElementById('projects-filter-status').textContent).toBe('Showing 1 project.');

    allBtn.click();
    const allCards = Array.from(document.querySelectorAll('#projects .card[data-category]'))
      .filter((card) => !card.hidden);
    expect(allCards).toHaveLength(4);
  });
});
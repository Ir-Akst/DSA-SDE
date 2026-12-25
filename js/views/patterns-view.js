/**
 * AlgoRecall 2.0 - Algorithmic Patterns Handbook View
 * Extracted from app.js for cleaner modular architecture.
 */
(function () {
  'use strict';

  const C = () => (typeof window !== 'undefined' && window.__AlgoRecallCtx) || {};
  const escapeHtml = (s) => (C().escapeHtml ? C().escapeHtml(s) : String(s || ''));

  let activePatternCategory = 'all';

  function setCategory(cat) {
    activePatternCategory = cat || 'all';
  }

  function renderPatternsHandbook() {
    const container = document.getElementById('patterns-cards-container');
    if (!container || !window.DSA_PATTERNS) return;

    const searchVal = document.getElementById('pattern-search-input')?.value.toLowerCase().trim() || '';

    const filtered = window.DSA_PATTERNS.filter(p => {
      if (activePatternCategory !== 'all' && p.category !== activePatternCategory) {
        return false;
      }
      if (searchVal) {
        const titleMatch = p.title.toLowerCase().includes(searchVal);
        const catMatch = p.category.toLowerCase().includes(searchVal);
        const summaryMatch = (p.summary || '').toLowerCase().includes(searchVal);
        const triggersMatch = (p.whenToUse || []).some(t => t.toLowerCase().includes(searchVal));
        const probsMatch = (p.canonicalProblems || []).some(prob => prob.toLowerCase().includes(searchVal));
        if (!titleMatch && !catMatch && !summaryMatch && !triggersMatch && !probsMatch) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align:center; padding:40px; color:var(--text-dim); background:var(--bg-card); border-radius:var(--radius-lg); border:1px solid var(--border-color);">
          <i class="fa-solid fa-magnifying-glass" style="font-size:32px; color:var(--text-muted); margin-bottom:12px;"></i>
          <h3 style="font-size:16px; color:var(--text-main); margin-bottom:6px;">No Patterns Found</h3>
          <p style="font-size:13px; color:var(--text-muted);">Try a different search keyword or category tab above.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(p => {
      const iconColor = p.color || 'var(--primary)';
      return `
        <div class="pattern-card" id="pattern-${p.id}">
          <div class="pattern-card-header">
            <div class="pattern-title-wrap">
              <div class="pattern-icon-box" style="background:${iconColor}20; color:${iconColor}; border:1px solid ${iconColor}40;">
                <i class="fa-solid ${p.icon || 'fa-code-branch'}"></i>
              </div>
              <div>
                <h3 class="pattern-name">${p.title}</h3>
                <span class="pattern-category-tag">${p.category}</span>
              </div>
            </div>
            <div class="pattern-complexities">
              <span class="pattern-complexity-pill" title="Time Complexity"><i class="fa-solid fa-clock" style="color:${iconColor}; margin-right:4px;"></i>${p.timeComplexity}</span>
              <span class="pattern-complexity-pill" title="Space Complexity"><i class="fa-solid fa-memory" style="color:#94a3b8; margin-right:4px;"></i>${p.spaceComplexity}</span>
            </div>
          </div>

          <p style="font-size:13px; color:var(--text-muted); line-height:1.5; margin:0;">
            ${p.summary}
          </p>

          <div>
            <div class="pattern-section-label">
              <i class="fa-solid fa-bullseye" style="color:${iconColor};"></i> When to Use & Decision Triggers
            </div>
            <ul class="pattern-triggers-list">
              ${p.whenToUse.map(t => `<li>${t}</li>`).join('')}
            </ul>
          </div>

          <div class="pattern-code-box">
            <div class="pattern-code-header">
              <span><i class="fa-solid fa-code" style="color:var(--accent-cyan); margin-right:6px;"></i> Boilerplate Template</span>
              <button class="pattern-copy-btn" data-pattern-id="${p.id}" title="Copy code snippet to clipboard">
                <i class="fa-solid fa-copy"></i> Copy
              </button>
            </div>
            <details class="pattern-code-details">
              <summary style="cursor:pointer; font-size:12px; color:var(--primary-light); padding:8px 12px; user-select:none;">Show code template</summary>
              <pre class="pattern-code-content"><code>${escapeHtml(p.templateCode)}</code></pre>
            </details>
          </div>

          ${p.edgeCases && p.edgeCases.length ? `
            <div class="pattern-edge-cases">
              <div style="font-size:11.5px; font-weight:700; color:#fbbf24; display:flex; align-items:center; gap:6px; margin-bottom:4px;">
                <i class="fa-solid fa-triangle-exclamation"></i> Key Invariants & Edge Cases
              </div>
              <p>${p.edgeCases.join(' • ')}</p>
            </div>
          ` : ''}

          <div>
            <div class="pattern-section-label" style="font-size:11px;">
              <i class="fa-solid fa-star" style="color:#eab308;"></i> Canonical Practice Problems
            </div>
            <div class="pattern-canonical-chips">
              ${p.canonicalProblems.map(probTitle => `
                <button class="pattern-problem-chip btn-jump-problem-search" data-query="${probTitle}">
                  <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:9px;"></i> ${probTitle}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  if (typeof window !== 'undefined') {
    window.PatternsView = {
      render: renderPatternsHandbook,
      setCategory
    };
  }
})();

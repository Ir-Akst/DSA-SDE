/**
 * AlgoRecall 2.0 - Prerequisite Learning Graph View
 * Extracted from app.js using the shared window.__AlgoRecallCtx bridge.
 */
(function () {
  'use strict';

  const C = () => (typeof window !== 'undefined' && window.__AlgoRecallCtx) || {};

  function renderPrerequisiteGraph() {
    const container = document.getElementById('prereq-graph-container');
    if (!container || !window.GraphEngine) return;

    const ctx = C();
    const allProblems = ctx.allProblems || [];
    const userStates = ctx.userStates || {};
    const evaluated = GraphEngine.evaluateGraph(allProblems, userStates);
    const nodes = evaluated.nodes;

    if (!nodes || nodes.length === 0) {
      container.innerHTML = '<div style="color:var(--text-dim); padding:20px;">No graph nodes defined.</div>';
      return;
    }

    const statusClasses = {
      mastered: 'status-mastered',
      proficient: 'status-proficient',
      learning: 'status-learning',
      available: 'status-available',
      locked: 'status-locked'
    };
    const statusBadges = {
      mastered: '<span class="prereq-status-badge" style="background:rgba(16,185,129,0.2); color:#34d399; border:1px solid #10b981;">🏆 Mastered</span>',
      proficient: '<span class="prereq-status-badge" style="background:rgba(6,182,212,0.2); color:#38bdf8; border:1px solid #06b6d4;">Proficient</span>',
      learning: '<span class="prereq-status-badge" style="background:rgba(245,158,11,0.2); color:#fbbf24; border:1px solid #f59e0b;">⏳ Learning</span>',
      available: '<span class="prereq-status-badge" style="background:rgba(139,92,246,0.2); color:#c084fc; border:1px solid #8b5cf6;">Available</span>',
      locked: '<span class="prereq-status-badge" style="background:rgba(100,116,139,0.2); color:#94a3b8; border:1px solid #64748b;">Locked</span>'
    };

    container.innerHTML = nodes.map(node => {
      const cardClass = statusClasses[node.status] || 'status-available';
      const badgeHtml = statusBadges[node.status] || '';
      const prereqTitles = (node.prerequisites || []).map(pId => {
        const pNode = evaluated.nodeMap[pId];
        return pNode ? pNode.title : pId;
      });

      return `
        <div class="prereq-node-card ${cardClass}" id="graph-node-${node.id}">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
            <div>
              <div style="font-size:11px; text-transform:uppercase; letter-spacing:0.5px; color:var(--text-dim);">Tier ${node.level} • ${node.topic}</div>
              <h3 style="font-size:15px; font-weight:700; margin:3px 0 0 0; color:var(--text-main);">${node.title}</h3>
            </div>
            ${badgeHtml}
          </div>

          <p style="font-size:12.5px; color:var(--text-muted); line-height:1.45; margin:0;">
            ${node.summary}
          </p>

          <div>
            <div style="display:flex; justify-content:space-between; font-size:11.5px; margin-bottom:4px;">
              <span style="color:var(--text-dim);">Topic Proficiency</span>
              <strong style="color:var(--text-main);">${node.proficiencyScore}%</strong>
            </div>
            <div class="dimension-bar-track">
              <div class="dimension-bar-fill" style="width:${node.proficiencyScore}%; background:${node.proficiencyScore >= 70 ? '#10b981' : node.proficiencyScore >= 40 ? '#38bdf8' : '#f59e0b'};"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-dim); margin-top:4px;">
              <span>${node.solvedCount} of ${node.totalProblems} Solved</span>
              <span>${node.independentRate}% Independent</span>
            </div>
          </div>

          ${prereqTitles.length > 0 ? `
            <div style="font-size:11px; color:var(--text-dim); background:rgba(255,255,255,0.02); padding:6px 10px; border-radius:6px; border:1px solid rgba(255,255,255,0.04);">
              <strong style="color:var(--text-muted);"><i class="fa-solid fa-link" style="font-size:10px;"></i> Prereqs:</strong> ${prereqTitles.join(', ')}
            </div>
          ` : ''}

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto; padding-top:6px;">
            <span style="font-size:11px; color:var(--accent-cyan);">
              <i class="fa-solid fa-code-fork"></i> ${node.patterns ? node.patterns.join(', ') : ''}
            </span>
            <button class="btn btn-secondary btn-sm btn-prereq-practice" data-topic="${node.topic}" style="font-size:11.5px; padding:4px 10px;">
              <i class="fa-solid fa-play"></i> Practice
            </button>
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.btn-prereq-practice').forEach(btn => {
      btn.addEventListener('click', () => {
        const topic = btn.dataset.topic;
        if (ctx.switchView) ctx.switchView('problems');
        const topicSelect = document.getElementById('filter-topic');
        if (topicSelect) topicSelect.value = topic;
        if (typeof window.renderProblemsTable === 'function') {
          window.renderProblemsTable();
        }
      });
    });
  }

  if (typeof window !== 'undefined') {
    window.GraphView = { render: renderPrerequisiteGraph };
  }
})();

/**
 * AlgoRecall 2.0 - 120-Day Roadmap Library, Views, Modals & Plan Editor
 * Extracted from app.js for modular loading and faster initial startup.
 */
(function () {
  'use strict';

  let editorUndoStack = [];
  const C = () => (typeof window !== "undefined" && window.__AlgoRecallCtx) || {};
  const getProblems = () => C().allProblems || [];
  const getStates = () => C().userStates || {};
  const escapeHtml = (s) => (C().escapeHtml ? C().escapeHtml(s) : String(s || ""));
  const renderDashboard = () => C().renderDashboard && C().renderDashboard();
  const renderDashboardView = () => renderDashboard();
  const updateSidebarBadges = () => C().updateSidebarBadges && C().updateSidebarBadges();
  const updateGamificationHeader = () => C().updateGamificationHeader && C().updateGamificationHeader();
  const switchView = (v, s) => C().switchView && C().switchView(v, s);
  const showPlanConfirmation = (m, n) => C().showPlanConfirmation && C().showPlanConfirmation(m, n);
  const showAppToast = (m, e) => (C().showAppToast ? C().showAppToast(m, e) : showPlanConfirmation(m, e));
  const showAppConfirm = (m, o) => (C().showAppConfirm ? C().showAppConfirm(m, o) : Promise.resolve(false));
  const getLaterProblemsGroupedByTopic = (p, f) => (C().getLaterProblemsGroupedByTopic ? C().getLaterProblemsGroupedByTopic(p, f) : []);
  const renderTopicWiseLaterHtml = (g, c) => (C().renderTopicWiseLaterHtml ? C().renderTopicWiseLaterHtml(g, c) : "");
  const getActiveRoadmapPace = (tp) => (C().getActiveRoadmapPace ? C().getActiveRoadmapPace(tp) : null);
  const applyPaceBadgeStyle = (el, p, d) => C().applyPaceBadgeStyle && C().applyPaceBadgeStyle(el, p, d);
  const startWeekendExam = (t) => C().startWeekendExam && C().startWeekendExam(t);

  // --- VIEW 7: 120-DAY EDITABLE DSA ROADMAP & MULTI-STREAM TRACKER (PHASE 4) ---
  let activeRoadmapFilter = 'all'; // 'all' | 'active' | 'not_started' | 'completed' | 'archived'
  let roadmapLibrarySearchQuery = '';
  let roadmapLibrarySortOrder = 'default';
  let editorWorkingRoadmap = null;
  let editorIsDirty = false;

  let activeRoadmap120Filter = 'all'; // 'all' | 'today' | 'upcoming' | 'completed' | 'incomplete' | 'buffer' | 'current_learning' | 'foundation_revision'
  let roadmap120SearchQuery = '';
  let selectedRoadmap120Days = new Set();
  let roadmap120CompletedCollapsed = false;
  let roadmap120LaterCollapsed = false;

  // --- ROADMAPS LIBRARY & DETAIL CONTROLLER (PHASE 4) ---

  function renderRoadmapsLibrary() {
    const libView = document.getElementById('roadmaps-library-view');
    const detailView = document.getElementById('roadmap-detail-view');
    if (libView) libView.style.display = 'block';
    if (detailView) detailView.style.display = 'none';

    if (!window.RoadmapEngine) return;
    const catalog = (typeof RoadmapEngine.getRoadmapCatalog === 'function')
      ? RoadmapEngine.getRoadmapCatalog(getProblems(), getStates())
      : [];

    const activeId = RoadmapEngine.getActiveRoadmapId ? RoadmapEngine.getActiveRoadmapId() : 'dual_stream_120';
    const grid = document.getElementById('roadmap-library-grid');
    if (!grid) return;

    // Filter by active status filter
    let filtered = catalog.filter(item => {
      if (activeRoadmapFilter === 'all') return !item.isArchived;
      if (activeRoadmapFilter === 'active') return item.isActive && !item.isArchived;
      if (activeRoadmapFilter === 'not_started') return item.status === 'Not Started' && !item.isArchived;
      if (activeRoadmapFilter === 'completed') return (item.status === 'Completed' || item.progressPct >= 100) && !item.isArchived;
      if (activeRoadmapFilter === 'archived') return !!item.isArchived;
      return true;
    });

    // Search query filter
    if (roadmapLibrarySearchQuery) {
      const q = roadmapLibrarySearchQuery.toLowerCase();
      filtered = filtered.filter(item => {
        return (item.title && item.title.toLowerCase().includes(q)) ||
          (item.description && item.description.toLowerCase().includes(q)) ||
          (item.tags && item.tags.some(t => t.toLowerCase().includes(q)));
      });
    }

    // Sort order
    if (roadmapLibrarySortOrder === 'duration-desc') {
      filtered.sort((a, b) => (b.totalDays || 0) - (a.totalDays || 0));
    } else if (roadmapLibrarySortOrder === 'duration-asc') {
      filtered.sort((a, b) => (a.totalDays || 0) - (b.totalDays || 0));
    } else if (roadmapLibrarySortOrder === 'progress-desc') {
      filtered.sort((a, b) => (b.progressPct || 0) - (a.progressPct || 0));
    } else if (roadmapLibrarySortOrder === 'title-asc') {
      filtered.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 40px 20px; text-align: center; background: var(--bg-card); border: 1px dashed var(--border-color); border-radius: var(--radius-lg);">
          <i class="fa-solid fa-map-location" style="font-size: 32px; color: var(--text-dim); margin-bottom: 12px;"></i>
          <h4 style="margin: 0 0 6px 0; color: #f8fafc; font-size: 15px;">No Roadmaps Match Your Filter</h4>
          <p style="margin: 0; font-size: 13px; color: var(--text-muted);">Try adjusting your search query, selecting "All Roadmaps", or creating a custom roadmap.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(item => {
      const isAct = item.isActive;
      const statusBadgeClass = isAct ? 'badge-success' : (item.status === 'Completed' ? 'badge-easy' : (item.status === 'In Progress' ? 'badge-primary' : 'badge-secondary'));

      return `
        <div class="roadmap-card ${isAct ? 'is-active-card' : ''}" data-id="${escapeHtml(item.id)}">
          <div>
            <div class="roadmap-card-header">
              <div class="roadmap-card-title">${escapeHtml(item.title)}</div>
              <span class="badge ${statusBadgeClass}" style="font-size: 10px; padding: 2px 8px; flex-shrink: 0;">
                ${isAct ? '<i class="fa-solid fa-bolt"></i> Active' : escapeHtml(item.status)}
              </span>
            </div>

            <div class="roadmap-card-desc">${escapeHtml(item.description)}</div>

            <div class="roadmap-card-meta">
              <span><i class="fa-solid fa-calendar" style="color:var(--primary-light); margin-right:4px;"></i> ${escapeHtml(item.duration)}</span>
              <span><i class="fa-solid fa-list-check" style="color:#34d399; margin-right:4px;"></i> ${item.completedDays} / ${item.totalDays} ${item.isOverallView ? 'Solved' : 'Days Done'}</span>
            </div>

            <div class="roadmap-card-progress">
              <div class="roadmap-card-progress-top">
                <span style="color:var(--text-muted); font-size:11.5px;">Progress</span>
                <span style="color:#f8fafc; font-weight:700; font-size:12px;">${item.progressPct}%</span>
              </div>
              <div class="progress-bar-container" style="height:6px; background:rgba(255,255,255,0.06); border-radius:3px;">
                <div class="progress-bar-fill" style="width:${item.progressPct}%; height:100%; background:linear-gradient(90deg, var(--primary), var(--secondary)); border-radius:3px;"></div>
              </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:5px; margin-bottom:16px;">
              ${(item.tags || []).map(t => `<span class="badge" style="background:rgba(255,255,255,0.04); color:var(--text-dim); font-size:10px; padding:2px 6px;">${escapeHtml(t)}</span>`).join('')}
            </div>
          </div>

          <div class="roadmap-card-actions">
            <button type="button" class="btn btn-secondary btn-sm btn-roadmap-view-detail" data-id="${escapeHtml(item.id)}" style="flex:1;">
              <i class="fa-solid fa-eye"></i> View Details
            </button>
            ${item.isOverallView ? '' : `
              <button type="button" class="btn btn-secondary btn-sm btn-roadmap-sync" data-id="${escapeHtml(item.id)}" title="Sync solved problems from another roadmap">
                <i class="fa-solid fa-arrows-rotate"></i>
              </button>
            `}
            ${isAct ? `
              <span class="badge badge-success" style="padding:6px 10px; font-size:11px; display:inline-flex; align-items:center; gap:5px;">
                <i class="fa-solid fa-check"></i> Active Roadmap
              </span>
            ` : `
              <button type="button" class="btn btn-primary btn-sm btn-roadmap-set-active" data-id="${escapeHtml(item.id)}" style="flex:1;">
                <i class="fa-solid fa-check"></i> Set as Active
              </button>
            `}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderRoadmapDetail(roadmapId, tab = 'overview') {
    const libView = document.getElementById('roadmaps-library-view');
    const detailView = document.getElementById('roadmap-detail-view');
    if (libView) libView.style.display = 'none';
    if (detailView) detailView.style.display = 'block';

    if (!window.RoadmapEngine) return;
    const targetId = roadmapId || RoadmapEngine.getSelectedRoadmapId() || 'dual_stream_120';
    RoadmapEngine.setSelectedRoadmapId(targetId);
    C().activeRoadmapDetailTab = tab || C().activeRoadmapDetailTab || 'overview';

    const activeId = RoadmapEngine.getActiveRoadmapId();
    const isActive = (targetId === activeId);
    const roadmap = RoadmapEngine.getRoadmap ? RoadmapEngine.getRoadmap(targetId, getStates()) : RoadmapEngine.get120DayRoadmap(getStates());
    const builtinMeta = {
      overall_general: {
        title: '🌐 Overall Performance (All Roadmaps)',
        description: 'Combined union progress across all roadmaps. Switching individual roadmaps keeps solved progress separate.',
        duration: `All ${getProblems().length || 491} Problems`
      },
      core_90_neetcode: {
        title: '⭐ 90-Day Core Roadmap (NeetCode 150)',
        description: 'Recommended lean track: all NeetCode 150 problems in exact dependency order (Easy → Medium → Hard), ~2 new problems/day with Sunday unseen-mock reminders. Zero A2Z fluff.',
        duration: '90 Days (~13 Weeks)'
      },
      dual_stream_120: {
        title: '🚀 120-Day Dual-Stream Roadmap (Trees & BST → Final Phase)',
        description: 'Coordinated curriculum prioritizing Trees, Graphs, DP, and Greedy with concurrent foundation revision, 11 buffer days, and a 30-day mock interview final phase.',
        duration: '120 Days (~17 Weeks)'
      },
      pedagogical_120: {
        title: '🎯 120-Day Pedagogical Roadmap (Foundations → SDE Ready)',
        description: 'Structured sequential track building incrementally from syntax, math and arrays up to advanced graph algorithms and dynamic programming.',
        duration: '120 Days (~17 Weeks)'
      },
      striver_hero: { title: '⚡ Striver SDE Sheet Track', description: 'Comprehensive 491 Striver A2Z roadmap from elementary concepts to advanced interview patterns.', duration: '84 Days (12 Weeks)' },
      faang_60: { title: '💼 FAANG High-Frequency Sprint', description: 'High-frequency interview problems for targeted tech preparation.', duration: '56 Days (8 Weeks)' },
      blind_30: { title: '⚡ Blind 75 Essentials', description: 'Core 75 high-yield patterns for urgent technical interview preparation.', duration: '28 Days (4 Weeks)' }
    }[targetId];
    const totalDays = roadmap?.days?.length || 120;
    const completedDays = (roadmap?.days || []).filter(d => d.isCompleted).length;
    const progressPct = totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;
    const customMeta = RoadmapEngine.progress?.customRoadmaps?.[targetId];
    const meta = {
      id: targetId,
      title: builtinMeta?.title || customMeta?.title || roadmap?.title || targetId,
      description: builtinMeta?.description || customMeta?.description || roadmap?.description || 'Algorithm roadmap curriculum',
      duration: builtinMeta?.duration || `${totalDays} Days`,
      progressPct,
      status: isActive ? 'Active' : (completedDays > 0 ? (completedDays === totalDays ? 'Completed' : 'In Progress') : 'Not Started')
    };

    // Update Header
    const titleEl = document.getElementById('detail-roadmap-title');
    const subEl = document.getElementById('detail-roadmap-subtitle');
    const statusEl = document.getElementById('detail-roadmap-status-badge');
    const actionsContainer = document.getElementById('detail-roadmap-actions-container');

    if (titleEl) titleEl.textContent = meta.title;
    if (subEl) subEl.textContent = meta.description;
    if (statusEl) {
      statusEl.textContent = isActive ? 'Active' : meta.status;
      statusEl.className = isActive ? 'badge badge-success' : 'badge badge-secondary';
    }

    if (actionsContainer) {
      const canReset = targetId === 'core_90_neetcode' || targetId === 'dual_stream_120' || targetId === 'pedagogical_120';
      const syncBtnHtml = targetId !== 'overall_general' ? `
          <button type="button" class="btn btn-secondary btn-sm btn-roadmap-sync" id="btn-detail-sync-roadmap" data-id="${escapeHtml(targetId)}"
            title="Sync overlapping solved problems from one or more other roadmaps"
            style="display:inline-flex; align-items:center; gap:6px; border-color:rgba(56,189,248,0.35); color:#38bdf8;">
            <i class="fa-solid fa-arrows-rotate"></i> Sync with Roadmap
          </button>` : '';
      const resetBtnHtml = canReset ? `
          <button type="button" class="btn btn-secondary btn-sm" id="btn-detail-restore-original" data-id="${escapeHtml(targetId)}"
            title="Reset this roadmap back to its original plan (keeps solved history)"
            style="display:inline-flex; align-items:center; gap:6px;">
            <i class="fa-solid fa-arrow-rotate-left"></i> Reset to Original
          </button>` : '';
      if (isActive) {
        actionsContainer.innerHTML = `
          <span class="badge badge-success" style="padding:6px 12px; font-size:12px; display:inline-flex; align-items:center; gap:6px;">
            <i class="fa-solid fa-check-circle"></i> Active Learning Roadmap
          </span>${syncBtnHtml}${resetBtnHtml}
        `;
      } else {
        actionsContainer.innerHTML = `
          <button type="button" class="btn btn-primary btn-sm btn-roadmap-set-active" data-id="${escapeHtml(targetId)}" id="btn-detail-set-active" style="display:inline-flex; align-items:center; gap:6px;">
            <i class="fa-solid fa-check-circle"></i> Set as Active Learning Roadmap
          </button>${syncBtnHtml}${resetBtnHtml}
        `;
      }
    }

    // Switch Tabs
    document.querySelectorAll('.roadmap-detail-tab-btn').forEach(btn => {
      if (btn.dataset.roadmapTab === C().activeRoadmapDetailTab) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    document.querySelectorAll('.roadmap-detail-panel').forEach(panel => {
      panel.classList.remove('active');
    });

    const activePanel = document.getElementById('panel-roadmap-' + C().activeRoadmapDetailTab);
    if (activePanel) activePanel.classList.add('active');

    if (C().activeRoadmapDetailTab === 'overview') {
      renderRoadmapOverviewTab(roadmap, meta, getStates());
    } else if (C().activeRoadmapDetailTab === 'plan') {
      renderRoadmapPlanPanel(roadmap);
    } else if (C().activeRoadmapDetailTab === 'timeline') {
      renderRoadmapTimelineTab(roadmap, getStates());
    } else if (C().activeRoadmapDetailTab === 'topics') {
      renderRoadmapTopicsTab(roadmap, getStates());
    } else if (C().activeRoadmapDetailTab === 'buffers') {
      renderRoadmapBuffersTab(roadmap, getStates());
    } else if (C().activeRoadmapDetailTab === 'editor') {
      renderRoadmapPlanEditor(roadmap, getStates());
    } else if (C().activeRoadmapDetailTab === 'settings') {
      renderRoadmapSettingsTab(roadmap, meta, getStates());
    }
  }

  function renderRoadmapOverviewTab(roadmap, meta, userStates) {
    if (!roadmap) return;
    const days = roadmap.days || [];
    const totalDays = days.length;
    const completedDays = days.filter(d => d.isCompleted).length;
    const pct = totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;

    const durEl = document.getElementById('ov-stat-duration');
    const progEl = document.getElementById('ov-stat-progress');
    const compEl = document.getElementById('ov-stat-completed-days');

    if (durEl) durEl.textContent = totalDays + ' Days';
    if (progEl) progEl.textContent = pct + '%';
    if (compEl) compEl.textContent = `${completedDays} of ${totalDays} Days Completed`;

    const paceSubEl = document.getElementById('ov-stat-pace-sub');
    if (paceSubEl && window.Roadmap120Engine && typeof Roadmap120Engine.computeSchedulePace === 'function') {
      const pace = Roadmap120Engine.computeSchedulePace(roadmap, userStates);
      paceSubEl.textContent = pace.daysBehind > 0
        ? `Current: Day ${pace.currentDay} / ${pace.totalDays} · ${pace.label} (Target Day ${pace.expectedDay})`
        : `Current: Day ${pace.currentDay} / ${pace.totalDays} · ${pace.label}`;
      paceSubEl.style.color = pace.daysBehind > 0 ? '#fbbf24' : 'var(--text-muted)';
    }

    // Active milestone / phase
    const curProg = (RoadmapEngine && typeof RoadmapEngine.getCurriculumProgress === 'function')
      ? RoadmapEngine.getCurriculumProgress(userStates)
      : null;

    const phaseNameEl = document.getElementById('ov-phase-name');
    const phaseDescEl = document.getElementById('ov-phase-desc');
    const phaseWindowEl = document.getElementById('ov-phase-window');

    if (curProg && phaseNameEl) {
      phaseNameEl.textContent = `Day ${curProg.currentCurriculumDay}: ${curProg.activeMilestoneTopic}`;
      if (phaseDescEl) phaseDescEl.textContent = curProg.activeObjectives || 'Focus on foundational problems in sequence.';
      if (phaseWindowEl) {
        const nextProb = curProg.nextActionProblemId
          ? getProblems().find(item => item.id === curProg.nextActionProblemId)
          : null;
        const nextLabel = nextProb ? nextProb.title : (curProg.nextActionProblemId || 'Completed');
        phaseWindowEl.textContent = `Next problem: ${nextLabel}`;
      }
    }

    // Dedicated "Synced from Other Roadmaps" section
    const syncedSection = document.getElementById('ov-synced-section');
    const syncedBadges = document.getElementById('ov-synced-sources-badges');
    const syncedTotal = document.getElementById('ov-synced-total-badge');
    const syncedList = document.getElementById('ov-synced-problems-list');
    if (syncedSection && window.RoadmapEngine && typeof RoadmapEngine.getSyncedMeta === 'function') {
      const targetId = meta?.id || roadmap?.id || roadmap?.track;
      const syncedMeta = targetId && targetId !== 'overall_general'
        ? RoadmapEngine.getSyncedMeta(targetId)
        : { sources: [], problemMap: {}, problemIds: [] };
      if (syncedMeta.problemIds.length === 0) {
        syncedSection.style.display = 'none';
      } else {
        syncedSection.style.display = 'block';
        if (syncedTotal) syncedTotal.textContent = `${syncedMeta.problemIds.length} synced`;
        if (syncedBadges) {
          syncedBadges.innerHTML = syncedMeta.sources.map(s => `
            <span class="badge" style="background:rgba(255,255,255,0.05); color:#cbd5e1; border:1px solid rgba(148,163,184,0.22); font-size:10.5px; padding:2px 8px;">
              ${escapeHtml(s.sourceTitle || s.sourceId)} · ${s.count}
            </span>
          `).join('');
        }
        if (syncedList) {
          const probLookup = new Map((getProblems() || []).map(p => [p.id, p]));
          syncedList.innerHTML = syncedMeta.problemIds.map(pid => {
            const p = probLookup.get(pid);
            const info = syncedMeta.problemMap[pid] || {};
            const diff = (p && p.difficulty) || '';
            const diffClass = diff ? `badge-${diff.toLowerCase()}` : '';
            return `
              <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:7px 10px; border-radius:6px; background:rgba(15,23,42,0.55); border:1px solid rgba(148,163,184,0.12); font-size:12px;">
                <div style="min-width:0; display:flex; align-items:center; gap:8px;">
                  <i class="fa-solid fa-circle-check" style="color:#34d399; flex-shrink:0;"></i>
                  <span style="color:#f8fafc; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml((p && p.title) || pid)}</span>
                  ${diff ? `<span class="badge ${diffClass}" style="font-size:10px; padding:1px 6px;">${escapeHtml(diff)}</span>` : ''}
                </div>
                <span style="font-size:10.5px; color:#38bdf8; white-space:nowrap;">${escapeHtml(info.sourceTitle || info.sourceId || 'Synced')}</span>
              </div>
            `;
          }).join('');
        }
      }
    }
  }

  function renderRoadmapTimelineTab(roadmap, userStates) {
    const container = document.getElementById('roadmap-timeline-grid-container');
    if (!container || !roadmap) return;
    const days = roadmap.days || [];

    if (days.length === 0) {
      container.innerHTML = '<div class="empty-state" style="grid-column:1 / -1;">No timeline days found for this roadmap.</div>';
      return;
    }

    container.innerHTML = days.map(d => {
      const dNum = d.dayNumber || d.sequenceIndex;
      const isDone = !!d.isCompleted;
      const isBuf = !!d.isBufferDay || d.dayType === 'buffer';
      const isFin = dNum >= 91;

      let bgColor = 'rgba(99, 102, 241, 0.08)';
      let borderColor = 'rgba(99, 102, 241, 0.2)';
      let tagText = 'Learn';
      if (isBuf) {
        bgColor = 'rgba(245, 158, 11, 0.08)';
        borderColor = 'rgba(245, 158, 11, 0.3)';
        tagText = 'Buffer';
      } else if (isFin) {
        bgColor = 'rgba(139, 92, 246, 0.08)';
        borderColor = 'rgba(139, 92, 246, 0.3)';
        tagText = 'Final';
      }

      const streamA = d.streams?.current_learning || (d.tasks || []).find(t => t.stream === 'current_learning');
      const topic = streamA?.topic || streamA?.topicId || d.topic || (isBuf ? 'Buffer Rest' : 'General');

      return `
        <div style="background:${bgColor}; border:1px solid ${borderColor}; border-radius:6px; padding:8px 10px; font-size:11.5px; position:relative; overflow:hidden;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
            <span style="font-weight:700; color:var(--text-main);">Day ${dNum}</span>
            ${isDone ? '<i class="fa-solid fa-check-circle" style="color:#34d399; font-size:11px;"></i>' : `<span style="font-size:9.5px; color:var(--text-dim);">${tagText}</span>`}
          </div>
          <div style="color:var(--text-muted); font-size:11px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${escapeHtml(topic)}">
            ${escapeHtml(topic)}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderRoadmapTopicsTab(roadmap, userStates) {
    const container = document.getElementById('roadmap-topics-curriculum-container');
    if (!container || !roadmap) return;
    const todayPlan = (window.RoadmapEngine && typeof RoadmapEngine.getTodayAuthoritativePlan === 'function')
      ? RoadmapEngine.getTodayAuthoritativePlan(getProblems(), userStates)
      : null;
    render120TopicsView(roadmap, todayPlan, container);
  }

  function renderRoadmapBuffersTab(roadmap, userStates) {
    const container = document.getElementById('roadmap-buffer-cards-container');
    if (!container || !roadmap) return;
    const days = roadmap.days || [];

    const bufferDays = days.filter(d => d.isBufferDay || d.dayType === 'buffer' || ((d.dayNumber || d.sequenceIndex) % 8 === 0 && (d.dayNumber || d.sequenceIndex) <= 90));

    container.innerHTML = bufferDays.map((d, idx) => {
      const dNum = d.dayNumber || d.sequenceIndex;
      const isDone = !!d.isCompleted;
      return `
        <div style="background:var(--bg-card); border:1px solid ${isDone ? '#34d399' : 'rgba(245, 158, 11, 0.3)'}; border-radius:var(--radius-md); padding:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="badge" style="background:rgba(245,158,11,0.15); color:#fbbf24; font-size:11px; font-weight:700;">Buffer #${idx + 1}</span>
              <strong style="color:#f8fafc; font-size:14px;">Day ${dNum}</strong>
            </div>
            ${isDone ? '<span class="badge badge-success" style="font-size:10px;">Completed</span>' : '<span class="badge badge-secondary" style="font-size:10px;">Flexible Rest</span>'}
          </div>
          <p style="font-size:12.5px; color:var(--text-muted); margin:0 0 10px 0; line-height:1.4;">
            ${escapeHtml(d.bufferReason || 'Weekly consolidation, reattempt weak problems from SRS, or rest.')}
          </p>
          <div style="font-size:11.5px; color:var(--text-dim); display:flex; justify-content:space-between; align-items:center;">
            <span>Scheduled after Day ${dNum - 1}</span>
            <button type="button" class="btn btn-secondary btn-sm btn-action-mark-day-done" data-day="${dNum}" style="font-size:10.5px; padding:2px 8px;">
              ${isDone ? 'Mark Incomplete' : 'Mark Taken'}
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderRoadmapPlanEditor(roadmap, userStates) {
    const container = document.getElementById('plan-editor-days-container');
    if (!container || !roadmap) return;

    // Working copy initialization
    if (!editorWorkingRoadmap || editorWorkingRoadmap.roadmapId !== roadmap.roadmapId) {
      editorWorkingRoadmap = JSON.parse(JSON.stringify(roadmap));
      editorIsDirty = false;
    }

    const dirtyBadge = document.getElementById('roadmap-editor-dirty-badge');
    if (dirtyBadge) {
      if (editorIsDirty) {
        dirtyBadge.classList.remove('clean');
      } else {
        dirtyBadge.classList.add('clean');
      }
    }

    const filterType = document.getElementById('editor-filter-type')?.value || 'all';
    let days = editorWorkingRoadmap.days || [];

    if (filterType === 'learning') {
      days = days.filter(d => !d.isBufferDay && d.dayType !== 'buffer' && (d.dayNumber || d.sequenceIndex) <= 90);
    } else if (filterType === 'buffer') {
      days = days.filter(d => d.isBufferDay || d.dayType === 'buffer');
    } else if (filterType === 'final_phase') {
      days = days.filter(d => (d.dayNumber || d.sequenceIndex) >= 91);
    } else if (filterType === 'incomplete') {
      days = days.filter(d => !d.isCompleted);
    }

    container.innerHTML = days.map(d => {
      const dNum = d.dayNumber || d.sequenceIndex;
      const isBuf = !!d.isBufferDay || d.dayType === 'buffer';
      const isFin = dNum >= 91;

      const streamA = d.streams?.current_learning || (d.tasks || []).find(t => t.stream === 'current_learning') || {};
      const streamB = d.streams?.foundation_revision || (d.tasks || []).find(t => t.stream === 'foundation_revision') || {};

      const probIdsA = streamA.problemIds || [];
      const probIdsB = streamB.problemIds || [];

      return `
        <div class="plan-editor-day-card ${isBuf ? 'day-buffer' : (isFin ? 'day-final' : '')}" data-day="${dNum}">
          <div class="plan-editor-day-top">
            <div style="display:flex; align-items:center; gap:10px;">
              <strong style="color:#f8fafc; font-size:15px;">Day ${dNum}</strong>
              <select class="filter-select editor-day-type-select" data-day="${dNum}" style="font-size:11.5px; padding:2px 8px;">
                <option value="learning" ${!isBuf && !isFin ? 'selected' : ''}>Learning Day</option>
                <option value="buffer" ${isBuf ? 'selected' : ''}>Buffer Day</option>
                <option value="final_phase" ${isFin ? 'selected' : ''}>Final Phase (Mock/Revision)</option>
              </select>
            </div>

            <div style="display:flex; align-items:center; gap:8px;">
              <span style="font-size:11px; color:var(--text-dim);">Est: ${streamA.estimatedMinutes || 60}m</span>
              <button type="button" class="btn btn-secondary btn-sm btn-editor-shift-day" data-day="${dNum}" data-dir="up" title="Move Up" style="padding:2px 6px; font-size:10px;">▲</button>
              <button type="button" class="btn btn-secondary btn-sm btn-editor-shift-day" data-day="${dNum}" data-dir="down" title="Move Down" style="padding:2px 6px; font-size:10px;">▼</button>
            </div>
          </div>

          ${isBuf ? `
            <div style="padding:8px 0;">
              <label style="font-size:11.5px; color:var(--text-muted); display:block; margin-bottom:4px;">Buffer / Rest Reason:</label>
              <input type="text" class="plan-editor-input-sm editor-buffer-reason-input" data-day="${dNum}" value="${escapeHtml(d.bufferReason || 'Weekly consolidation & recovery')}">
            </div>
          ` : `
            <div class="plan-editor-stream-row">
              <!-- Stream A -->
              <div class="plan-editor-stream-col">
                <span style="font-size:11px; font-weight:700; color:var(--stream-learn-accent); text-transform:uppercase; letter-spacing:0.04em;">Stream A: Deep Learn</span>
                <input type="text" class="plan-editor-input-sm editor-stream-a-topic" data-day="${dNum}" value="${escapeHtml(streamA.topic || streamA.topicId || '')}" placeholder="Topic Name">
                <input type="text" class="plan-editor-input-sm editor-stream-a-subtopic" data-day="${dNum}" value="${escapeHtml(streamA.subtopic || streamA.subtopicId || '')}" placeholder="Subtopic / Focus" style="margin-top:4px;">

                <div class="plan-editor-problem-chips">
                  ${probIdsA.map(pId => {
        const pObj = getProblems().find(item => item.id === pId);
        const pTitle = pObj ? pObj.title : pId;
        return `
                    <span class="plan-editor-prob-chip" title="${escapeHtml(pId)}">
                      <span>${escapeHtml(pTitle)}</span>
                      <button type="button" class="btn-remove-prob" data-day="${dNum}" data-stream="a" data-pid="${escapeHtml(pId)}">&times;</button>
                    </span>
                  `;
      }).join('')}
                </div>
              </div>

              <!-- Stream B -->
              <div class="plan-editor-stream-col">
                <span style="font-size:11px; font-weight:700; color:var(--stream-topic-accent); text-transform:uppercase; letter-spacing:0.04em;">Stream B: Topic Revision</span>
                <input type="text" class="plan-editor-input-sm editor-stream-b-topic" data-day="${dNum}" value="${escapeHtml(streamB.topic || streamB.topicId || '')}" placeholder="Revision Topic">
                <input type="text" class="plan-editor-input-sm editor-stream-b-subtopic" data-day="${dNum}" value="${escapeHtml(streamB.subtopic || streamB.subtopicId || '')}" placeholder="Revision Subtopic" style="margin-top:4px;">

                <div class="plan-editor-problem-chips">
                  ${probIdsB.map(pId => {
        const pObj = getProblems().find(item => item.id === pId);
        const pTitle = pObj ? pObj.title : pId;
        return `
                    <span class="plan-editor-prob-chip" title="${escapeHtml(pId)}">
                      <span>${escapeHtml(pTitle)}</span>
                      <button type="button" class="btn-remove-prob" data-day="${dNum}" data-stream="b" data-pid="${escapeHtml(pId)}">&times;</button>
                    </span>
                  `;
      }).join('')}
                </div>
              </div>
            </div>
          `}
        </div>
      `;
    }).join('');
  }

  function renderRoadmapSettingsTab(roadmap, meta, userStates) {
    const dailyMinsSelect = document.getElementById('roadmap-settings-daily-minutes');
    const weeklyDaysSelect = document.getElementById('roadmap-settings-weekly-days');
    const archiveBtn = document.getElementById('btn-toggle-archive-roadmap');

    if (dailyMinsSelect && roadmap?.settings) {
      dailyMinsSelect.value = String(roadmap.settings.dailyMinutes || 120);
    }
    if (weeklyDaysSelect && roadmap?.settings) {
      weeklyDaysSelect.value = String(roadmap.settings.weeklyStudyDays || 5);
    }
    if (archiveBtn) {
      archiveBtn.innerHTML = meta.isArchived
        ? '<i class="fa-solid fa-box-open"></i> Unarchive Roadmap'
        : '<i class="fa-solid fa-box-archive"></i> Archive Roadmap';
    }
  }

  function syncRoadmapPaceBannerKPIs(todayPlan, roadmap, curProg) {
    const pace = getActiveRoadmapPace(todayPlan || (window.RoadmapEngine?.getTodayAuthoritativePlan?.(getProblems(), getStates())));
    const activeProg = curProg || (window.RoadmapEngine?.getCurriculumProgress?.(getStates()));
    const kpiHealthEl = document.getElementById('roadmap-120-kpi-health');
    const kpiTargetDateEl = document.getElementById('roadmap-120-kpi-target-date');
    if (kpiHealthEl) {
      if (pace.daysBehind > 0) {
        kpiHealthEl.innerHTML = `<span style="color:#fbbf24;">${pace.daysBehind} ${pace.daysBehind === 1 ? 'Day' : 'Days'} Behind</span>`;
      } else if (pace.daysAhead > 0) {
        kpiHealthEl.innerHTML = `<span style="color:#34d399;">${pace.daysAhead} ${pace.daysAhead === 1 ? 'Day' : 'Days'} Ahead</span>`;
      } else if (todayPlan?.differences?.hasDifference) {
        kpiHealthEl.innerHTML = '<span style="color:#f59e0b;">Adjusted</span>';
      } else {
        kpiHealthEl.innerHTML = '<span style="color:#34d399;">On Track</span>';
      }
    }
    if (kpiTargetDateEl) {
      kpiTargetDateEl.textContent = `Current: Day ${pace.currentDay}/${pace.totalDays} · Calendar: Day ${pace.expectedDay}`;
    }

    const dayBadgeEl = document.getElementById('roadmap-active-day-badge');
    const headingEl = document.getElementById('roadmap-active-day-heading');
    const objEl = document.getElementById('roadmap-active-day-objectives');
    const countEl = document.getElementById('roadmap-active-day-problem-count');
    const minsEl = document.getElementById('roadmap-active-day-minutes');
    const srsEl = document.getElementById('roadmap-active-day-srs-due');
    const actionBtnText = document.getElementById('btn-roadmap-primary-action-text');

    if (dayBadgeEl) dayBadgeEl.textContent = `Day ${pace.currentDay} of ${pace.totalDays}`;
    applyPaceBadgeStyle(document.getElementById('roadmap-active-pace-badge'), pace, true);
    if (headingEl) headingEl.textContent = `Day ${pace.currentDay}: ${todayPlan?.streamA?.topic || activeProg?.activeMilestoneTopic || 'Trees'} — ${todayPlan?.streamA?.subtopic || activeProg?.activeMilestoneSubtopic || ''}`;
    if (objEl && activeProg) objEl.textContent = activeProg.activeObjectives || 'Complete assigned foundational problems in sequence.';
    if (countEl) countEl.textContent = todayPlan?.streamA?.problemIds?.length || activeProg?.activeDay?.streams?.current_learning?.problemIds?.length || 4;
    if (minsEl) minsEl.textContent = todayPlan?.streamA?.estimatedMinutes || activeProg?.activeDay?.streams?.current_learning?.estimatedMinutes || 60;
    if (srsEl) srsEl.textContent = todayPlan?.streamC?.dueCount || 0;
    if (actionBtnText) {
      actionBtnText.textContent = pace.currentDay === 1 ? 'Start Day 1' : `Continue Day ${pace.currentDay}`;
    }
  }

  function renderRoadmapView() {
    if (!window.RoadmapEngine) return;
    if (!RoadmapEngine.progress) {
      RoadmapEngine.initProgress();
    }

    // Toggle subview: library vs detail (skip rendering hidden Daily Plan DOM unless plan tab is active)
    if (C().currentRoadmapSubview === 'library') {
      renderRoadmapsLibrary();
    } else {
      const selectedId = RoadmapEngine.getSelectedRoadmapId ? RoadmapEngine.getSelectedRoadmapId() : 'dual_stream_120';
      renderRoadmapDetail(selectedId, C().activeRoadmapDetailTab || 'overview');
    }
  }

  function renderRoadmapPlanPanel(explicitPlan = null) {
    const activeTrack = RoadmapEngine.progress.activeTrack || 'dual_stream_120';
    const plan120 = explicitPlan || (RoadmapEngine.getRoadmap ? RoadmapEngine.getRoadmap(activeTrack, getStates()) : RoadmapEngine.get120DayRoadmap(getStates()));
    const todayPlan = RoadmapEngine.getTodayAuthoritativePlan(getProblems(), getStates());
    const isCore90 = activeTrack === 'core_90_neetcode';
    const isPedagogicalTrack = activeTrack === 'pedagogical_120' || isCore90;

    const trackSelect = document.getElementById('roadmap-track-select');
    if (trackSelect && activeTrack) {
      trackSelect.value = activeTrack;
    }

    // 1. Calculate Overall Plan Progress & KPIs
    const completedDays = plan120.days.filter(d => d.isCompleted).length;
    const totalDays = plan120.days.length;
    const completionPct = totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;

    const statProgressEl = document.getElementById('roadmap-stat-progress');
    const kpiProgressSubEl = document.getElementById('roadmap-120-kpi-progress-sub');
    const trackProgressFill = document.getElementById('roadmap-track-progress-fill');

    if (statProgressEl) statProgressEl.textContent = `${completionPct}%`;
    if (kpiProgressSubEl) kpiProgressSubEl.textContent = `${completedDays} of ${totalDays} Days Complete`;
    if (trackProgressFill) trackProgressFill.style.width = `${completionPct}%`;

    // 2. Track Solved & Unsolved Counts
    let trackSolvedCount = 0;
    getProblems().forEach(p => {
      if (getStates()[p.id]?.lastReviewed) trackSolvedCount++;
    });
    const trackUnsolvedCount = getProblems().length - trackSolvedCount;

    const statTrackSolvedEl = document.getElementById('roadmap-stat-solved-count');
    const statTrackUnsolvedEl = document.getElementById('roadmap-stat-unsolved-count');
    if (statTrackSolvedEl) statTrackSolvedEl.textContent = `${trackSolvedCount} / ${getProblems().length}`;
    if (statTrackUnsolvedEl) statTrackUnsolvedEl.textContent = `${trackUnsolvedCount}`;

    // 3. Legacy Cycle Progress (Mon - Sun, 7 days)
    let completedDaysInCycle = 0;
    for (let d = 1; d <= 7; d++) {
      if (RoadmapEngine.isDayCompleted(activeTrack, 1, d)) {
        completedDaysInCycle++;
      }
    }
    const statDaysDoneEl = document.getElementById('roadmap-stat-days-done');
    if (statDaysDoneEl) statDaysDoneEl.textContent = `${completedDaysInCycle} / 7`;

    // 4b. Fetch Active Curriculum Progress
    const curProg = (RoadmapEngine && typeof RoadmapEngine.getCurriculumProgress === 'function') ?
      RoadmapEngine.getCurriculumProgress(getStates()) : null;

    // 4. Stream & Focus KPIs
    const kpiTitleA = document.getElementById('roadmap-120-kpi-title-a');
    const kpiTitleB = document.getElementById('roadmap-120-kpi-title-b');
    const statActiveFocusEl = document.getElementById('roadmap-stat-active-focus');
    const kpiSubtopicLearnEl = document.getElementById('roadmap-120-kpi-subtopic-learn');
    const kpiReviseTopicEl = document.getElementById('roadmap-120-kpi-revise-topic');
    const kpiSubtopicReviseEl = document.getElementById('roadmap-120-kpi-subtopic-revise');

    if (isPedagogicalTrack) {
      if (kpiTitleA) kpiTitleA.innerHTML = '<i class="fa-solid fa-compass"></i> Today\'s Topic';
      if (kpiTitleB) kpiTitleB.innerHTML = '<i class="fa-solid fa-layer-group"></i> Active Phase';
      if (statActiveFocusEl) statActiveFocusEl.textContent = todayPlan?.streamA?.topic || (curProg && curProg.activeMilestoneTopic) || 'Arrays & Hashing';
      if (kpiSubtopicLearnEl) kpiSubtopicLearnEl.textContent = todayPlan?.streamA?.subtopic || (curProg && curProg.activeMilestoneSubtopic) || 'Core Pattern Practice';
      if (kpiReviseTopicEl) kpiReviseTopicEl.textContent = plan120?.title || (curProg && curProg.activePhase) || 'Core Study Track';
      if (kpiSubtopicReviseEl) kpiSubtopicReviseEl.textContent = `Day ${todayPlan?.dayNumber || (curProg ? curProg.currentCurriculumDay : 1)} of ${totalDays}`;
    } else {
      if (kpiTitleA) kpiTitleA.innerHTML = '<i class="fa-solid fa-book-open"></i> Stream A: Learn';
      if (kpiTitleB) kpiTitleB.innerHTML = '<i class="fa-solid fa-rotate-left"></i> Stream B: Revision';
      if (statActiveFocusEl) statActiveFocusEl.textContent = todayPlan.streamA?.topic || 'Graphs';
      if (kpiSubtopicLearnEl) kpiSubtopicLearnEl.textContent = todayPlan.streamA?.subtopic || 'BFS & DFS';
      if (kpiReviseTopicEl) kpiReviseTopicEl.textContent = todayPlan.streamB?.topic || 'Maths';
      if (kpiSubtopicReviseEl) kpiSubtopicReviseEl.textContent = todayPlan.streamB?.subtopic || 'Number Theory';
    }

    const kpiSrsDueEl = document.getElementById('roadmap-120-kpi-srs-due');
    if (kpiSrsDueEl) kpiSrsDueEl.textContent = `${todayPlan.streamC?.dueCount || 0} Due`;

    syncRoadmapPaceBannerKPIs(todayPlan, plan120, curProg);

    // 5. Update Active View Tab Buttons
    document.querySelectorAll('.roadmap-120-view-btn').forEach(btn => {
      if (btn.dataset.roadmapView === C().activeRoadmap120View) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // 6. Update Active Filter Pills
    document.querySelectorAll('.roadmap-120-filter-pill').forEach(pill => {
      if (pill.dataset.filter === activeRoadmap120Filter) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });

    // 7. Update Bulk Action Bar
    const bulkBarEl = document.getElementById('roadmap-120-bulk-bar');
    const bulkCountEl = document.getElementById('roadmap-120-bulk-count');
    if (bulkBarEl && bulkCountEl) {
      if (selectedRoadmap120Days.size > 0) {
        bulkBarEl.style.display = 'flex';
        bulkCountEl.textContent = `${selectedRoadmap120Days.size} Days Selected`;
      } else {
        bulkBarEl.style.display = 'none';
      }
    }

    // 8. Render Selected View Mode
    const contentArea = document.getElementById('roadmap-120-content-area');
    const legacyWrap = document.getElementById('roadmap-120-legacy-wrap');

    if (C().activeRoadmap120View === 'legacy_cycle') {
      if (contentArea) contentArea.style.display = 'none';
      if (legacyWrap) legacyWrap.style.display = 'block';

      // Render 7-day selector pills strip
      const schedule = RoadmapEngine.getSchedule(activeTrack, getProblems());
      const currentWeek = schedule[0] || { weekNumber: 1, title: 'Core Practice', topic: 'Arrays & Hashing', days: [] };
      const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat (Review)', 'Sun (Exam)'];
      const progressTxtEl = document.getElementById('roadmap-week-progress-txt');
      if (progressTxtEl) {
        const cyclePercent = Math.round((completedDaysInCycle / 7) * 100);
        progressTxtEl.textContent = `${completedDaysInCycle} / 7 Days Complete (${cyclePercent}%)`;
      }

      if (!RoadmapEngine.progress.selectedDay || RoadmapEngine.progress.selectedDay > 7 || RoadmapEngine.progress.selectedDay < 1) {
        RoadmapEngine.progress.selectedDay = 1;
      }
      const currentDay = currentWeek.days.find(d => d.dayNumber === RoadmapEngine.progress.selectedDay) || currentWeek.days[0];

      const daysPillsContainer = document.getElementById('roadmap-days-pills-container');
      if (daysPillsContainer) {
        daysPillsContainer.innerHTML = '';
        currentWeek.days.forEach((day, idx) => {
          const isDayDone = RoadmapEngine.isDayCompleted(activeTrack, 1, day.dayNumber);
          const isDayActive = day.dayNumber === RoadmapEngine.progress.selectedDay;
          const hasCustomTopic = !!RoadmapEngine.getDayCustomTopic(activeTrack, 1, day.dayNumber);

          const pill = document.createElement('button');
          pill.className = `roadmap-day-pill ${isDayActive ? 'active' : ''} ${isDayDone ? 'completed' : ''} ${day.isWeekend ? 'weekend' : ''}`;
          pill.dataset.dayNum = day.dayNumber;

          let icon = isDayDone ? '<i class="fa-solid fa-check"></i>' : (day.isExamDay ? '<i class="fa-solid fa-trophy"></i>' : day.isReviewDay ? '<i class="fa-solid fa-bolt"></i>' : (hasCustomTopic ? '<i class="fa-solid fa-shuffle"></i>' : `<i class="fa-solid fa-code"></i>`));
          let dayName = dayNames[idx] || `Day ${day.dayNumber}`;
          let label = day.isExamDay ? `Day 7: Weekend Test 🏆` : day.isReviewDay ? `Day 6: Flashcards ⚡` : `Day ${day.dayNumber} (${dayName})`;

          pill.innerHTML = `${icon} <span>${label}</span>`;
          pill.addEventListener('click', () => {
            RoadmapEngine.progress.selectedWeek = 1;
            RoadmapEngine.progress.selectedDay = day.dayNumber;
            RoadmapEngine.saveProgress();
            renderRoadmapView();
          });
          daysPillsContainer.appendChild(pill);
        });
      }

      renderActiveDayContent(activeTrack, currentWeek, currentDay);
    } else {
      if (legacyWrap) legacyWrap.style.display = 'none';
      if (contentArea) {
        contentArea.style.display = 'block';
        if (C().activeRoadmap120View === 'list') {
          render120ListView(plan120, todayPlan);
        } else if (C().activeRoadmap120View === 'calendar') {
          render120CalendarView(plan120, todayPlan);
        } else if (C().activeRoadmap120View === 'topics') {
          render120TopicsView(plan120, todayPlan);
        } else if (C().activeRoadmap120View === 'audit') {
          render120AuditView();
        }
      }
    }
  }

  function render120ListView(plan120, todayPlan) {
    const container = document.getElementById('roadmap-120-content-area');
    if (!container) return;

    const query = (roadmap120SearchQuery || '').toLowerCase().trim();
    const isProbSolved = (pid) => {
      const st = getStates()[pid];
      return Boolean(st && (st.lastReviewed || st.solved) && st.lastRating !== 'failed');
    };

    const rmActiveTrack = (window.RoadmapEngine && RoadmapEngine.progress?.activeTrack) || 'dual_stream_120';
    const isDualStreamMode = plan120.schemaVersion >= 8 || plan120.dualStreamMode === 'connected' || (plan120.track !== 'pedagogical_120' && rmActiveTrack === 'dual_stream_120');
    const isPedagogicalMode = !isDualStreamMode && (plan120.track === 'pedagogical_120' || rmActiveTrack === 'pedagogical_120');

    const isDayCompleted = (d) => {
      if (d.isCompleted) return true;
      if (d.isBufferDay || d.type === 'buffer') return false;
      const streamAIds = d.streams?.current_learning?.problemIds || [];
      const streamAStatus = d.streams?.current_learning?.status;
      const revTask = (d.tasks || []).find(t => t.stream === 'foundation_revision');
      const streamBEmptyOrDone = !revTask || revTask.empty || revTask.status === 'completed' ||
        revTask.status === 'skipped' || (revTask.problemIds || []).length === 0;
      const allASolved = streamAIds.length > 0 && streamAIds.every(isProbSolved);
      if (d._laterEmpty && !d.isCompleted && !d._isCompleted) return false;
      if (streamAIds.length === 0 && (streamAStatus === 'completed' || d._repackedEmpty) && streamBEmptyOrDone) {
        return true;
      }
      if (isPedagogicalMode && allASolved) return true;
      if (isDualStreamMode && allASolved && streamBEmptyOrDone) return true;
      return false;
    };

    const probLookup = new Map(getProblems().map(p => [p.id, p]));
    const matchesProblemQuery = (id) => {
      if (!query) return true;
      if (id.toLowerCase().includes(query)) return true;
      const p = probLookup.get(id);
      return Boolean(p && ((p.title || '').toLowerCase().includes(query) || (p.topic || '').toLowerCase().includes(query) || (p.pattern || '').toLowerCase().includes(query)));
    };

    const filteredDays = plan120.days.filter(d => {
      const dayDone = isDayCompleted(d);
      if (activeRoadmap120Filter === 'today' && d.dayNumber !== todayPlan.dayNumber) return false;
      if (activeRoadmap120Filter === 'upcoming' && (d.dayNumber < todayPlan.dayNumber || dayDone)) return false;
      if (activeRoadmap120Filter === 'completed' && !dayDone) return false;
      if (activeRoadmap120Filter === 'later') return false;
      if (activeRoadmap120Filter === 'incomplete' && dayDone) return false;
      if (activeRoadmap120Filter === 'buffer' && !d.isBufferDay && d.type !== 'buffer') return false;
      if (activeRoadmap120Filter === 'current_learning' && (d.isBufferDay || d.streams?.current_learning?.status === 'completed')) return false;
      if (activeRoadmap120Filter === 'foundation_revision' && (d.isBufferDay || d.streams?.foundation_revision?.status === 'completed')) return false;

      if (query) {
        const matchNum = `day ${d.dayNumber}`.includes(query) || `${d.dayNumber}` === query;
        const matchStreamA = (d.streams?.current_learning?.topic || '').toLowerCase().includes(query) ||
          (d.streams?.current_learning?.subtopic || '').toLowerCase().includes(query) ||
          (d.streams?.current_learning?.learningObjectives || '').toLowerCase().includes(query);
        const matchStreamB = (d.streams?.foundation_revision?.topic || '').toLowerCase().includes(query) ||
          (d.streams?.foundation_revision?.subtopic || '').toLowerCase().includes(query) ||
          (d.streams?.foundation_revision?.revisionObjectives || '').toLowerCase().includes(query);
        const matchBuffer = (d.bufferReason || '').toLowerCase().includes(query) || (d.notes || '').toLowerCase().includes(query);
        const matchProb = (d.streams?.current_learning?.problemIds || []).some(matchesProblemQuery) ||
          (d.streams?.foundation_revision?.problemIds || []).some(matchesProblemQuery);
        if (!matchNum && !matchStreamA && !matchStreamB && !matchBuffer && !matchProb) return false;
      }
      return true;
    });

    const pendingDays = filteredDays.filter(d => !isDayCompleted(d));
    const completedDays = filteredDays.filter(d => isDayCompleted(d));

    // Gather all solved learning problems (shifted via Problem List + solved inside day cards)
    const solvedProblemIdSet = new Set();
    const solvedProblemsToShow = [];
    (plan120.problemListCompletedIds || []).forEach(pid => {
      if (isProbSolved(pid) && !solvedProblemIdSet.has(pid) && matchesProblemQuery(pid)) {
        solvedProblemIdSet.add(pid);
        solvedProblemsToShow.push({ id: pid, source: 'problem_list' });
      }
    });
    plan120.days.forEach(d => {
      (d.streams?.current_learning?.problemIds || []).forEach(pid => {
        if (isProbSolved(pid) && !solvedProblemIdSet.has(pid) && matchesProblemQuery(pid)) {
          solvedProblemIdSet.add(pid);
          solvedProblemsToShow.push({ id: pid, source: `Day ${d.dayNumber}` });
        }
      });
    });

    const laterGroups = getLaterProblemsGroupedByTopic(plan120, matchesProblemQuery);
    const totalLaterProblems = laterGroups.reduce((sum, g) => sum + g.items.length, 0);

    if (filteredDays.length === 0 && (activeRoadmap120Filter !== 'completed' || solvedProblemsToShow.length === 0) && (activeRoadmap120Filter !== 'later' || totalLaterProblems === 0)) {
      container.innerHTML = `
        <div style="text-align:center; padding:48px 20px; background:var(--bg-elevated); border-radius:var(--radius-lg); border:1px dashed var(--border-color); margin-top:16px;">
          <i class="fa-solid fa-filter-circle-xmark" style="font-size:36px; margin-bottom:14px; color:var(--primary); opacity:0.6;"></i>
          <h4 style="color:#f8fafc; font-size:16px; margin:0 0 6px;">No Matching Days Found</h4>
          <p style="font-size:13px; color:var(--text-dim); max-width:420px; margin:0 auto 16px;">No roadmap days matched your current search and filter selections.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-clear-roadmap-filter">
            <i class="fa-solid fa-arrows-rotate"></i> Reset Filters
          </button>
        </div>
      `;
      document.getElementById('btn-clear-roadmap-filter')?.addEventListener('click', () => {
        activeRoadmap120Filter = 'all';
        roadmap120SearchQuery = '';
        const searchInput = document.getElementById('roadmap-120-search-input');
        if (searchInput) searchInput.value = '';
        renderRoadmapView();
      });
      return;
    }

    const renderDayCard = (d) => {
      const isToday = d.dayNumber === todayPlan.dayNumber;
      const isSelected = selectedRoadmap120Days.has(d.dayNumber);
      const isDayEffectivelyCompleted = isDayCompleted(d);

      const pTopic = d.topic || d.streams?.current_learning?.topic || 'Basics & Math';
      const pSubtopic = d.subtopic || d.streams?.current_learning?.subtopic || 'Language Basics & Syntax';
      const pObjectives = d.objectives || d.streams?.current_learning?.learningObjectives || d.streams?.current_learning?.objectives || 'Master foundational algorithmic concepts and patterns in sequence.';
      const pProblemIds = d.streams?.current_learning?.problemIds || [];
      const pEstMins = d.streams?.current_learning?.estimatedMinutes || (d.isBufferDay ? 0 : 60);
      const pPhase = d.phase || (d.dayNumber <= 13 ? 'Phase 1: Foundations & Syntax' : (d.dayNumber <= 50 ? 'Phase 2: Core Linear Structures' : (d.dayNumber <= 85 ? 'Phase 3: Hierarchical & Non-Linear' : 'Phase 4: Advanced Algorithms & Capstone')));

      const totalEstMins = isPedagogicalMode ? pEstMins : ((d.streams?.current_learning?.estimatedMinutes || 0) +
        (d.streams?.foundation_revision?.estimatedMinutes || 0) +
        (d.streams?.srs_due?.estimatedMinutes || 0));

      const basePedIds = (isDayEffectivelyCompleted && pProblemIds.length === 0 && Array.isArray(d._compactedSolvedIds))
        ? d._compactedSolvedIds
        : pProblemIds;
      const visiblePedIds = isDayEffectivelyCompleted ? basePedIds : pProblemIds.filter(pid => !isProbSolved(pid));
      const pedSolvedHereCount = pProblemIds.filter(isProbSolved).length;

      const probRowsHtml = visiblePedIds.map((pid, idx) => {
        const p = probLookup.get(pid) || { id: pid, title: pid, difficulty: 'Easy' };
        const isSolved = isProbSolved(p.id);
        const diff = (p.difficulty || 'Easy').toLowerCase();
        const diffColor = diff === 'easy' ? '#34d399' : (diff === 'medium' ? '#fbbf24' : '#f87171');
        return `
          <div class="roadmap-pedagogical-prob-row ${isSolved ? 'solved' : ''}" style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; background:${isSolved ? 'rgba(52,211,153,0.06)' : 'rgba(255,255,255,0.03)'}; border:1px solid ${isSolved ? 'rgba(52,211,153,0.3)' : 'rgba(255,255,255,0.08)'}; border-radius:10px; transition:all 0.2s ease; gap:12px; margin-bottom:8px;">
            <div style="display:flex; align-items:center; gap:12px; min-width:0; flex:1;">
              <span style="font-size:12px; font-weight:700; color:${isSolved ? '#34d399' : 'var(--text-dim)'}; width:28px; text-align:center;">
                ${isSolved ? '<i class="fa-solid fa-circle-check" style="font-size:15px;"></i>' : `#${idx + 1}`}
              </span>
              <div style="min-width:0; flex:1;">
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <span style="font-size:13.5px; font-weight:600; color:${isSolved ? '#94a3b8' : '#f8fafc'}; text-decoration:${isSolved ? 'line-through' : 'none'};">
                    ${escapeHtml(p.title)}
                  </span>
                  <span class="badge" style="background:${diffColor}22; color:${diffColor}; border:1px solid ${diffColor}44; font-size:10px; padding:2px 6px;">
                    ${p.difficulty || 'Easy'}
                  </span>
                  ${p.pattern ? `<span class="badge" style="background:rgba(255,255,255,0.06); color:var(--text-dim); font-size:10px; padding:2px 6px;">${escapeHtml(p.pattern)}</span>` : ''}
                </div>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              ${isSolved ? `<span class="badge badge-mastered" style="font-size:11px; padding:4px 8px;"><i class="fa-solid fa-check"></i> Solved</span>` : ''}
              <button type="button" class="btn ${isSolved ? 'btn-secondary' : 'btn-primary'} btn-sm btn-action-detail" data-id="${p.id}" style="font-size:11.5px; padding:5px 12px; border-radius:6px;" title="Solve ${escapeHtml(p.title)}">
                <i class="fa-solid ${isSolved ? 'fa-book-open' : 'fa-play'}"></i>
                <span>${isSolved ? 'Review' : 'Solve'}</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm btn-action-trainer" data-id="${p.id}" style="font-size:11px; padding:5px 8px; border-radius:6px;" title="Open Solution Discovery Trainer">
                <i class="fa-solid fa-brain"></i>
              </button>
              ${!isSolved ? `
                <button type="button" class="btn btn-secondary btn-sm btn-action-mark-later" data-id="${p.id}" data-topic="${escapeHtml(pTopic)}" style="font-size:11px; padding:5px 9px; border-radius:6px; color:#fbbf24;" title="Mark '${escapeHtml(p.title)}' for Later">
                  <i class="fa-regular fa-clock"></i> Later
                </button>` : ''}
            </div>
          </div>
        `;
      }).join('');

      const streamAAllIds = d.streams?.current_learning?.problemIds || [];
      const compactedSolvedPreviewIds = (isDayEffectivelyCompleted && streamAAllIds.length === 0 && Array.isArray(d._compactedSolvedIds))
        ? d._compactedSolvedIds
        : [];
      const streamAPendingIds = isDayEffectivelyCompleted
        ? (streamAAllIds.length > 0 ? streamAAllIds : compactedSolvedPreviewIds)
        : streamAAllIds.filter(pid => !isProbSolved(pid));
      const streamASolvedInDayCount = streamAAllIds.filter(isProbSolved).length;
      const streamAChipsHtml = streamAPendingIds.length > 0
        ? streamAPendingIds.map(pid => {
            const p = probLookup.get(pid) || { id: pid, title: pid, difficulty: 'Medium' };
            const isSolved = isProbSolved(p.id);
            return `
              <span style="display:inline-flex; align-items:center; gap:3px;">
                <button type="button" class="roadmap-120-prob-pill ${isSolved ? 'solved' : ''} btn-action-detail" data-id="${p.id}" title="${escapeHtml(p.title)}">
                  <i class="fa-solid ${isSolved ? 'fa-check' : 'fa-code'}"></i>
                  <span style="max-width:130px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(p.title)}</span>
                  <span class="badge badge-${(p.difficulty || 'medium').toLowerCase()}" style="font-size:9px; padding:1px 4px;">${p.difficulty}</span>
                </button>
                ${(!isSolved && !isDayEffectivelyCompleted) ? `
                  <button type="button" class="btn btn-secondary btn-sm btn-action-mark-later" data-id="${p.id}" data-topic="${escapeHtml(d.streams?.current_learning?.topic || pTopic)}" style="padding:3px 6px; font-size:10px; border-radius:6px; color:#fbbf24;" title="Mark '${escapeHtml(p.title)}' for Later">
                    <i class="fa-regular fa-clock"></i>
                  </button>` : ''}
              </span>
            `;
          }).join('')
        : (d._laterEmpty
            ? `<div style="font-size:11.5px; color:#fbbf24; padding:6px 10px; background:rgba(245,158,11,0.08); border:1px solid rgba(245,158,11,0.22); border-radius:6px;"><i class="fa-regular fa-clock"></i> Remaining problems moved to Saved for Later</div>`
            : `<div style="font-size:11.5px; color:#34d399; padding:6px 10px; background:rgba(16,185,129,0.08); border:1px solid rgba(16,185,129,0.22); border-radius:6px;"><i class="fa-solid fa-circle-check"></i> All learning problems completed &amp; shifted to Completed</div>`);

      return `
        <div class="roadmap-120-day-card ${isDayEffectivelyCompleted ? 'completed' : ''} ${d.isBufferDay ? 'buffer-day' : ''} ${isToday ? 'today-active' : ''}" data-day-num="${d.dayNumber}">
          <div class="roadmap-120-day-header">
            <div class="day-left">
              <input type="checkbox" class="roadmap-120-day-checkbox" data-day="${d.dayNumber}" ${isSelected ? 'checked' : ''} aria-label="Select Day ${d.dayNumber}">
              <span class="roadmap-120-day-number-badge"><i class="fa-solid fa-calendar-day"></i> Day ${d.dayNumber}</span>
              ${isPedagogicalMode ? `<span class="badge" style="background:rgba(99,102,241,0.18); color:var(--primary-light); border:1px solid rgba(99,102,241,0.3); font-size:11px;">${escapeHtml(pPhase)}</span>` : ''}
              ${isToday ? `<span class="badge" style="background:rgba(139,124,255,0.25); color:#a78bfa; border:1px solid rgba(139,124,255,0.4); font-weight:700;"><i class="fa-solid fa-bullseye"></i> TODAY</span>` : ''}
              ${d.isBufferDay ? `<span class="roadmap-120-buffer-tag"><i class="fa-solid fa-mug-hot"></i> Buffer: ${escapeHtml(d.bufferReason || 'Flex Buffer')}</span>` : ''}
              ${isDayEffectivelyCompleted ? `<span class="badge badge-mastered" style="font-weight:700;"><i class="fa-solid fa-check"></i> Completed</span>` : ''}
              ${!d.isBufferDay ? `<span class="badge" style="background:rgba(255,255,255,0.06); color:var(--text-muted);"><i class="fa-solid fa-clock"></i> ~${totalEstMins}m</span>` : ''}
            </div>
            <div class="day-actions">
              <button type="button" class="btn btn-secondary btn-sm btn-roadmap-toggle-complete" data-day="${d.dayNumber}" title="${isDayEffectivelyCompleted ? 'Mark as Incomplete' : 'Mark as Completed'}">
                <i class="fa-solid ${isDayEffectivelyCompleted ? 'fa-arrow-rotate-left' : 'fa-circle-check'}"></i> <span>${isDayEffectivelyCompleted ? 'Undo' : 'Done'}</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm btn-roadmap-edit-day" data-day="${d.dayNumber}" title="Edit Day Details & Objectives">
                <i class="fa-solid fa-pen-to-square"></i> <span>Edit</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm btn-roadmap-insert-after" data-day="${d.dayNumber}" title="Insert Blank Buffer Day After This Day">
                <i class="fa-solid fa-plus"></i> <span>Buffer</span>
              </button>
              ${!d.isBufferDay ? `<button type="button" class="btn btn-secondary btn-sm btn-roadmap-split-day" data-day="${d.dayNumber}" title="Split Workload Across Two Days"><i class="fa-solid fa-arrows-split-up-and-left"></i> <span>Split</span></button>` : ''}
              <button type="button" class="btn btn-secondary btn-sm btn-roadmap-shift-from" data-day="${d.dayNumber}" title="Shift Remaining Plan Starting Here">
                <i class="fa-solid fa-forward-step"></i> <span>Shift</span>
              </button>
              <div style="display:flex; gap:2px;">
                ${d.dayNumber > 1 ? `<button type="button" class="btn btn-secondary btn-sm btn-roadmap-move-day" data-day="${d.dayNumber}" data-dir="up" title="Move Day Earlier"><i class="fa-solid fa-arrow-up"></i></button>` : ''}
                ${d.dayNumber < plan120.days.length ? `<button type="button" class="btn btn-secondary btn-sm btn-roadmap-move-day" data-day="${d.dayNumber}" data-dir="down" title="Move Day Later"><i class="fa-solid fa-arrow-down"></i></button>` : ''}
              </div>
            </div>
          </div>

          ${d.isBufferDay ? `
            <div class="roadmap-120-buffer-notice">
              <i class="fa-solid fa-mug-hot" style="font-size:24px; color:#f59e0b;"></i>
              <div>
                <h4 style="margin:0; font-size:14px; color:#f8fafc;">Buffer &amp; Rest Day: ${escapeHtml(d.bufferReason || 'Flex Catch-up')}</h4>
                <p style="margin:4px 0 0; font-size:12.5px; color:var(--text-muted); line-height:1.4;">
                  ${escapeHtml(d.notes || 'Reserved for reviewing backlogs or taking a rest without disturbing roadmap sequence.')}
                </p>
              </div>
            </div>
          ` : isPedagogicalMode ? `
            <div class="roadmap-pedagogical-day-body" style="padding:14px 18px; background:rgba(255,255,255,0.015); border-radius:10px; margin-top:8px;">
              <div style="margin-bottom:14px; padding-bottom:10px; border-bottom:1px solid rgba(255,255,255,0.06);">
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                  <div>
                    <div style="font-size:15px; font-weight:700; color:#f8fafc; display:flex; align-items:center; gap:8px;">
                      <span class="badge" style="background:rgba(99,102,241,0.2); color:var(--primary-light); font-size:11px; padding:3px 8px; border-radius:6px; font-weight:700;">${escapeHtml(pTopic)}</span>
                      <span>${escapeHtml(pSubtopic)}</span>
                    </div>
                    <p style="font-size:12.5px; color:var(--text-muted); margin:6px 0 0; line-height:1.4;">
                      <i class="fa-solid fa-bullseye" style="color:var(--primary-light); margin-right:4px;"></i>
                      ${escapeHtml(pObjectives)}
                    </p>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="badge" style="background:rgba(255,255,255,0.05); color:var(--text-dim); font-size:11.5px; padding:4px 8px;"><i class="fa-solid fa-clock"></i> ~${pEstMins}m</span>
                    <span class="badge" style="background:rgba(255,255,255,0.05); color:var(--text-dim); font-size:11.5px; padding:4px 8px;"><i class="fa-solid fa-list-check"></i> ${visiblePedIds.length} Pending</span>
                  </div>
                </div>
              </div>
              <div>
                <div style="font-size:11px; font-weight:700; color:var(--text-dim); text-transform:uppercase; letter-spacing:0.05em; margin-bottom:8px; display:flex; align-items:center; gap:6px;">
                  <i class="fa-solid fa-arrow-down-1-9" style="color:var(--primary-light);"></i>
                  <span>${isDayEffectivelyCompleted ? 'Completed Day Problems' : 'Pending Problem Sequence (Solve in Order)'}</span>
                </div>
                <div style="display:flex; flex-direction:column; gap:6px;">
                  ${probRowsHtml || '<div style="font-size:12px; color:#34d399; padding:8px;"><i class="fa-solid fa-check"></i> All problems solved!</div>'}
                </div>
                ${!isDayEffectivelyCompleted && pedSolvedHereCount > 0 ? `<div style="font-size:11px; color:#34d399; margin-top:4px;"><i class="fa-solid fa-circle-check"></i> ${pedSolvedHereCount} solved problem(s) moved to Completed</div>` : ''}
              </div>
              ${isToday && todayPlan.streamC?.dueProblems?.length > 0 ? `
                <div style="margin-top:14px; padding:10px 14px; background:rgba(245,158,11,0.08); border:1px solid rgba(245,158,11,0.25); border-radius:8px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                    <span style="font-size:11.5px; font-weight:700; color:#fbbf24;"><i class="fa-solid fa-clock-rotate-left"></i> Spaced Repetition Due Today (${todayPlan.streamC.dueProblems.length})</span>
                  </div>
                  <div style="display:flex; flex-wrap:wrap; gap:6px;">
                    ${todayPlan.streamC.dueProblems.slice(0, 6).map(p => `
                      <button type="button" class="btn btn-secondary btn-sm btn-action-review" data-id="${p.id}" style="font-size:10.5px; padding:3px 8px;">
                        <i class="fa-solid fa-rotate-left" style="color:#fbbf24;"></i> ${escapeHtml(p.title)}
                      </button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
          ` : `
            <div class="roadmap-120-streams-grid">
              <div class="roadmap-120-stream-box stream-a">
                <div class="stream-box-header">
                  <span class="stream-box-title" style="color:var(--stream-learn-accent);">
                    <i class="fa-solid fa-book-open"></i> Stream A: Learn
                  </span>
                  <div style="display:inline-flex; align-items:center; gap:6px;">
                    <span style="font-size:11px; color:var(--text-dim);">~${d.streams?.current_learning?.estimatedMinutes || 60}m</span>
                    <div class="quick-topic-shift-btns" title="Adjust '${escapeHtml(d.streams?.current_learning?.topic || '')}' topic order in roadmap">
                      <button type="button" class="btn-quick-topic-shift" data-stream="current_learning" data-topic="${escapeHtml(d.streams?.current_learning?.topic || '')}" data-dir="up" title="Move Topic Up">▲</button>
                      <button type="button" class="btn-quick-topic-shift" data-stream="current_learning" data-topic="${escapeHtml(d.streams?.current_learning?.topic || '')}" data-dir="down" title="Move Topic Down">▼</button>
                    </div>
                  </div>
                </div>
                <div style="font-size:14px; font-weight:700; color:#f8fafc; margin-top:4px;">
                  ${escapeHtml(d.streams?.current_learning?.topic || 'General DSA')}
                </div>
                <div style="font-size:12px; color:var(--text-dim); margin-top:2px;">
                  ${escapeHtml(d.streams?.current_learning?.subtopic || '')}
                </div>
                <div style="font-size:11.5px; color:var(--text-muted); margin-top:6px;">
                  <i class="fa-solid fa-bullseye" style="color:var(--stream-learn-accent);"></i> ${escapeHtml(d.streams?.current_learning?.learningObjectives || 'Master core algorithmic technique')}
                </div>
                <div class="roadmap-120-prob-chips-container" style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
                  ${streamAChipsHtml}
                </div>
                ${!isDayEffectivelyCompleted && streamASolvedInDayCount > 0 ? `<div style="font-size:11px; color:#34d399; margin-top:6px;"><i class="fa-solid fa-circle-check"></i> ${streamASolvedInDayCount} solved in Completed</div>` : ''}
                <div style="display:flex; gap:6px; margin-top:10px; border-top:1px dashed rgba(139,124,255,0.2); padding-top:8px;">
                  <button type="button" class="btn btn-secondary btn-sm btn-roadmap-practice-topic" data-topic="${escapeHtml(d.streams?.current_learning?.topic || '')}" style="font-size:10.5px; padding:3px 7px;">
                    <i class="fa-solid fa-layer-group"></i> Practice Topic
                  </button>
                  <button type="button" class="btn btn-secondary btn-sm btn-task-skip" data-day="${d.dayNumber}" data-stream="current_learning" style="font-size:10.5px; padding:3px 7px;">
                    <i class="fa-solid fa-forward"></i> Skip
                  </button>
                  <button type="button" class="btn btn-secondary btn-sm btn-task-defer" data-day="${d.dayNumber}" data-stream="current_learning" style="font-size:10.5px; padding:3px 7px;">
                    <i class="fa-solid fa-clock"></i> Defer
                  </button>
                  <button type="button" class="btn btn-secondary btn-sm btn-task-replace" data-day="${d.dayNumber}" data-stream="current_learning" style="font-size:10.5px; padding:3px 7px;">
                    <i class="fa-solid fa-pen"></i> Edit
                  </button>
                </div>
              </div>

              <div class="roadmap-120-stream-box stream-b">
                <div class="stream-box-header">
                  <span class="stream-box-title" style="color:var(--stream-topic-accent);">
                    <i class="fa-solid fa-rotate-left"></i> Stream B: Revision
                    <span style="font-size:9.5px; font-weight:400; color:var(--text-dim); margin-left:4px; background:rgba(66,214,197,0.1); padding:1px 6px; border-radius:4px; border:1px solid rgba(66,214,197,0.2);">Reinforces what you already learned</span>
                  </span>
                  <div style="display:inline-flex; align-items:center; gap:6px;">
                    ${(function () {
          const revTask = (d.tasks || []).find(t => t.stream === 'foundation_revision');
          const isEmpty = revTask?.empty || !d.streams?.foundation_revision?.topic;
          if (isEmpty) return '<span style="font-size:11px; color:var(--text-dim); padding:2px 6px; background:rgba(255,255,255,0.04); border-radius:4px;">No eligible topics yet</span>';
          return '<span style="font-size:11px; color:var(--text-dim);">~' + (d.streams?.foundation_revision?.estimatedMinutes || 30) + 'm</span>';
        })()}
                    <div class="quick-topic-shift-btns" title="Adjust revision topic order">
                      <button type="button" class="btn-quick-topic-shift" data-stream="foundation_revision" data-topic="${escapeHtml(d.streams?.foundation_revision?.topic || '')}" data-dir="up" title="Move Topic Up">↑</button>
                      <button type="button" class="btn-quick-topic-shift" data-stream="foundation_revision" data-topic="${escapeHtml(d.streams?.foundation_revision?.topic || '')}" data-dir="down" title="Move Topic Down">↓</button>
                    </div>
                  </div>
                </div>
                ${(function () {
          const revTask = (d.tasks || []).find(t => t.stream === 'foundation_revision');
          const streamBData = d.streams?.foundation_revision;
          const isEmpty = revTask?.empty || (!streamBData?.topic && !revTask?.topicId);
          const emptyReason = revTask?.emptyReason || streamBData?.emptyReason;
          const consolidation = revTask?.consolidationSuggestion || streamBData?.consolidationSuggestion;
          const revisionReason = revTask?.revisionReason || streamBData?.revisionReason;
          const revTopic = streamBData?.topic || revTask?.topicId || '';
          const revSubtopic = streamBData?.subtopic || revTask?.subtopicId || '';
          const revObjectives = streamBData?.revisionObjectives || streamBData?.objectives || revTask?.objectives || '';
          const revProblemIds = streamBData?.problemIds || revTask?.problemIds || [];
          const revStatus = streamBData?.status || revTask?.status || 'pending';
          const isCompleted = revStatus === 'completed';

          if (isEmpty) {
            return `
                      <div style="padding:12px; background:rgba(255,255,255,0.025); border-radius:8px; margin-top:6px; border:1px dashed rgba(66,214,197,0.15);">
                        <div style="display:flex; align-items:flex-start; gap:10px;">
                          <i class="fa-solid fa-seedling" style="color:rgba(66,214,197,0.4); font-size:18px; margin-top:2px; flex-shrink:0;"></i>
                          <div>
                            <div style="font-size:12.5px; font-weight:600; color:var(--text-dim); margin-bottom:4px;">Stream B: Not active yet</div>
                            <div style="font-size:11.5px; color:var(--text-muted); line-height:1.5;">${escapeHtml(emptyReason || 'Complete Stream A topics first to unlock revision.')}</div>
                            ${consolidation ? '<div style="margin-top:8px; font-size:11px; color:rgba(99,102,241,0.8); padding:6px 8px; background:rgba(99,102,241,0.08); border-radius:6px; border-left:2px solid rgba(99,102,241,0.3);"><i class="fa-solid fa-lightbulb" style="margin-right:4px;"></i>' + escapeHtml(consolidation) + '</div>' : ''}
                          </div>
                        </div>
                      </div>`;
          }

                  const probChips = revProblemIds.map(pid => {
                    const p = probLookup.get(pid) || { id: pid, title: pid, difficulty: 'Easy' };
                    const st = getStates()[p.id];
                    const isSolved = !!(st && st.lastReviewed);
                    const conf = st?.confidence || (st?.lastRating === 'simple' ? 4 : st?.lastRating === 'failed' ? 1 : 3);
                    const instability = isSolved && conf <= 2;
                    const chipStyle = instability ? 'border-color:rgba(239,68,68,0.4); background:rgba(239,68,68,0.06);' : '';
                    return `<span style="display:inline-flex; align-items:center; gap:3px;">
                      <button type="button" class="roadmap-120-prob-pill ${isSolved ? 'solved' : ''} btn-action-detail" data-id="${p.id}" title="${escapeHtml(p.title)}" style="${chipStyle}">
                        <i class="fa-solid ${instability ? 'fa-triangle-exclamation' : isSolved ? 'fa-check' : 'fa-rotate-right'}"></i>
                        <span style="max-width:130px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(p.title)}</span>
                        <span class="badge badge-${(p.difficulty || 'easy').toLowerCase()}" style="font-size:9px; padding:1px 4px;">${p.difficulty}</span>
                      </button>
                      ${!isSolved ? `<button type="button" class="btn btn-secondary btn-sm btn-action-mark-later" data-id="${p.id}" data-topic="${escapeHtml(revTopic || p.topic || '')}" style="padding:3px 6px; font-size:10px; border-radius:6px; color:#fbbf24;" title="Mark '${escapeHtml(p.title)}' for Later"><i class="fa-regular fa-clock"></i></button>` : ''}
                    </span>`;
          }).join('');

          return `
                    <div style="font-size:14px; font-weight:700; color:#f8fafc; margin-top:4px; display:flex; align-items:center; gap:6px;">
                      <span class="badge" style="background:rgba(66,214,197,0.12); color:rgba(66,214,197,0.9); font-size:10.5px; padding:2px 7px; border-radius:5px;">${escapeHtml(revTopic)}</span>
                      ${isCompleted ? '<span class="badge" style="background:rgba(16,185,129,0.15); color:#34d399; font-size:10px; padding:2px 6px; border-radius:4px;"><i class="fa-solid fa-check"></i> Done</span>' : ''}
                    </div>
                    <div style="font-size:12px; color:var(--text-dim); margin-top:2px;">${escapeHtml(revSubtopic)}</div>
                    ${revisionReason ? '<div style="font-size:10.5px; color:rgba(66,214,197,0.6); margin-top:4px; display:flex; align-items:flex-start; gap:4px;"><i class="fa-solid fa-circle-info" style="margin-top:2px; flex-shrink:0;"></i><span>' + escapeHtml(revisionReason) + '</span></div>' : ''}
                    <div style="font-size:11.5px; color:var(--text-muted); margin-top:6px;">
                      <i class="fa-solid fa-arrows-rotate" style="color:var(--stream-topic-accent);"></i> ${escapeHtml(revObjectives)}
                    </div>
                    ${revProblemIds.length > 0 ? `<div class="roadmap-120-prob-chips-container" style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">${probChips}</div>` : '<div style="margin-top:8px; font-size:11px; color:var(--text-dim); font-style:italic;">No specific problems assigned — free recall session.</div>'}
                    <div style="display:flex; gap:6px; margin-top:10px; border-top:1px dashed rgba(66,214,197,0.2); padding-top:8px;">
                      <button type="button" class="btn btn-primary btn-sm" onclick="switchView('practice','catalog')" style="font-size:10.5px; padding:4px 10px; background:rgba(66,214,197,0.15); border-color:rgba(66,214,197,0.4); color:rgba(66,214,197,0.9);">
                        <i class="fa-solid fa-play"></i> Start Revision
                      </button>
                      <button type="button" class="btn btn-secondary btn-sm btn-task-skip" data-day="${d.dayNumber}" data-stream="foundation_revision" style="font-size:10.5px; padding:3px 7px;">
                        <i class="fa-solid fa-forward"></i> Skip
                      </button>
                      <button type="button" class="btn btn-secondary btn-sm btn-task-defer" data-day="${d.dayNumber}" data-stream="foundation_revision" style="font-size:10.5px; padding:3px 7px;">
                        <i class="fa-solid fa-clock"></i> Defer
                      </button>
                    </div>`;
        })()}
              </div>

              <div class="roadmap-120-stream-box stream-c">
                <div class="stream-box-header">
                  <span class="stream-box-title" style="color:var(--stream-srs-accent);">
                    <i class="fa-solid fa-clock-rotate-left"></i> Stream C: SRS Due
                  </span>
                  <span style="font-size:11px; color:var(--text-dim);">~${d.streams?.srs_due?.estimatedMinutes || 20}m</span>
                </div>
                ${isToday ? `
                  <div style="margin-top:4px;">
                    <div style="display:flex; align-items:center; gap:6px;">
                      <span class="badge badge-due" style="font-size:12px; font-weight:700;">${todayPlan.streamC?.dueCount || 0} Reviews Due Today</span>
                    </div>
                    ${todayPlan.streamC?.dueProblems && todayPlan.streamC.dueProblems.length > 0 ? `
                      <div style="display:flex; flex-direction:column; gap:6px; margin-top:8px; max-height:160px; overflow-y:auto;">
                        ${todayPlan.streamC.dueProblems.map(p => `
                          <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.2); padding:6px 8px; border-radius:var(--radius-sm); border:1px solid rgba(245,190,101,0.2);">
                            <span style="font-size:12px; color:#f8fafc; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:160px;">${escapeHtml(p.title)}</span>
                            <div style="display:flex; gap:4px;">
                              <button type="button" class="btn btn-primary btn-sm btn-action-review" data-id="${p.id}" style="font-size:10px; padding:2px 6px;">Revise</button>
                              <button type="button" class="btn btn-secondary btn-sm btn-action-detail" data-id="${p.id}" style="font-size:10px; padding:2px 6px;"><i class="fa-solid fa-file-lines"></i></button>
                            </div>
                          </div>
                        `).join('')}
                      </div>
                    ` : `<div style="font-size:12px; color:#34d399; margin-top:10px; display:flex; align-items:center; gap:6px;"><i class="fa-solid fa-check-circle"></i> All SRS reviews up-to-date!</div>`}
                  </div>
                ` : `
                  <div style="margin-top:6px;">
                    <div style="font-size:12.5px; color:#f8fafc; font-weight:600;">SRS Interval Consolidation</div>
                    <div style="font-size:11.5px; color:var(--text-muted); margin-top:4px; line-height:1.4;">Dynamic spaced repetition slots (~${d.streams?.srs_due?.targetCount || 2} reviews). Genuine intervals calculated live from review history.</div>
                  </div>
                `}
              </div>
            </div>
          `}
          ${d.notes ? `<div style="font-size:11.5px; color:var(--text-dim); margin-top:8px; border-top:1px dashed var(--border-color); padding-top:6px;"><i class="fa-regular fa-note-sticky" style="color:var(--primary); margin-right:4px;"></i> ${escapeHtml(d.notes)}</div>` : ''}
        </div>
      `;
    };

    const showPendingSection = activeRoadmap120Filter !== 'completed' && activeRoadmap120Filter !== 'later';
    const showLaterSection = activeRoadmap120Filter !== 'completed';
    const showCompletedSection = activeRoadmap120Filter !== 'incomplete' && activeRoadmap120Filter !== 'later';

    const solvedPoolHtml = solvedProblemsToShow.length > 0 ? `
      <div id="roadmap-120-solved-pool" style="background:rgba(16,185,129,0.06); border:1px solid rgba(52,211,153,0.28); border-radius:var(--radius-md); padding:14px 16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <span style="font-size:12.5px; font-weight:700; color:#34d399;">
            <i class="fa-solid fa-circle-check"></i> Solved Problems Moved from Pending (${solvedProblemsToShow.length})
          </span>
          <span style="font-size:11px; color:var(--text-dim);">Removed from pending slots; unsolved questions shifted forward</span>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:6px;">
          ${solvedProblemsToShow.map(entry => {
            const p = probLookup.get(entry.id) || { id: entry.id, title: entry.id, topic: '', difficulty: 'Easy' };
            return `
              <button type="button" class="roadmap-120-prob-pill solved btn-action-detail" data-id="${p.id}" title="${escapeHtml(p.title)} (${escapeHtml(p.topic || '')})">
                <i class="fa-solid fa-check"></i>
                <span style="max-width:160px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(p.title)}</span>
                ${p.topic ? `<span style="font-size:9.5px; opacity:0.75;">${escapeHtml(p.topic)}</span>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    ` : '';

    let html = `
      <div class="roadmap-120-sections-summary" style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-top:16px; padding:12px 16px; background:var(--bg-elevated); border:1px solid var(--border-color); border-radius:var(--radius-md);">
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <span class="badge" style="background:rgba(139,124,255,0.16); color:var(--primary-light); border:1px solid rgba(139,124,255,0.35); font-weight:700; padding:4px 10px;">
            <i class="fa-solid fa-hourglass-half"></i> Pending: ${pendingDays.length} Days
          </span>
          <span class="badge" id="roadmap-later-count-badge" style="background:rgba(245,158,11,0.14); color:#fbbf24; border:1px solid rgba(245,158,11,0.3); font-weight:700; padding:4px 10px;">
            <i class="fa-regular fa-clock"></i> Later: ${totalLaterProblems} Problems
          </span>
          <span class="badge badge-mastered" style="font-weight:700; padding:4px 10px;">
            <i class="fa-solid fa-circle-check"></i> Completed: ${completedDays.length} Days &bull; ${solvedProblemsToShow.length} Solved Problems
          </span>
        </div>
        <span style="font-size:11.5px; color:var(--text-dim);">
          Solved from Problem List automatically move to Completed &amp; shift unsolved tasks forward
        </span>
      </div>
    `;

    if (showPendingSection) {
      html += `
        <section id="roadmap-120-pending-section" style="margin-top:18px;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <h3 style="margin:0; font-size:15px; font-weight:700; color:#f8fafc; display:flex; align-items:center; gap:8px;">
              <i class="fa-solid fa-list-check" style="color:var(--primary-light);"></i>
              <span>Pending Plan</span>
              <span class="badge" style="background:rgba(139,124,255,0.18); color:var(--primary-light); font-size:11px;">${pendingDays.length} Days</span>
            </h3>
          </div>
          <div id="roadmap-120-pending-days-list" style="display:flex; flex-direction:column; gap:16px;">
            ${pendingDays.length > 0 ? pendingDays.map(renderDayCard).join('') : `
              <div style="padding:20px; text-align:center; background:rgba(52,211,153,0.06); border:1px dashed rgba(52,211,153,0.3); border-radius:var(--radius-md); color:#34d399; font-size:13px;">
                <i class="fa-solid fa-trophy"></i> All pending days in this filter are completed!
              </div>
            `}
          </div>
        </section>
      `;
    }

    if (showLaterSection) {
      html += `
        <section id="roadmap-120-later-section" style="margin-top:24px; padding-top:18px; border-top:1px solid var(--border-color);">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <h3 style="margin:0; font-size:15px; font-weight:700; color:#fbbf24; display:flex; align-items:center; gap:8px;">
              <i class="fa-regular fa-clock"></i>
              <span>Saved for Later (Topic-Wise Order)</span>
              <span class="badge" style="background:rgba(245,158,11,0.16); color:#fbbf24; font-size:11px;">${totalLaterProblems} Problems</span>
            </h3>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-toggle-roadmap-later-section" aria-expanded="${!roadmap120LaterCollapsed}">
              <i class="fa-solid ${roadmap120LaterCollapsed ? 'fa-chevron-down' : 'fa-chevron-up'}"></i>
              <span>${roadmap120LaterCollapsed ? 'Show Saved for Later' : 'Collapse Later'}</span>
            </button>
          </div>
          <div id="roadmap-120-later-body" style="display:${roadmap120LaterCollapsed ? 'none' : 'flex'}; flex-direction:column; gap:12px;">
            ${renderTopicWiseLaterHtml(laterGroups, false)}
          </div>
        </section>
      `;
    }

    if (showCompletedSection) {
      html += `
        <section id="roadmap-120-completed-section" style="margin-top:26px; padding-top:18px; border-top:1px solid var(--border-color);">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <h3 style="margin:0; font-size:15px; font-weight:700; color:#34d399; display:flex; align-items:center; gap:8px;">
              <i class="fa-solid fa-circle-check"></i>
              <span>Completed</span>
              <span class="badge badge-mastered" style="font-size:11px;">${completedDays.length} Days &bull; ${solvedProblemsToShow.length} Solved</span>
            </h3>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-toggle-roadmap-completed-section" aria-expanded="${!roadmap120CompletedCollapsed}">
              <i class="fa-solid ${roadmap120CompletedCollapsed ? 'fa-chevron-down' : 'fa-chevron-up'}"></i>
              <span>${roadmap120CompletedCollapsed ? 'Show Completed' : 'Collapse Completed'}</span>
            </button>
          </div>
          <div id="roadmap-120-completed-body" style="display:${roadmap120CompletedCollapsed ? 'none' : 'flex'}; flex-direction:column; gap:14px;">
            ${solvedPoolHtml}
            ${completedDays.length > 0 ? completedDays.map(renderDayCard).join('') : (solvedPoolHtml ? '' : `
              <div style="padding:18px; text-align:center; background:rgba(255,255,255,0.02); border:1px dashed var(--border-color); border-radius:var(--radius-md); color:var(--text-dim); font-size:12.5px;">
                No completed days or moved problem-list solves yet.
              </div>
            `)}
          </div>
        </section>
      `;
    }

    container.innerHTML = html;
  }

  function render120CalendarView(plan120, todayPlan) {
    const container = document.getElementById('roadmap-120-content-area');
    if (!container) return;

    const totalWeeks = Math.ceil(plan120.days.length / 7);
    let html = `
      <div style="margin-top:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h3 style="font-size:15px; font-weight:700; color:#f8fafc; margin:0;">
            <i class="fa-solid fa-calendar-days" style="color:var(--primary); margin-right:6px;"></i> ${plan120.days.length}-Day Interactive Calendar Overview
          </h3>
          <span style="font-size:12px; color:var(--text-dim);">${totalWeeks} Total Weeks (${plan120.days.length} Days)</span>
        </div>
        <div class="roadmap-120-calendar-container">
    `;

    for (let w = 0; w < totalWeeks; w++) {
      const weekDays = plan120.days.slice(w * 7, (w + 1) * 7);
      html += `
        <div class="roadmap-120-calendar-week">
          <div class="calendar-week-header">Week ${w + 1}</div>
          <div class="calendar-days-row">
            ${weekDays.map(d => {
        const isToday = d.dayNumber === todayPlan.dayNumber;
        return `
                <div class="calendar-day-cell ${d.isCompleted ? 'completed' : ''} ${d.isBufferDay ? 'buffer' : ''} ${isToday ? 'today' : ''}" data-day="${d.dayNumber}" title="Click to edit Day ${d.dayNumber}">
                  <div class="calendar-cell-top">
                    <span class="cell-day-num">D${d.dayNumber}</span>
                    ${d.isCompleted ? '<i class="fa-solid fa-circle-check cell-check" style="color:#34d399; font-size:11px;"></i>' : ''}
                  </div>
                  ${d.isBufferDay ? `
                    <div class="cell-buffer-txt"><i class="fa-solid fa-mug-hot"></i> Buffer</div>
                  ` : `
                    <div class="cell-topic-chip stream-a" title="${escapeHtml(d.streams?.current_learning?.topic || '')}">
                      ${escapeHtml(d.streams?.current_learning?.topic || 'DSA')}
                    </div>
                    <div class="cell-topic-chip stream-b" title="${escapeHtml(d.streams?.foundation_revision?.topic || '')}">
                      ${escapeHtml(d.streams?.foundation_revision?.topic || 'Rev')}
                    </div>
                  `}
                </div>
              `;
      }).join('')}
          </div>
        </div>
      `;
    }

    html += `
        </div>
      </div>
    `;
    container.innerHTML = html;
  }

  function render120TopicsView(plan120, todayPlan, targetContainer = null) {
    const container = targetContainer
      ? (typeof targetContainer === 'string' ? document.getElementById(targetContainer) : targetContainer)
      : document.getElementById('roadmap-120-content-area');
    if (!container) return;

    const streamATopicsList = window.RoadmapEngine ? RoadmapEngine.getTopicsList('current_learning', plan120) : [];
    const streamBTopicsList = window.RoadmapEngine ? RoadmapEngine.getTopicsList('foundation_revision', plan120) : [];

    if (streamATopicsList.length === 0 && streamBTopicsList.length === 0) {
      container.innerHTML = '<div class="empty-state">No topics found for this roadmap.</div>';
      return;
    }

    const activeTrackId = window.RoadmapEngine?.getActiveRoadmapId?.() || 'dual_stream_120';
    const inspectedId = plan120?.track || plan120?.roadmapId;
    const canReorder = !inspectedId || inspectedId === activeTrackId || (inspectedId === 'dsa_120_production' && activeTrackId === 'dual_stream_120');

    const renderStreamCards = (topicsList, streamType, accentVar, countSuffix, badgeClass) => topicsList.map((item, idx) => {
      const pct = item.dayCount > 0 ? Math.round((item.completedCount / item.dayCount) * 100) : 0;
      const isFirst = idx === 0;
      const isLast = idx === topicsList.length - 1;
      return `
        <div class="roadmap-120-topic-card" data-stream="${streamType}" data-topic="${escapeHtml(item.topic)}" data-index="${idx}" draggable="${canReorder ? 'true' : 'false'}" title="${canReorder ? 'Click to filter day list, or use arrows to adjust order' : 'Click to view in Daily Plan'}">
          <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="topic-order-badge${badgeClass}">#${item.order}</span>
              <div style="font-size:14px; font-weight:700; color:var(--text-main);">${escapeHtml(item.topic)}</div>
            </div>
            ${canReorder ? `
              <div class="topic-adjust-btn-group">
                <button type="button" class="btn-topic-move" data-stream="${streamType}" data-topic="${escapeHtml(item.topic)}" data-dir="up" ${isFirst ? 'disabled' : ''} title="Move '${escapeHtml(item.topic)}' Up in Roadmap">
                  ▲ Up
                </button>
                <button type="button" class="btn-topic-move" data-stream="${streamType}" data-topic="${escapeHtml(item.topic)}" data-dir="down" ${isLast ? 'disabled' : ''} title="Move '${escapeHtml(item.topic)}' Down in Roadmap">
                  ▼ Down
                </button>
                <span class="topic-drag-handle" title="Drag to reorder topic" style="cursor:grab; font-size:16px; color:var(--text-dim); padding:0 4px;">⋮⋮</span>
              </div>
            ` : ''}
          </div>
          <div style="font-size:12px; color:var(--text-dim); margin-top:4px;">
            Days ${item.startDay}–${item.endDay} (${item.dayCount} Days) • ${item.problemCount} ${countSuffix}
          </div>
          <div class="progress-bar-wrap" style="height:5px; margin-top:10px; background:rgba(255,255,255,0.06);">
            <div class="progress-bar-fill" style="width:${pct}%; background:${accentVar};"></div>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:11px; color:var(--text-muted);">
            <span>${item.completedCount} / ${item.dayCount} Days Completed</span>
            <span style="color:${accentVar}; font-weight:600;"><i class="fa-solid fa-filter"></i> Filter Days</span>
          </div>
        </div>
      `;
    }).join('');

    let html = `
      <div style="margin-top:16px; display:flex; flex-direction:column; gap:20px;">
        <!-- Stream A Topic Progression Matrix -->
        <div style="background:var(--bg-elevated); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:18px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
            <div>
              <h3 style="font-size:15px; font-weight:700; color:var(--stream-learn-accent); margin:0; display:flex; align-items:center; gap:8px;">
                <i class="fa-solid fa-book-open"></i> Stream A: Current Learning Topic Progression
              </h3>
              <span style="font-size:12px; color:var(--text-dim);">${canReorder ? 'Sequential topic advance. Adjust topics up/down or drag cards to customize your study path.' : 'Sequential topic advance. Set this roadmap as Active to customize topic order.'}</span>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              ${canReorder ? `
                <button type="button" class="btn btn-secondary btn-sm btn-open-topic-reorder-modal" data-stream="current_learning">
                  <i class="fa-solid fa-arrows-up-down"></i> Adjust Stream A Topics
                </button>
              ` : ''}
              <span class="badge" style="background:rgba(139,124,255,0.15); color:var(--stream-learn-accent); font-weight:700;">
                ${streamATopicsList.length} Topic Modules
              </span>
            </div>
          </div>

          <div class="roadmap-120-topic-matrix" data-matrix-stream="current_learning">
            ${renderStreamCards(streamATopicsList, 'current_learning', 'var(--stream-learn-accent)', 'Curated Problems', '')}
          </div>
        </div>
    `;

    if (streamBTopicsList.length > 0) {
      html += `
        <!-- Stream B Foundation Revision Progression Matrix -->
        <div style="background:var(--bg-elevated); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:18px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
            <div>
              <h3 style="font-size:15px; font-weight:700; color:var(--stream-topic-accent); margin:0; display:flex; align-items:center; gap:8px;">
                <i class="fa-solid fa-rotate-left"></i> Stream B: Foundation Revision Topic Progression
              </h3>
              <span style="font-size:12px; color:var(--text-dim);">Independent foundation revision drills. Customize sequence to align with your weak spots.</span>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              ${canReorder ? `
                <button type="button" class="btn btn-secondary btn-sm btn-open-topic-reorder-modal" data-stream="foundation_revision">
                  <i class="fa-solid fa-arrows-up-down"></i> Adjust Stream B Topics
                </button>
              ` : ''}
              <span class="badge" style="background:rgba(66,214,197,0.15); color:var(--stream-topic-accent); font-weight:700;">
                ${streamBTopicsList.length} Foundation Units
              </span>
            </div>
          </div>

          <div class="roadmap-120-topic-matrix" data-matrix-stream="foundation_revision">
            ${renderStreamCards(streamBTopicsList, 'foundation_revision', 'var(--stream-topic-accent)', 'Drills', ' stream-b')}
          </div>
        </div>
      `;
    }

    html += `</div>`;
    container.innerHTML = html;
    if (canReorder) initTopicsMatrixDragAndDrop(container);
  }

  function initTopicsMatrixDragAndDrop(rootContainer) {
    const scope = rootContainer || document;
    scope.querySelectorAll('.roadmap-120-topic-matrix').forEach(matrix => {
      let draggedCard = null;

      matrix.querySelectorAll('.roadmap-120-topic-card').forEach(card => {
        card.addEventListener('dragstart', (e) => {
          draggedCard = card;
          card.classList.add('dragging');
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', card.dataset.topic);
        });

        card.addEventListener('dragend', () => {
          card.classList.remove('dragging');
          matrix.querySelectorAll('.roadmap-120-topic-card').forEach(c => c.classList.remove('drag-over'));
          draggedCard = null;
        });

        card.addEventListener('dragover', (e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
          if (card !== draggedCard) {
            card.classList.add('drag-over');
          }
        });

        card.addEventListener('dragleave', () => {
          card.classList.remove('drag-over');
        });

        card.addEventListener('drop', (e) => {
          e.preventDefault();
          card.classList.remove('drag-over');
          if (!draggedCard || draggedCard === card) return;

          const stream = card.dataset.stream;
          const sourceTopic = draggedCard.dataset.topic;
          const targetIndex = parseInt(card.dataset.index, 10);

          if (window.RoadmapEngine && !isNaN(targetIndex)) {
            RoadmapEngine.moveTopic(stream, sourceTopic, targetIndex);
            renderRoadmapView();
          }
        });
      });
    });
  }

  function render120AuditView() {
    const container = document.getElementById('roadmap-120-content-area');
    if (!container) return;

    if (!window.RoadmapCurriculumData || !window.RoadmapCurriculumData.TAXONOMY_AUDIT) {
      container.innerHTML = '<div class="empty-state">Curriculum Audit data unavailable.</div>';
      return;
    }

    const summary = window.RoadmapCurriculumData.getTaxonomyCoverageSummary ?
      window.RoadmapCurriculumData.getTaxonomyCoverageSummary() :
      { totalPatterns: 100, coreCoveragePct: 87, coreStats: '60 / 69 Core Patterns Covered', importantStats: '25 / 31 Important Patterns Covered', advancedCount: 11, optionalCount: 6, catalogSize: 479 };

    const areas = window.RoadmapCurriculumData.TAXONOMY_AUDIT;

    let html = `
      <div class="roadmap-120-audit-wrap">
        <!-- Executive KPI Banner -->
        <div class="roadmap-120-audit-summary-grid">
          <div class="roadmap-120-audit-summary-card card-core">
            <div style="font-size:12px; font-weight:700; color:#a78bfa; text-transform:uppercase; letter-spacing:0.5px;">Core Taxonomy Coverage</div>
            <div style="font-size:26px; font-weight:800; color:#f8fafc; margin-top:4px;">${summary.coreCoveragePct}%</div>
            <div style="font-size:12px; color:var(--text-dim); margin-top:2px;">${summary.coreStats}</div>
            <div class="progress-bar-wrap" style="height:4px; margin-top:8px; background:rgba(255,255,255,0.06);">
              <div class="progress-bar-fill" style="width:${summary.coreCoveragePct}%; background:#8b7cff;"></div>
            </div>
          </div>

          <div class="roadmap-120-audit-summary-card card-important">
            <div style="font-size:12px; font-weight:700; color:#42d6c5; text-transform:uppercase; letter-spacing:0.5px;">Important Patterns</div>
            <div style="font-size:26px; font-weight:800; color:#f8fafc; margin-top:4px;">81%</div>
            <div style="font-size:12px; color:var(--text-dim); margin-top:2px;">${summary.importantStats}</div>
            <div class="progress-bar-wrap" style="height:4px; margin-top:8px; background:rgba(255,255,255,0.06);">
              <div class="progress-bar-fill" style="width:81%; background:#42d6c5;"></div>
            </div>
          </div>

          <div class="roadmap-120-audit-summary-card card-advanced">
            <div style="font-size:12px; font-weight:700; color:#f5be65; text-transform:uppercase; letter-spacing:0.5px;">Post-120 Extension</div>
            <div style="font-size:26px; font-weight:800; color:#f8fafc; margin-top:4px;">${summary.advancedCount + summary.optionalCount}</div>
            <div style="font-size:12px; color:var(--text-dim); margin-top:2px;">${summary.advancedCount} Advanced • ${summary.optionalCount} Optional Patterns</div>
          </div>

          <div class="roadmap-120-audit-summary-card card-catalog">
            <div style="font-size:12px; font-weight:700; color:#34d399; text-transform:uppercase; letter-spacing:0.5px;">Problem Catalog</div>
            <div style="font-size:26px; font-weight:800; color:#f8fafc; margin-top:4px;">${summary.catalogSize || 479}</div>
            <div style="font-size:12px; color:var(--text-dim); margin-top:2px;">Master DSA Catalog Mapped to 14 Topics</div>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:6px;">
          <div>
            <h3 style="font-size:16px; font-weight:700; color:#f8fafc; margin:0;">
              <i class="fa-solid fa-clipboard-check" style="color:var(--primary); margin-right:8px;"></i>
              Curriculum Completeness Audit (Taxonomies A–N)
            </h3>
            <span style="font-size:12px; color:var(--text-dim);">Detailed breakdown of all 14 algorithmic domains, pattern classification, catalog problem coverage, and post-120 gaps</span>
          </div>
          <span class="badge" style="background:rgba(139,124,255,0.15); color:var(--primary-light); font-weight:700;">
            14 Algorithmic Taxonomies
          </span>
        </div>

        <!-- 14 Areas List -->
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${areas.map(area => {
      const total = area.patterns.length;
      const core = area.patterns.filter(p => p.tier === 'Core');
      const coreCovered = core.filter(p => p.catalogCount > 0).length;
      const corePct = core.length > 0 ? Math.round((coreCovered / core.length) * 100) : 100;

      return `
              <div class="roadmap-120-audit-area-card" id="audit-area-${escapeHtml(area.code)}">
                <div class="roadmap-120-audit-area-header">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span class="badge" style="background:rgba(139,124,255,0.2); color:#a78bfa; font-weight:800; font-size:12px;">
                      Area ${escapeHtml(area.code)}
                    </span>
                    <span style="font-size:14.5px; font-weight:700; color:#f8fafc;">
                      ${escapeHtml(area.area)}
                    </span>
                  </div>
                  <div style="display:flex; align-items:center; gap:12px;">
                    <span style="font-size:12px; color:var(--text-dim);">
                      Core: <strong style="color:#34d399;">${coreCovered}/${core.length}</strong> (${corePct}%) • Total: <strong>${total}</strong> patterns
                    </span>
                  </div>
                </div>

                <table class="roadmap-120-audit-patterns-table">
                  <thead>
                    <tr>
                      <th style="width:30%;">Pattern Name</th>
                      <th style="width:15%;">Tier</th>
                      <th style="width:15%;">Catalog Problems</th>
                      <th style="width:20%;">120D Status</th>
                      <th style="width:20%;">Sample Match</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${area.patterns.map(p => {
        const isCovered = p.catalogCount > 0;
        const sampleProb = (p.sampleProblemIds && p.sampleProblemIds.length > 0) ? p.sampleProblemIds[0] : 'None';
        return `
                        <tr>
                          <td style="font-weight:600; color:#f8fafc;">
                            ${escapeHtml(p.name)}
                          </td>
                          <td>
                            <span class="tier-badge tier-${escapeHtml(p.tier)}">${escapeHtml(p.tier)}</span>
                          </td>
                          <td>
                            <span style="font-weight:700; color:${p.catalogCount > 0 ? '#34d399' : 'var(--text-dim)'};">
                              ${p.catalogCount} problems
                            </span>
                          </td>
                          <td>
                            ${isCovered ? `
                              <span class="coverage-pill covered">
                                <i class="fa-solid fa-check"></i> Covered in 120D
                              </span>
                            ` : `
                              <span class="coverage-pill gap" title="Identified as gap or post-120 extension pattern">
                                <i class="fa-solid fa-arrow-up-right-from-square"></i> Post-120 Extension
                              </span>
                            `}
                          </td>
                          <td style="font-size:11.5px; color:var(--text-dim); font-family:monospace;">
                            ${escapeHtml(sampleProb)}
                          </td>
                        </tr>
                      `;
      }).join('')}
                  </tbody>
                </table>
              </div>
            `;
    }).join('')}
        </div>
      </div>
    `;

    container.innerHTML = html;
  }

  // --- 120-DAY ROADMAP MODAL DIALOGS ---
  function openRoadmapEditModal(dayNum) {
    const modal = document.getElementById('roadmap-edit-day-modal');
    if (!modal || !window.RoadmapEngine) return;

    const activeId = RoadmapEngine.getSelectedRoadmapId ? RoadmapEngine.getSelectedRoadmapId() : (RoadmapEngine.getActiveRoadmapId ? RoadmapEngine.getActiveRoadmapId() : 'dual_stream_120');
    const plan = RoadmapEngine.getRoadmap ? RoadmapEngine.getRoadmap(activeId, getStates()) : RoadmapEngine.get120DayRoadmap(getStates());
    const day = plan.days.find(d => d.dayNumber === dayNum);
    if (!day) return;

    const seqInput = document.getElementById('edit-day-seq-input');
    const titleEl = document.getElementById('roadmap-edit-modal-title');
    const typeSelect = document.getElementById('edit-day-type-select');
    const bufferReasonInput = document.getElementById('edit-day-buffer-reason');

    const streamATopic = document.getElementById('edit-stream-a-topic');
    const streamASubtopic = document.getElementById('edit-stream-a-subtopic');
    const streamATarget = document.getElementById('edit-stream-a-target');
    const streamAMins = document.getElementById('edit-stream-a-mins');
    const streamAStatus = document.getElementById('edit-stream-a-status');
    const streamAObjectives = document.getElementById('edit-stream-a-objectives');
    const streamAProblems = document.getElementById('edit-stream-a-problems');

    const streamBTopic = document.getElementById('edit-stream-b-topic');
    const streamBSubtopic = document.getElementById('edit-stream-b-subtopic');
    const streamBTarget = document.getElementById('edit-stream-b-target');
    const streamBMins = document.getElementById('edit-stream-b-mins');
    const streamBStatus = document.getElementById('edit-stream-b-status');
    const streamBObjectives = document.getElementById('edit-stream-b-objectives');
    const streamBProblems = document.getElementById('edit-stream-b-problems');

    const notesText = document.getElementById('edit-day-notes');

    if (seqInput) seqInput.value = day.dayNumber;
    if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-pen-to-square" style="color:var(--primary); margin-right:8px;"></i> Edit Roadmap Day ${day.dayNumber}`;
    if (typeSelect) typeSelect.value = day.type || (day.isBufferDay ? 'buffer' : 'learning');
    if (bufferReasonInput) bufferReasonInput.value = day.bufferReason || '';

    if (streamATopic) streamATopic.value = day.streams?.current_learning?.topic || '';
    if (streamASubtopic) streamASubtopic.value = day.streams?.current_learning?.subtopic || '';
    if (streamATarget) streamATarget.value = day.streams?.current_learning?.targetCount || 3;
    if (streamAMins) streamAMins.value = day.streams?.current_learning?.estimatedMinutes || 60;
    if (streamAStatus) streamAStatus.value = day.streams?.current_learning?.status || 'pending';
    if (streamAObjectives) streamAObjectives.value = day.streams?.current_learning?.learningObjectives || '';
    if (streamAProblems) streamAProblems.value = (day.streams?.current_learning?.problemIds || []).join(', ');

    if (streamBTopic) streamBTopic.value = day.streams?.foundation_revision?.topic || '';
    if (streamBSubtopic) streamBSubtopic.value = day.streams?.foundation_revision?.subtopic || '';
    if (streamBTarget) streamBTarget.value = day.streams?.foundation_revision?.targetCount || 2;
    if (streamBMins) streamBMins.value = day.streams?.foundation_revision?.estimatedMinutes || 35;
    if (streamBStatus) streamBStatus.value = day.streams?.foundation_revision?.status || 'pending';
    if (streamBObjectives) streamBObjectives.value = day.streams?.foundation_revision?.revisionObjectives || '';
    if (streamBProblems) streamBProblems.value = (day.streams?.foundation_revision?.problemIds || []).join(', ');

    if (notesText) notesText.value = day.notes || '';

    modal.classList.add('open');
  }

  function closeRoadmapEditModal() {
    document.getElementById('roadmap-edit-day-modal')?.classList.remove('open');
  }

  function saveRoadmapEditModal() {
    if (!window.RoadmapEngine) return;
    const dayNum = parseInt(document.getElementById('edit-day-seq-input')?.value, 10);
    if (!dayNum) return;

    const type = document.getElementById('edit-day-type-select')?.value || 'learning';
    const bufferReason = document.getElementById('edit-day-buffer-reason')?.value || '';
    const notes = document.getElementById('edit-day-notes')?.value || '';

    const streamAProbStr = document.getElementById('edit-stream-a-problems')?.value || '';
    const streamAProblems = streamAProbStr.split(',').map(s => s.trim()).filter(Boolean);

    const streamBProbStr = document.getElementById('edit-stream-b-problems')?.value || '';
    const streamBProblems = streamBProbStr.split(',').map(s => s.trim()).filter(Boolean);

    const updates = {
      type: type,
      isBufferDay: type === 'buffer',
      bufferReason: bufferReason,
      notes: notes,
      streams: {
        current_learning: {
          topic: document.getElementById('edit-stream-a-topic')?.value || '',
          subtopic: document.getElementById('edit-stream-a-subtopic')?.value || '',
          targetCount: parseInt(document.getElementById('edit-stream-a-target')?.value, 10) || 3,
          estimatedMinutes: parseInt(document.getElementById('edit-stream-a-mins')?.value, 10) || 60,
          status: document.getElementById('edit-stream-a-status')?.value || 'pending',
          learningObjectives: document.getElementById('edit-stream-a-objectives')?.value || '',
          problemIds: streamAProblems
        },
        foundation_revision: {
          topic: document.getElementById('edit-stream-b-topic')?.value || '',
          subtopic: document.getElementById('edit-stream-b-subtopic')?.value || '',
          targetCount: parseInt(document.getElementById('edit-stream-b-target')?.value, 10) || 2,
          estimatedMinutes: parseInt(document.getElementById('edit-stream-b-mins')?.value, 10) || 35,
          status: document.getElementById('edit-stream-b-status')?.value || 'pending',
          revisionObjectives: document.getElementById('edit-stream-b-objectives')?.value || '',
          problemIds: streamBProblems
        }
      }
    };

    RoadmapEngine.editDay(dayNum, updates);
    closeRoadmapEditModal();
    renderRoadmapView();
  }

  function openRoadmapInsertModal(targetDayNum) {
    const modal = document.getElementById('roadmap-insert-day-modal');
    if (!modal) return;
    const targetInput = document.getElementById('insert-day-target-num');
    if (targetInput) targetInput.value = targetDayNum || 1;
    modal.classList.add('open');
  }

  function closeRoadmapInsertModal() {
    document.getElementById('roadmap-insert-day-modal')?.classList.remove('open');
  }

  function saveRoadmapInsertModal() {
    if (!window.RoadmapEngine) return;
    const relation = document.getElementById('insert-day-relation')?.value || 'after';
    const targetNum = parseInt(document.getElementById('insert-day-target-num')?.value, 10) || 1;
    const reason = document.getElementById('insert-day-reason')?.value || 'Flex Buffer Day';
    const notes = document.getElementById('insert-day-notes')?.value || '';

    const afterDayNumber = relation === 'after' ? targetNum : Math.max(0, targetNum - 1);
    RoadmapEngine.insertDay(afterDayNumber, { bufferReason: reason, notes: notes });
    closeRoadmapInsertModal();
    renderRoadmapView();
  }

  function openRoadmapShiftModal(fromDayNum) {
    const modal = document.getElementById('roadmap-shift-modal');
    if (!modal) return;
    const fromInput = document.getElementById('shift-from-day-input');
    if (fromInput) fromInput.value = fromDayNum || 1;
    modal.classList.add('open');
  }

  function closeRoadmapShiftModal() {
    document.getElementById('roadmap-shift-modal')?.classList.remove('open');
  }

  function saveRoadmapShiftModal() {
    if (!window.RoadmapEngine) return;
    const fromDay = parseInt(document.getElementById('shift-from-day-input')?.value, 10) || 1;
    const count = parseInt(document.getElementById('shift-count-input')?.value, 10) || 1;
    const mode = document.getElementById('shift-stream-mode')?.value || 'both';
    const reason = document.getElementById('shift-reason-input')?.value || 'Schedule shift';

    RoadmapEngine.shiftRoadmap(fromDay, count, { stream: mode, reason: reason });
    closeRoadmapShiftModal();
    renderRoadmapView();
  }

  function openRoadmapCondenseModal(fromDayNum) {
    const modal = document.getElementById('roadmap-condense-modal');
    if (!modal) return;
    const fromInput = document.getElementById('condense-from-day');
    if (fromInput) fromInput.value = fromDayNum || 1;
    const previewBox = document.getElementById('condense-preview-results');
    if (previewBox) previewBox.style.display = 'none';
    modal.classList.add('open');
  }

  function closeRoadmapCondenseModal() {
    document.getElementById('roadmap-condense-modal')?.classList.remove('open');
  }

  function previewRoadmapCondense() {
    if (!window.RoadmapEngine) return;
    const fromDay = parseInt(document.getElementById('condense-from-day')?.value, 10) || 1;
    const dailyMinutes = parseInt(document.getElementById('condense-daily-minutes')?.value, 10) || 120;
    const weeklyDays = parseInt(document.getElementById('condense-weekly-days')?.value, 10) || 5;
    const targetDate = document.getElementById('condense-target-date')?.value || null;
    const reduceTargets = document.getElementById('condense-reduce-targets')?.checked ?? true;

    const result = RoadmapEngine.condenseRoadmap({
      fromDay,
      dailyMinutes,
      weeklyDays,
      targetDate,
      reduceTargets,
      dryRun: true
    });

    const previewBox = document.getElementById('condense-preview-results');
    if (!previewBox) return;

    previewBox.style.display = 'block';
    previewBox.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span style="font-size:13px; font-weight:700; color:#f8fafc;">Feasibility Assessment:</span>
        <span class="badge" style="background:${result.feasibility.isFeasible ? 'rgba(52,211,153,0.2)' : 'rgba(239,68,68,0.2)'}; color:${result.feasibility.isFeasible ? '#34d399' : '#f87171'}; border:1px solid ${result.feasibility.isFeasible ? 'rgba(52,211,153,0.4)' : 'rgba(239,68,68,0.4)'}; font-weight:700;">
          <i class="fa-solid ${result.feasibility.isFeasible ? 'fa-circle-check' : 'fa-triangle-exclamation'}"></i> ${result.feasibility.status}
        </span>
      </div>
      <p style="font-size:12px; color:var(--text-muted); margin-bottom:10px; line-height:1.4;">
        ${escapeHtml(result.feasibility.reason)}
      </p>
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:8px; font-size:12px; background:rgba(0,0,0,0.25); padding:8px; border-radius:var(--radius-sm);">
        <div><strong>Initial Remaining Days:</strong> ${result.before.totalDays - fromDay + 1}</div>
        <div><strong>Recalculated Days:</strong> ${result.after.totalDays - fromDay + 1}</div>
        <div><strong>Original Plan Length:</strong> ${result.before.totalDays} Days</div>
        <div><strong>Condensed Plan Length:</strong> ${result.after.totalDays} Days</div>
      </div>
      ${result.feasibility.recommendation ? `
        <div style="margin-top:8px; font-size:11.5px; color:#f59e0b;">
          <i class="fa-solid fa-lightbulb"></i> <strong>Trade-off:</strong> ${escapeHtml(result.feasibility.recommendation)}
        </div>
      ` : ''}
    `;
  }

  function saveRoadmapCondenseModal() {
    if (!window.RoadmapEngine) return;
    const fromDay = parseInt(document.getElementById('condense-from-day')?.value, 10) || 1;
    const dailyMinutes = parseInt(document.getElementById('condense-daily-minutes')?.value, 10) || 120;
    const weeklyDays = parseInt(document.getElementById('condense-weekly-days')?.value, 10) || 5;
    const targetDate = document.getElementById('condense-target-date')?.value || null;
    const reduceTargets = document.getElementById('condense-reduce-targets')?.checked ?? true;

    RoadmapEngine.condenseRoadmap({
      fromDay,
      dailyMinutes,
      weeklyDays,
      targetDate,
      reduceTargets,
      dryRun: false
    });

    closeRoadmapCondenseModal();
    renderRoadmapView();
  }

  function openRoadmapHistoryModal() {
    const modal = document.getElementById('roadmap-history-modal');
    if (!modal || !window.RoadmapEngine) return;

    const history = RoadmapEngine.getChangeHistory();
    const listEl = document.getElementById('roadmap-history-list');
    if (listEl) {
      if (history.length === 0) {
        listEl.innerHTML = `
          <div style="text-align:center; padding:24px; color:var(--text-dim); font-size:13px;">
            <i class="fa-solid fa-clock-rotate-left" style="font-size:24px; margin-bottom:8px; opacity:0.5;"></i>
            <div>No roadmap plan edits recorded yet.</div>
          </div>
        `;
      } else {
        listEl.innerHTML = history.slice().reverse().map((item, idx) => `
          <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.25); border:1px solid var(--border-color); border-radius:var(--radius-sm); padding:10px 12px;">
            <div>
              <div style="font-size:13px; font-weight:700; color:#f8fafc;">
                ${escapeHtml(item.description)}
              </div>
              <div style="font-size:11px; color:var(--text-dim); margin-top:2px;">
                <span class="badge" style="font-size:9.5px; padding:1px 5px;">${escapeHtml(item.actionType)}</span>
                <span style="margin-left:6px;">${new Date(item.timestamp).toLocaleString()}</span>
              </div>
            </div>
            ${idx === 0 ? `
              <button type="button" class="btn btn-secondary btn-sm" id="btn-history-inline-undo" style="font-size:11px; padding:4px 8px;">
                <i class="fa-solid fa-rotate-left"></i> Revert
              </button>
            ` : ''}
          </div>
        `).join('');

        document.getElementById('btn-history-inline-undo')?.addEventListener('click', () => {
          RoadmapEngine.undoLastAction();
          openRoadmapHistoryModal();
          renderRoadmapView();
        });
      }
    }

    modal.classList.add('open');
  }

  function closeRoadmapHistoryModal() {
    document.getElementById('roadmap-history-modal')?.classList.remove('open');
  }

  // --- TOPIC ADJUSTMENT & CUSTOMIZATION MODAL ---
  let activeReorderStream = 'current_learning';

  function openRoadmapAdjustTopicsModal(stream = 'current_learning') {
    activeReorderStream = stream;
    const modal = document.getElementById('roadmap-adjust-topics-modal');
    if (!modal) return;

    const tabA = document.getElementById('btn-adjust-tab-stream-a');
    const tabB = document.getElementById('btn-adjust-tab-stream-b');
    if (tabA && tabB) {
      if (activeReorderStream === 'current_learning') {
        tabA.className = 'btn btn-sm btn-primary btn-adjust-stream-tab';
        tabB.className = 'btn btn-sm btn-secondary btn-adjust-stream-tab';
      } else {
        tabA.className = 'btn btn-sm btn-secondary btn-adjust-stream-tab';
        tabB.className = 'btn btn-sm btn-primary btn-adjust-stream-tab';
      }
    }

    renderRoadmapTopicsReorderList();
    modal.classList.add('open');
  }

  function closeRoadmapAdjustTopicsModal() {
    document.getElementById('roadmap-adjust-topics-modal')?.classList.remove('open');
  }

  function renderRoadmapTopicsReorderList() {
    const container = document.getElementById('roadmap-topics-reorder-container');
    const countBadge = document.getElementById('adjust-topics-count-badge');
    if (!container || !window.RoadmapEngine) return;

    const topicsList = RoadmapEngine.getTopicsList(activeReorderStream);
    if (countBadge) countBadge.textContent = `${topicsList.length} Topics`;

    if (topicsList.length === 0) {
      container.innerHTML = '<div class="empty-state">No topics found in this stream.</div>';
      return;
    }

    const isStreamA = activeReorderStream === 'current_learning';
    let html = '';

    topicsList.forEach((item, idx) => {
      const isFirst = idx === 0;
      const isLast = idx === topicsList.length - 1;
      const dayRangeTxt = item.dayCount > 0 ? `Days ${item.startDay}–${item.endDay} (${item.dayCount} Days)` : '0 Days';

      html += `
        <div class="roadmap-topic-reorder-row" data-topic="${escapeHtml(item.topic)}" data-index="${idx}" draggable="true">
          <span class="row-drag-handle" title="Drag to reorder" style="cursor:grab; font-size:16px; color:var(--text-dim); padding:0 4px;">⋮⋮</span>
          <span class="topic-order-badge ${isStreamA ? '' : 'stream-b'}">#${item.order}</span>
          <div class="row-topic-details">
            <div class="row-topic-name">${escapeHtml(item.topic)}</div>
            <div class="row-topic-meta">${dayRangeTxt} • ${item.problemCount} Curated Problems</div>
          </div>
          <div class="row-topic-actions">
            <button type="button" class="btn btn-secondary btn-xs btn-modal-topic-top" data-topic="${escapeHtml(item.topic)}" ${isFirst ? 'disabled' : ''} title="Move to Top">
              <span style="font-size:10px; font-weight:800; line-height:1;">▲▲</span>
            </button>
            <button type="button" class="btn btn-secondary btn-xs btn-modal-topic-up" data-topic="${escapeHtml(item.topic)}" ${isFirst ? 'disabled' : ''} title="Move Up">
              <span style="font-size:12px; font-weight:800; line-height:1;">▲</span>
            </button>
            <button type="button" class="btn btn-secondary btn-xs btn-modal-topic-down" data-topic="${escapeHtml(item.topic)}" ${isLast ? 'disabled' : ''} title="Move Down">
              <span style="font-size:12px; font-weight:800; line-height:1;">▼</span>
            </button>
            <button type="button" class="btn btn-secondary btn-xs btn-modal-topic-bottom" data-topic="${escapeHtml(item.topic)}" ${isLast ? 'disabled' : ''} title="Move to Bottom">
              <span style="font-size:10px; font-weight:800; line-height:1;">▼▼</span>
            </button>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
    initModalDragAndDrop();
  }

  function initModalDragAndDrop() {
    const container = document.getElementById('roadmap-topics-reorder-container');
    if (!container) return;

    let draggedItem = null;

    container.querySelectorAll('.roadmap-topic-reorder-row').forEach(row => {
      row.addEventListener('dragstart', (e) => {
        draggedItem = row;
        row.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', row.dataset.topic);
      });

      row.addEventListener('dragend', () => {
        row.classList.remove('dragging');
        container.querySelectorAll('.roadmap-topic-reorder-row').forEach(r => r.classList.remove('drag-over'));
        draggedItem = null;
      });

      row.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        if (row !== draggedItem) {
          row.classList.add('drag-over');
        }
      });

      row.addEventListener('dragleave', () => {
        row.classList.remove('drag-over');
      });

      row.addEventListener('drop', (e) => {
        e.preventDefault();
        row.classList.remove('drag-over');
        if (!draggedItem || draggedItem === row) return;

        const sourceTopic = draggedItem.dataset.topic;
        const targetIndex = parseInt(row.dataset.index, 10);

        if (window.RoadmapEngine && !isNaN(targetIndex)) {
          RoadmapEngine.moveTopic(activeReorderStream, sourceTopic, targetIndex);
          renderRoadmapTopicsReorderList();
          renderRoadmapView();
        }
      });
    });
  }

  function renderActiveDayContent(activeTrack, currentWeek, currentDay) {
    const container = document.getElementById('roadmap-active-day-content');
    if (!container) return;

    const isDayDone = RoadmapEngine.isDayCompleted(activeTrack, currentWeek.weekNumber, currentDay.dayNumber);
    const customDayTopic = RoadmapEngine.getDayCustomTopic(activeTrack, currentWeek.weekNumber, currentDay.dayNumber);

    // Fetch dynamic target problems (incorporating any custom single topic or multi-topic mixed workout with confidence scoring)
    const targetProblems = RoadmapEngine.getDayProblems(activeTrack, currentWeek.weekNumber, currentDay.dayNumber, currentDay, getProblems(), getStates());
    const workload = RoadmapEngine.calculateWorkload(targetProblems);

    // Fetch carried-over unsolved target problems from previous days
    const rolloverProblems = currentDay.isWeekend ? [] : RoadmapEngine.getRolloverProblems(activeTrack, currentWeek.weekNumber, currentDay.dayNumber, getProblems(), getStates());

    // Day Header Card
    let headerHtml = `
      <div class="roadmap-day-focus-card">
        <div class="day-focus-header">
          <div class="day-focus-meta" style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="day-badge"><i class="fa-solid fa-calendar-day"></i> Day ${currentDay.dayNumber} of 7</span>

            ${customDayTopic ? (
        Array.isArray(customDayTopic)
          ? `<span class="custom-topic-badge"><i class="fa-solid fa-layer-group"></i> Mixed: ${customDayTopic.join(', ')}</span>`
          : `<span class="custom-topic-badge"><i class="fa-solid fa-shuffle"></i> Custom: ${customDayTopic}</span>`
      ) : `<span class="badge badge-srs-upcoming">${currentDay.topic}</span>`}

            <span class="workload-badge ${workload.typeClass}"><i class="fa-solid fa-gauge-high"></i> ${workload.label}</span>
            ${currentDay.isWeekend ? `<span class="badge" style="background:rgba(234,179,8,0.15); color:#fbbf24; border:1px solid rgba(234,179,8,0.3);"><i class="fa-solid fa-star"></i> Weekend Test & Review</span>` : ''}
          </div>
          <h3 class="day-focus-title">${currentDay.title}</h3>
          <p class="day-focus-desc">
            <i class="fa-solid fa-bullseye" style="color:var(--primary); margin-right:6px;"></i>
            ${customDayTopic ? (Array.isArray(customDayTopic) ? `Multi-Topic Mixed Workout across ${customDayTopic.join(', ')}` : `Custom Focused Session on ${customDayTopic}`) : currentDay.focus}
          </p>
        </div>
        <div class="day-focus-actions" style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          ${!currentDay.isWeekend ? `
            <button id="btn-open-switch-topic-modal" class="btn btn-secondary btn-sm" style="font-weight:700; border-color:var(--accent-cyan); color:var(--accent-cyan);">
              <i class="fa-solid fa-shuffle"></i> <span>${customDayTopic ? 'Change / Mix Topics' : 'Switch Topic / Mix'}</span>
            </button>
            ${customDayTopic ? `
              <button class="btn btn-secondary btn-sm btn-reset-day-topic" title="Reset to default topic" style="color:#fb7185; padding:6px 10px;">
                <i class="fa-solid fa-arrow-rotate-left"></i> Reset
              </button>
            ` : ''}
          ` : ''}
          <button id="btn-toggle-day-complete" class="btn ${isDayDone ? 'btn-secondary' : 'btn-primary'}" data-track="${activeTrack}" data-week="1" data-day="${currentDay.dayNumber}">
            <i class="fa-solid ${isDayDone ? 'fa-arrow-rotate-left' : 'fa-circle-check'}"></i>
            <span>${isDayDone ? 'Completed (Undo)' : 'Mark Day as Completed'}</span>
          </button>
        </div>
      </div>
    `;

    // Case 1: Weekend Sunday Diagnostic Exam
    if (currentDay.isExamDay) {
      headerHtml += `
        <div class="roadmap-weekend-banner exam" style="margin-top:20px;">
          <div class="weekend-banner-left">
            <div class="weekend-icon-wrap exam">
              <i class="fa-solid fa-trophy"></i>
            </div>
            <div>
              <div class="weekend-pill exam"><i class="fa-solid fa-stopwatch"></i> 30-Minute Timed Checkpoint</div>
              <h3 style="font-size:20px; font-weight:800; color:#f8fafc; margin-top:4px;">Weekend Diagnostic Mock Assessment</h3>
              <p style="font-size:13px; color:var(--text-muted); margin-top:6px; max-width:650px; line-height:1.5;">
                Evaluate your true problem-solving speed and algorithm recall under timed interview conditions with scratchpad, pattern validation, and instant grading sandbox.
              </p>
              <div style="display:flex; gap:10px; margin-top:14px; flex-wrap:wrap;">
                <span class="badge badge-easy">1 Easy Warmup</span>
                <span class="badge badge-medium">2 Medium Core Challenges</span>
                <span class="badge badge-srs-upcoming">Topic: ${currentDay.topic || 'General DSA'}</span>
              </div>
            </div>
          </div>
          <div class="weekend-banner-actions">
            <button class="btn btn-primary" id="btn-launch-weekend-exam" data-topic="${currentDay.topic || 'General'}" style="background:linear-gradient(135deg, #eab308 0%, #f59e0b 100%); color:#0f172a; font-weight:800; padding:12px 24px; font-size:14px; box-shadow:0 6px 20px rgba(234,179,8,0.3);">
              <i class="fa-solid fa-play"></i> Start 30-Min Diagnostic Exam
            </button>
          </div>
        </div>
      `;
      container.innerHTML = headerHtml;
      return;
    }

    // Case 2: Weekend Saturday Super Revision
    if (currentDay.isReviewDay) {
      const weekKeywords = [];
      currentWeek.days.filter(d => !d.isWeekend && d.problemKeywords).forEach(d => {
        weekKeywords.push(...d.problemKeywords);
      });
      const weekProblems = RoadmapEngine.findProblems(getProblems(), weekKeywords, currentDay.topic || currentWeek.topic, 10, getStates());

      headerHtml += `
        <div class="roadmap-weekend-banner flashcards" style="margin-top:20px;">
          <div class="weekend-banner-left">
            <div class="weekend-icon-wrap flashcard">
              <i class="fa-solid fa-bolt"></i>
            </div>
            <div>
              <div class="weekend-pill flashcard"><i class="fa-solid fa-brain"></i> Active Recall Speed Drill</div>
              <h3 style="font-size:20px; font-weight:800; color:#f8fafc; margin-top:4px;">Weekend Flashcard Recall Drill: ${currentDay.topic || 'General DSA'}</h3>
              <p style="font-size:13px; color:var(--text-muted); margin-top:6px; max-width:650px; line-height:1.5;">
                Reinforce algorithmic intuition, time/space tradeoffs, and common edge cases for all techniques covered throughout this week. Flip through flashcards and self-rate before tomorrow's assessment.
              </p>
            </div>
          </div>
          <div class="weekend-banner-actions">
            <button class="btn btn-primary" id="btn-launch-weekend-flashcards" data-topic="${currentDay.topic || currentWeek.topic}" style="background:linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%); font-weight:800; padding:12px 24px; font-size:14px; box-shadow:0 6px 20px rgba(6,182,212,0.3);">
              <i class="fa-solid fa-bolt"></i> Launch Flashcard Speed Drill
            </button>
          </div>
        </div>

        <div class="section-title-wrap" style="margin-top:24px;">
          <div>
            <h3><i class="fa-solid fa-list-check" style="color:var(--primary);"></i> Covered Practice Problems & Mastery Status (${weekProblems.length})</h3>
            <span style="font-size:12px; color:var(--text-dim);">Review your mastery status across recent practiced problems</span>
          </div>
        </div>

        <div class="table-container">
          <table class="problem-table">
            <thead>
              <tr>
                <th style="width: 50px;">Done</th>
                <th>Problem Title</th>
                <th>Topic & Pattern</th>
                <th>Difficulty</th>
                <th>SRS Status & Next Due</th>
                <th style="width: 130px;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${weekProblems.map(p => {
        const state = getStates()[p.id];
        const dueInfo = SRSEngine.getDueStatus(state);
        const isSolved = state && state.lastReviewed;
        return `
                  <tr class="${dueInfo.code === 'due' ? 'due-row' : dueInfo.code === 'mastered' ? 'mastered-row' : ''}">
                    <td>
                      <input type="checkbox" class="prob-checkbox" data-id="${p.id}" ${isSolved ? 'checked' : ''} style="cursor:pointer; width:16px; height:16px; accent-color:var(--primary);">
                    </td>
                    <td>
                      <div class="problem-title-cell">
                        <a href="${p.url || '#'}" target="_blank" class="problem-title">${p.title} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:10px; color:var(--text-dim);"></i></a>
                        ${p.companies && p.companies.length ? `
                          <div class="company-chip-wrap" style="margin-top:4px;">
                            ${p.companies.slice(0, 2).map(c => `<span class="company-badge ${c.toLowerCase().replace(/[^a-z]/g, '')}">🏢 ${c}</span>`).join('')}
                          </div>
                        ` : ''}
                      </div>
                    </td>
                    <td><strong>${p.topic}</strong><br><span style="font-size:11px; color:var(--text-dim);">${p.pattern || ''}</span></td>
                    <td><span class="badge badge-${p.difficulty.toLowerCase()}">${p.difficulty}</span></td>
                    <td><span class="badge ${dueInfo.badgeClass}">${dueInfo.label}</span></td>
                    <td>
                      <button class="btn btn-primary btn-sm btn-action-review" data-id="${p.id}">
                        <i class="fa-solid fa-rotate"></i> Revise
                      </button>
                    </td>
                  </tr>
                `;
      }).join('')}
            </tbody>
          </table>
        </div>
      `;
      container.innerHTML = headerHtml;
      return;
    }

    // Case 3: Normal Study Day (Days 1 to 5) - Unified Combined Daily Problem Queue (Capped at 2–4 total)
    const unifiedProblems = RoadmapEngine.getUnifiedDailyProblems(
      activeTrack,
      currentWeek.weekNumber,
      currentDay.dayNumber,
      currentDay,
      getProblems(),
      getStates()
    );
    const unifiedWorkload = RoadmapEngine.calculateWorkload(unifiedProblems);

    const revisionCount = unifiedProblems.filter(p => p.scheduleRole === 'revision').length;
    const rolloverCount = unifiedProblems.filter(p => p.scheduleRole === 'rollover').length;
    const targetCount = unifiedProblems.filter(p => p.scheduleRole === 'target').length;

    headerHtml += `
      <div class="section-title-wrap" style="margin-top:20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; width:100%; flex-wrap:wrap; gap:10px;">
          <div>
            <h3><i class="fa-solid fa-list-check" style="color:var(--primary);"></i> Today's Daily Practice & Revisions (${unifiedProblems.length} Assigned)</h3>
            <div style="display:flex; align-items:center; gap:8px; margin-top:4px; flex-wrap:wrap;">
              ${revisionCount > 0 ? `<span class="schedule-role-pill badge-revision"><i class="fa-solid fa-rotate"></i> ${revisionCount} Due Revision${revisionCount > 1 ? 's' : ''}</span>` : ''}
              ${rolloverCount > 0 ? `<span class="schedule-role-pill badge-rollover"><i class="fa-solid fa-clock-rotate-left"></i> ${rolloverCount} Carried Over</span>` : ''}
              ${targetCount > 0 ? `<span class="schedule-role-pill badge-target"><i class="fa-solid fa-crosshairs"></i> ${targetCount} New Target${targetCount > 1 ? 's' : ''}</span>` : ''}
              <span style="font-size:12px; color:var(--text-dim); margin-left:4px;">
                ${customDayTopic ? (Array.isArray(customDayTopic) ? `Mixed: ${customDayTopic.join(', ')}` : `Focus: ${customDayTopic}`) : currentDay.focus}
              </span>
            </div>
          </div>
          <span class="workload-badge ${unifiedWorkload.typeClass}"><i class="fa-solid fa-clock"></i> Total Workload: ${unifiedWorkload.label}</span>
        </div>
      </div>

      <div class="table-container">
        <table class="problem-table">
          <thead>
            <tr>
              <th style="width: 50px;">Done</th>
              <th>Problem Title</th>
              <th>Type / Origin</th>
              <th>Topic & Pattern</th>
              <th>Difficulty</th>
              <th>Confidence / SRS</th>
              <th style="width: 150px;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${unifiedProblems.length === 0 ? `
              <tr><td colspan="7" style="text-align:center; padding:24px; color:var(--text-dim);">No problems scheduled for today. Click "Switch Topic / Mix" above to add problems.</td></tr>
            ` : unifiedProblems.map(p => {
      const state = getStates()[p.id];
      const dueInfo = SRSEngine.getDueStatus(state);
      const isSolved = state && state.lastReviewed;
      const conf = SRSEngine.getConfidence(state);
      const isRollover = p.scheduleRole === 'rollover';

      return `
                <tr class="${dueInfo.code === 'due' ? 'due-row' : dueInfo.code === 'mastered' ? 'mastered-row' : ''}">
                  <td>
                    <input type="checkbox" class="prob-checkbox" data-id="${p.id}" ${isSolved ? 'checked' : ''} style="cursor:pointer; width:16px; height:16px; accent-color:var(--primary);">
                  </td>
                  <td>
                    <div class="problem-title-cell">
                      <a href="${p.url || '#'}" target="_blank" class="problem-title">${p.title} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:10px; color:var(--text-dim);"></i></a>
                      ${p.companies && p.companies.length ? `
                        <div class="company-chip-wrap" style="margin-top:4px;">
                          ${p.companies.slice(0, 2).map(c => `<span class="company-badge ${c.toLowerCase().replace(/[^a-z]/g, '')}">🏢 ${c}</span>`).join('')}
                        </div>
                      ` : ''}
                    </div>
                  </td>
                  <td>
                    <span class="schedule-role-pill ${p.badgeClass}">
                      <i class="fa-solid ${p.roleIcon || 'fa-crosshairs'}"></i> ${p.roleLabel}
                    </span>
                  </td>
                  <td>
                    <span style="font-size:12px; font-weight:600; color:#e2e8f0;">${p.pattern || 'Core Pattern'}</span><br>
                    <span style="font-size:11px; color:var(--text-dim);">${p._sourceTopic || p.topic}</span>
                  </td>
                  <td><span class="badge badge-${p.difficulty.toLowerCase()}">${p.difficulty}</span></td>
                  <td>
                    <div style="display:flex; flex-direction:column; gap:3px;">
                      <span class="badge ${dueInfo.badgeClass}" style="width:fit-content;">${dueInfo.label}</span>
                      ${conf ? `<span class="conf-badge conf-${conf}" style="font-size:10px; width:fit-content;">⭐ ${conf}/5</span>` : ''}
                    </div>
                  </td>
                  <td>
                    <div style="display:flex; gap:6px;">
                      <button class="btn btn-primary btn-sm btn-action-review" data-id="${p.id}" title="Solve & Log Rating">
                        <i class="fa-solid fa-rotate"></i> Rate
                      </button>
                      <button class="btn btn-secondary btn-sm btn-action-detail" data-id="${p.id}" title="View Stepping-Stone Progression">
                        <i class="fa-solid fa-file-lines"></i>
                      </button>
                      ${isRollover ? `
                        <button class="btn btn-secondary btn-sm btn-defer-rollover" data-id="${p.id}" title="Defer Rollover" style="font-size:11px; padding:4px 6px; color:var(--text-dim);">
                          <i class="fa-solid fa-clock"></i>
                        </button>
                      ` : ''}
                    </div>
                  </td>
                </tr>
              `;
    }).join('')}
          </tbody>
        </table>
      </div>
    `;

    container.innerHTML = headerHtml;
  }

  function pushEditorUndoSnapshot() {
    if (!editorWorkingRoadmap) return;
    if (editorUndoStack.length >= 30) editorUndoStack.shift();
    editorUndoStack.push(JSON.stringify(editorWorkingRoadmap));
  }

  function setupRoadmapLibraryAndEditorListeners() {
    // 1. Library Filter Tabs
    document.querySelectorAll('.roadmap-filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.roadmap-filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeRoadmapFilter = tab.dataset.filter || 'all';
        renderRoadmapsLibrary();
      });
    });

    // 2. Library Search & Sort Controls
    const searchInput = document.getElementById('roadmap-search-input');
    searchInput?.addEventListener('input', (e) => {
      roadmapLibrarySearchQuery = e.target.value;
      renderRoadmapsLibrary();
    });

    const sortSelect = document.getElementById('roadmap-sort-select');
    sortSelect?.addEventListener('change', (e) => {
      roadmapLibrarySortOrder = e.target.value;
      renderRoadmapsLibrary();
    });

    // 3. Library Grid Event Delegation (Cards, Set as Active, View Details, Sync)
    let _syncTargetTrackId = null;
    const closeSyncModal = () => {
      const m = document.getElementById('modal-sync-roadmap');
      if (m) m.classList.remove('open');
      _syncTargetTrackId = null;
    };
    const updateSyncModalSummary = () => {
      const listEl = document.getElementById('sync-roadmap-sources-list');
      const sumEl = document.getElementById('sync-roadmap-summary');
      const confirmBtn = document.getElementById('btn-confirm-sync-roadmap');
      if (!listEl || !sumEl || !confirmBtn) return;
      const checks = Array.from(listEl.querySelectorAll('input[type="checkbox"]:checked'));
      if (checks.length === 0) {
        sumEl.textContent = 'Select at least one roadmap to preview overlapping solved problems.';
        confirmBtn.disabled = true;
        return;
      }
      const newSet = new Set();
      const matchSet = new Set();
      checks.forEach(ch => {
        (ch.dataset.newIds || '').split(',').filter(Boolean).forEach(id => newSet.add(id));
        (ch.dataset.matchIds || '').split(',').filter(Boolean).forEach(id => matchSet.add(id));
      });
      sumEl.innerHTML = matchSet.size > 0
        ? `<strong style="color:#34d399;">${newSet.size} new</strong> to mark solved (${matchSet.size} total matching solved across ${checks.length} selected roadmap${checks.length === 1 ? '' : 's'}).`
        : 'No overlapping solved problems found in the selected roadmap(s).';
      confirmBtn.disabled = matchSet.size === 0;
    };
    const openSyncRoadmapModal = (targetId) => {
      if (!targetId || targetId === 'overall_general' || !window.RoadmapEngine || typeof RoadmapEngine.getSyncableSources !== 'function') return;
      const modal = document.getElementById('modal-sync-roadmap');
      const targetNameEl = document.getElementById('sync-roadmap-target-name');
      const listEl = document.getElementById('sync-roadmap-sources-list');
      if (!modal || !listEl) return;
      _syncTargetTrackId = targetId;
      const cat = RoadmapEngine.getRoadmapCatalog(getProblems(), getStates());
      const targetItem = cat.find(c => c.id === targetId);
      if (targetNameEl) targetNameEl.textContent = (targetItem && targetItem.title) || targetId;

      const sources = RoadmapEngine.getSyncableSources(targetId, getStates());
      if (sources.length === 0) {
        listEl.innerHTML = '<div style="font-size:12.5px; color:var(--text-dim); padding:10px;">No other roadmaps available to sync from.</div>';
      } else {
        listEl.innerHTML = sources.map(s => `
          <label style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:10px 12px; border-radius:8px; background:rgba(15,23,42,0.65); border:1px solid rgba(148,163,184,0.18); cursor:pointer;">
            <span style="display:flex; align-items:center; gap:10px; min-width:0;">
              <input type="checkbox" value="${escapeHtml(s.id)}" data-match-ids="${escapeHtml(s.matchingSolvedIds.join(','))}" data-new-ids="${escapeHtml(s.newToTargetIds.join(','))}" ${s.newToTargetCount === 0 && s.matchingSolvedCount === 0 ? 'disabled' : ''}>
              <span style="min-width:0;">
                <span style="display:block; font-size:13px; font-weight:600; color:#f8fafc;">${escapeHtml(s.title)}</span>
                <span style="display:block; font-size:11px; color:#94a3b8;">${s.sourceSolvedCount} solved total · ${s.matchingSolvedCount} match this roadmap</span>
              </span>
            </span>
            <span class="badge" style="background:${s.newToTargetCount > 0 ? 'rgba(16,185,129,0.14)' : 'rgba(148,163,184,0.1)'}; color:${s.newToTargetCount > 0 ? '#34d399' : '#94a3b8'}; font-size:10.5px; white-space:nowrap;">+${s.newToTargetCount} new</span>
          </label>
        `).join('');
      }
      updateSyncModalSummary();
      modal.classList.add('open');
    };

    const syncModalEl = document.getElementById('modal-sync-roadmap');
    if (syncModalEl && !syncModalEl.dataset.bound) {
      syncModalEl.dataset.bound = 'true';
      document.getElementById('btn-close-sync-roadmap')?.addEventListener('click', closeSyncModal);
      document.getElementById('btn-cancel-sync-roadmap')?.addEventListener('click', closeSyncModal);
      syncModalEl.addEventListener('click', (e) => { if (e.target === syncModalEl) closeSyncModal(); });
      document.getElementById('sync-roadmap-sources-list')?.addEventListener('change', updateSyncModalSummary);
      document.getElementById('btn-confirm-sync-roadmap')?.addEventListener('click', () => {
        if (!_syncTargetTrackId || !window.RoadmapEngine) return;
        const checked = Array.from(document.querySelectorAll('#sync-roadmap-sources-list input[type="checkbox"]:checked')).map(el => el.value);
        const res = RoadmapEngine.syncRoadmapsProgress(_syncTargetTrackId, checked, getStates());
        if (!res || !res.success) {
          showPlanConfirmation((res && res.error) || 'Sync failed.', true);
          return;
        }
        // If target is currently active, reload active userStates & save global union
        const activeId = RoadmapEngine.getActiveRoadmapId();
        if (_syncTargetTrackId === activeId && res.targetStates && window.LearnerRepository) {
          window.LearnerRepository.saveUserStates(res.overallStates || res.targetStates);
        } else if (res.overallStates && window.LearnerRepository) {
          window.LearnerRepository.saveUserStates(res.overallStates);
        }
        const syncedTarget = _syncTargetTrackId;
        closeSyncModal();
        if (typeof C().renderAll === 'function' && syncedTarget === activeId) {
          C().renderAll();
        } else if (C().currentRoadmapSubview === 'detail') {
          renderRoadmapDetail(syncedTarget, C().activeRoadmapDetailTab || 'overview');
        } else {
          renderRoadmapsLibrary();
        }
        showPlanConfirmation(`Synced ${res.syncedCount} new solved problem${res.syncedCount === 1 ? '' : 's'} (${res.totalMatched} total matched) into this roadmap.`);
      });
    }

    const libraryGrid = document.getElementById('roadmap-library-grid');
    libraryGrid?.addEventListener('click', (e) => {
      const syncBtn = e.target.closest('.btn-roadmap-sync');
      if (syncBtn) {
        e.stopPropagation();
        openSyncRoadmapModal(syncBtn.dataset.id);
        return;
      }
      const setActiveBtn = e.target.closest('.btn-roadmap-set-active');
      if (setActiveBtn) {
        e.stopPropagation();
        const trackId = setActiveBtn.dataset.id;
        if (window.RoadmapEngine && trackId) {
          const res = typeof C().applyRoadmapSwitch === 'function'
            ? C().applyRoadmapSwitch(trackId)
            : RoadmapEngine.setActiveRoadmap(trackId, getStates());
          if (res && res.success) {
            renderRoadmapsLibrary();
            if (typeof renderDashboardView === 'function') renderDashboardView();
            if (typeof updateSidebarBadges === 'function') updateSidebarBadges();
            if (typeof updateGamificationHeader === 'function') updateGamificationHeader();
            showPlanConfirmation(`Active roadmap switched to "${setActiveBtn.closest('.roadmap-card')?.querySelector('.roadmap-card-title')?.textContent?.trim() || trackId}".`);
          } else {
            showPlanConfirmation('Failed to set active roadmap: ' + (res?.error || 'Unknown error'), true);
          }
        }
        return;
      }

      const viewDetailBtn = e.target.closest('.btn-roadmap-view-detail');
      const card = e.target.closest('.roadmap-card');
      const targetId = (viewDetailBtn && viewDetailBtn.dataset.id) || (card && card.dataset.id);
      if (targetId) {
        if (window.RoadmapEngine) {
          RoadmapEngine.setSelectedRoadmapId(targetId);
        }
        C().currentRoadmapSubview = 'detail';
        C().activeRoadmapDetailTab = 'overview';
        const cardHash = '#/roadmaps/' + targetId;
        if (window.location.hash !== cardHash) {
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', cardHash);
          } else {
            window.location.hash = cardHash;
          }
        }
        renderRoadmapDetail(targetId, 'overview');
      }
    });

    // 4. Detail Navigation Header
    document.getElementById('btn-back-to-roadmaps-library')?.addEventListener('click', () => {
      C().currentRoadmapSubview = 'library';
      if (window.location.hash !== '#/roadmaps') {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#/roadmaps');
        } else {
          window.location.hash = '#/roadmaps';
        }
      }
      renderRoadmapsLibrary();
    });

    document.getElementById('detail-roadmap-actions-container')?.addEventListener('click', async (e) => {
      const syncBtn = e.target.closest('#btn-detail-sync-roadmap, .btn-roadmap-sync');
      if (syncBtn) {
        const selectedId = syncBtn.dataset.id || (RoadmapEngine.getSelectedRoadmapId ? RoadmapEngine.getSelectedRoadmapId() : null);
        openSyncRoadmapModal(selectedId);
        return;
      }
      const resetBtn = e.target.closest('#btn-detail-restore-original');
      if (resetBtn) {
        const selectedId = resetBtn.dataset.id || (RoadmapEngine.getSelectedRoadmapId ? RoadmapEngine.getSelectedRoadmapId() : null);
        const targetPlan = RoadmapEngine.getRoadmap ? RoadmapEngine.getRoadmap(selectedId, getStates()) : null;
        const totalDays = targetPlan?.days?.length || (selectedId === 'core_90_neetcode' ? 90 : 120);
        const label = `original ${totalDays}-day plan`;
        if (window.RoadmapEngine && await showAppConfirm(`Reset this roadmap back to the ${label}? Custom edits will reset cleanly while keeping your solved history.`, { danger: true, confirmText: 'Reset' })) {
          RoadmapEngine.restoreDefaultRoadmap(getStates(), selectedId);
          editorWorkingRoadmap = null;
          editorIsDirty = false;
          renderRoadmapDetail(selectedId, C().activeRoadmapDetailTab);
          if (typeof renderDashboardView === 'function') renderDashboardView();
          if (typeof updateSidebarBadges === 'function') updateSidebarBadges();
          showPlanConfirmation(`Roadmap reset to ${label} (solved history preserved).`);
        }
        return;
      }
      const btn = e.target.closest('#btn-detail-set-active, .btn-roadmap-set-active');
      if (!btn) return;
      const selectedId = btn.dataset.id || (RoadmapEngine.getSelectedRoadmapId ? RoadmapEngine.getSelectedRoadmapId() : 'dual_stream_120');
      if (window.RoadmapEngine && selectedId) {
        const res = typeof C().applyRoadmapSwitch === 'function'
          ? C().applyRoadmapSwitch(selectedId)
          : RoadmapEngine.setActiveRoadmap(selectedId, getStates());
        if (res && res.success) {
          renderRoadmapDetail(selectedId, C().activeRoadmapDetailTab);
          if (typeof renderDashboardView === 'function') renderDashboardView();
          if (typeof updateSidebarBadges === 'function') updateSidebarBadges();
          if (typeof updateGamificationHeader === 'function') updateGamificationHeader();
          showPlanConfirmation('Active learning roadmap updated!');
        } else {
          showPlanConfirmation('Failed to set active roadmap: ' + (res?.error || 'Unknown error'), true);
        }
      }
    });

    // 5. Detail Tab Buttons
    document.querySelectorAll('.roadmap-detail-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.roadmapTab;
        if (!tab) return;
        C().activeRoadmapDetailTab = tab;
        const selectedId = RoadmapEngine.getSelectedRoadmapId ? RoadmapEngine.getSelectedRoadmapId() : 'dual_stream_120';
        const nextHash = (tab === 'editor') ? '#/roadmaps/' + selectedId + '/edit' : '#/roadmaps/' + selectedId;
        if (window.location.hash !== nextHash) {
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', nextHash);
          } else {
            window.location.hash = nextHash;
          }
        }
        renderRoadmapDetail(selectedId, tab);
      });
    });

    // 5b. Mocks & Buffers Tab: Mark Buffer Day Taken / Incomplete
    document.getElementById('roadmap-buffer-cards-container')?.addEventListener('click', (e) => {
      const markBtn = e.target.closest('.btn-action-mark-day-done');
      if (!markBtn || !window.RoadmapEngine) return;
      const dayNum = parseInt(markBtn.dataset.day, 10);
      if (isNaN(dayNum)) return;

      const selectedId = RoadmapEngine.getSelectedRoadmapId ? RoadmapEngine.getSelectedRoadmapId() : 'dual_stream_120';
      const activeId = RoadmapEngine.getActiveRoadmapId ? RoadmapEngine.getActiveRoadmapId() : 'dual_stream_120';
      const roadmap = RoadmapEngine.getRoadmap ? RoadmapEngine.getRoadmap(selectedId, getStates()) : null;
      const day = roadmap && Array.isArray(roadmap.days)
        ? roadmap.days.find(d => (d.dayNumber || d.sequenceIndex) === dayNum)
        : null;
      if (!day) return;

      const nextDone = !day.isCompleted;
      if (selectedId === activeId && (selectedId === 'dual_stream_120' || selectedId === 'pedagogical_120')) {
        RoadmapEngine.editDay(dayNum, { isCompleted: nextDone }, getStates());
      } else {
        day.isCompleted = nextDone;
        day._manualCompleted = nextDone;
        if (Array.isArray(day.tasks)) {
          day.tasks.forEach(t => { t.status = nextDone ? 'completed' : 'pending'; });
        }
        RoadmapEngine.saveRoadmap(selectedId, roadmap);
      }
      renderRoadmapDetail(selectedId, 'buffers');
      renderDashboard();
      showPlanConfirmation(nextDone ? `Day ${dayNum} buffer marked taken.` : `Day ${dayNum} buffer marked incomplete.`, !nextDone);
    });

    // 6. Create Roadmap Modal Triggers
    const modalCreate = document.getElementById('modal-create-roadmap');
    const openCreateModal = () => {
      if (modalCreate) {
        modalCreate.classList.add('open');
        modalCreate.setAttribute('aria-hidden', 'false');
      }
    };
    const closeCreateModal = () => {
      if (modalCreate) {
        modalCreate.classList.remove('open');
        modalCreate.setAttribute('aria-hidden', 'true');
      }
    };

    document.getElementById('btn-open-create-roadmap-modal')?.addEventListener('click', openCreateModal);
    document.getElementById('btn-close-create-roadmap')?.addEventListener('click', closeCreateModal);
    document.getElementById('btn-cancel-create-roadmap')?.addEventListener('click', closeCreateModal);
    modalCreate?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-create-roadmap') closeCreateModal();
    });

    document.getElementById('btn-submit-create-roadmap')?.addEventListener('click', () => {
      const titleInput = document.getElementById('create-roadmap-title-input');
      const descInput = document.getElementById('create-roadmap-desc-input');
      const daysInput = document.getElementById('create-roadmap-days-input');
      const topicSelect = document.getElementById('create-roadmap-topic-select');
      const modeSelect = document.getElementById('create-roadmap-mode-select');

      const title = (titleInput?.value || '').trim();
      if (!title) {
        showPlanConfirmation('Please enter a roadmap title.', true);
        titleInput?.focus();
        return;
      }

      const totalDays = parseInt(daysInput?.value || '60', 10);
      const desc = (descInput?.value || '').trim();
      const startingTopic = (topicSelect?.value || 'Binary Trees & BST').trim();
      const streamMode = modeSelect?.value || 'dual_stream';

      if (window.RoadmapEngine && typeof RoadmapEngine.createCustomRoadmap === 'function') {
        const res = RoadmapEngine.createCustomRoadmap({
          title,
          description: desc,
          totalDays,
          startingTopic,
          streamMode
        }, getStates());

        if (res && res.success) {
          closeCreateModal();
          if (titleInput) titleInput.value = '';
          if (descInput) descInput.value = '';
          RoadmapEngine.setSelectedRoadmapId(res.roadmapId);
          C().currentRoadmapSubview = 'detail';
          C().activeRoadmapDetailTab = 'overview';
          window.location.hash = '#/roadmaps/' + res.roadmapId;
          renderRoadmapDetail(res.roadmapId, 'overview');
          showPlanConfirmation(`Created roadmap "${title}" (${totalDays} days).`);
        } else {
          showPlanConfirmation('Failed to create roadmap: ' + (res?.error || 'Unknown error'), true);
        }
      }
    });

    // 7. Full Plan Editor Toolbar Actions
    document.getElementById('btn-editor-save')?.addEventListener('click', async () => {
      if (!editorWorkingRoadmap || !window.RoadmapEngine) return;
      const selectedId = RoadmapEngine.getSelectedRoadmapId ? RoadmapEngine.getSelectedRoadmapId() : 'dual_stream_120';
      
      const validation = RoadmapEngine.validateRoadmapSchedule(editorWorkingRoadmap);
      if (!validation.valid && validation.conflicts.length > 0) {
        const msg = 'Schedule has ' + validation.conflicts.length + ' warning(s):\n' +
          validation.conflicts.slice(0, 3).map(c => '- ' + c.message).join('\n') +
          '\nDo you still wish to save?';
        if (!(await showAppConfirm(msg))) return;
      }

      const saveRes = RoadmapEngine.saveRoadmap(selectedId, editorWorkingRoadmap);
      if (saveRes && saveRes.success) {
        editorIsDirty = false;
        const dirtyBadge = document.getElementById('roadmap-editor-dirty-badge');
        if (dirtyBadge) dirtyBadge.classList.add('clean');
        showAppToast('✓ Roadmap changes saved successfully!');
        renderRoadmapPlanEditor(editorWorkingRoadmap, getStates());
      }
    });

    document.getElementById('btn-editor-cancel')?.addEventListener('click', async () => {
      if (editorIsDirty && !(await showAppConfirm('Discard all unsaved changes and reload?', { danger: true, confirmText: 'Discard' }))) return;
      const selectedId = RoadmapEngine.getSelectedRoadmapId ? RoadmapEngine.getSelectedRoadmapId() : 'dual_stream_120';
      const fresh = RoadmapEngine.getRoadmap(selectedId, getStates());
      if (fresh) {
        editorWorkingRoadmap = JSON.parse(JSON.stringify(fresh));
        editorIsDirty = false;
        editorUndoStack = [];
        const dirtyBadge = document.getElementById('roadmap-editor-dirty-badge');
        if (dirtyBadge) dirtyBadge.classList.add('clean');
        renderRoadmapPlanEditor(editorWorkingRoadmap, getStates());
      }
    });

    document.getElementById('btn-editor-undo')?.addEventListener('click', () => {
      if (editorUndoStack.length === 0) {
        showAppToast('Nothing to undo.');
        return;
      }
      const prev = editorUndoStack.pop();
      editorWorkingRoadmap = JSON.parse(prev);
      editorIsDirty = true;
      const dirtyBadge = document.getElementById('roadmap-editor-dirty-badge');
      if (dirtyBadge) dirtyBadge.classList.remove('clean');
      renderRoadmapPlanEditor(editorWorkingRoadmap, getStates());
    });

    document.getElementById('btn-editor-validate')?.addEventListener('click', () => {
      if (!editorWorkingRoadmap || !window.RoadmapEngine) return;
      const validation = RoadmapEngine.validateRoadmapSchedule(editorWorkingRoadmap);
      if (validation.valid) {
        showAppToast('✓ Roadmap Schedule is Valid! Zero duplicate problems and all topics cleanly assigned.');
      } else {
        showAppToast('Validation Warnings:\n' + validation.conflicts.map(c => '• ' + c.message).join('\n'));
      }
    });

    document.getElementById('btn-editor-insert-buffer')?.addEventListener('click', () => {
      if (!editorWorkingRoadmap) return;
      pushEditorUndoSnapshot();
      const total = editorWorkingRoadmap.days.length;
      const newDayNum = total + 1;
      editorWorkingRoadmap.days.push({
        planDayId: 'day_' + newDayNum,
        sequenceIndex: newDayNum,
        dayNumber: newDayNum,
        dayType: 'buffer',
        isBufferDay: true,
        phase: 'Buffer & Consolidation',
        topic: 'Buffer Day',
        subtopic: 'Weekly Consolidation & Recovery',
        bufferReason: 'Inserted buffer day for catch-up',
        tasks: [{
          taskId: 'task_' + newDayNum + '_buffer',
          stream: 'buffer',
          topicId: 'Buffer Day',
          subtopicId: 'Weekly Consolidation & Recovery',
          objectives: 'Catch up on backlog and SRS reviews',
          problemIds: [],
          targetCount: 0,
          estimatedMinutes: 0,
          isBuffer: true,
          status: 'pending'
        }]
      });
      editorIsDirty = true;
      const dirtyBadge = document.getElementById('roadmap-editor-dirty-badge');
      if (dirtyBadge) dirtyBadge.classList.remove('clean');
      renderRoadmapPlanEditor(editorWorkingRoadmap, getStates());
    });

    document.getElementById('editor-filter-type')?.addEventListener('change', () => {
      if (editorWorkingRoadmap) {
        renderRoadmapPlanEditor(editorWorkingRoadmap, getStates());
      }
    });

    // 8. Plan Editor Days Container Inline Delegations
    const editorDaysContainer = document.getElementById('plan-editor-days-container');
    editorDaysContainer?.addEventListener('change', (e) => {
      if (!editorWorkingRoadmap) return;
      const dayCard = e.target.closest('.plan-editor-day-card');
      if (!dayCard) return;
      const dayNum = parseInt(dayCard.dataset.day, 10);
      const day = editorWorkingRoadmap.days.find(d => (d.dayNumber || d.sequenceIndex) === dayNum);
      if (!day) return;

      pushEditorUndoSnapshot();

      if (e.target.classList.contains('editor-day-type-select')) {
        const type = e.target.value;
        day.dayType = type;
        day.isBufferDay = (type === 'buffer');
        editorIsDirty = true;
        renderRoadmapPlanEditor(editorWorkingRoadmap, getStates());
        return;
      }

      if (e.target.classList.contains('editor-stream-a-topic')) {
        const taskA = (day.tasks || []).find(t => t.stream === 'current_learning');
        if (taskA) taskA.topicId = e.target.value;
        day.topic = e.target.value;
        editorIsDirty = true;
      } else if (e.target.classList.contains('editor-stream-a-subtopic')) {
        const taskA = (day.tasks || []).find(t => t.stream === 'current_learning');
        if (taskA) taskA.subtopicId = e.target.value;
        day.subtopic = e.target.value;
        editorIsDirty = true;
      } else if (e.target.classList.contains('editor-stream-b-topic')) {
        const taskB = (day.tasks || []).find(t => t.stream === 'foundation_revision');
        if (taskB) taskB.topicId = e.target.value;
        editorIsDirty = true;
      } else if (e.target.classList.contains('editor-stream-b-subtopic')) {
        const taskB = (day.tasks || []).find(t => t.stream === 'foundation_revision');
        if (taskB) taskB.subtopicId = e.target.value;
        editorIsDirty = true;
      } else if (e.target.classList.contains('editor-buffer-reason-input')) {
        day.bufferReason = e.target.value;
        editorIsDirty = true;
      }

      if (editorIsDirty) {
        const dirtyBadge = document.getElementById('roadmap-editor-dirty-badge');
        if (dirtyBadge) dirtyBadge.classList.remove('clean');
      }
    });

    editorDaysContainer?.addEventListener('click', (e) => {
      if (!editorWorkingRoadmap) return;

      // Remove problem chip
      const removeProbBtn = e.target.closest('.btn-remove-prob');
      if (removeProbBtn) {
        const dayNum = parseInt(removeProbBtn.dataset.day, 10);
        const stream = removeProbBtn.dataset.stream;
        const pid = removeProbBtn.dataset.pid;
        const day = editorWorkingRoadmap.days.find(d => (d.dayNumber || d.sequenceIndex) === dayNum);
        if (day) {
          pushEditorUndoSnapshot();
          const streamName = stream === 'a' ? 'current_learning' : 'foundation_revision';
          const task = (day.tasks || []).find(t => t.stream === streamName);
          if (task && Array.isArray(task.problemIds)) {
            task.problemIds = task.problemIds.filter(id => id !== pid);
            editorIsDirty = true;
            renderRoadmapPlanEditor(editorWorkingRoadmap, getStates());
          }
        }
        return;
      }

      // Shift day up/down
      const shiftBtn = e.target.closest('.btn-editor-shift-day');
      if (shiftBtn) {
        const dayNum = parseInt(shiftBtn.dataset.day, 10);
        const dir = shiftBtn.dataset.dir;
        const idx = editorWorkingRoadmap.days.findIndex(d => (d.dayNumber || d.sequenceIndex) === dayNum);
        if (idx !== -1) {
          const targetIdx = dir === 'up' ? idx - 1 : idx + 1;
          if (targetIdx >= 0 && targetIdx < editorWorkingRoadmap.days.length) {
            pushEditorUndoSnapshot();
            const temp = editorWorkingRoadmap.days[idx];
            editorWorkingRoadmap.days[idx] = editorWorkingRoadmap.days[targetIdx];
            editorWorkingRoadmap.days[targetIdx] = temp;
            editorWorkingRoadmap.days.forEach((d, i) => {
              d.sequenceIndex = i + 1;
              d.dayNumber = i + 1;
              d.planDayId = 'day_' + (i + 1);
            });
            editorIsDirty = true;
            renderRoadmapPlanEditor(editorWorkingRoadmap, getStates());
          }
        }
      }
    });

    // 9. Roadmap Settings Tab Listeners
    document.getElementById('btn-save-roadmap-settings')?.addEventListener('click', () => {
      const selectedId = RoadmapEngine.getSelectedRoadmapId ? RoadmapEngine.getSelectedRoadmapId() : 'dual_stream_120';
      const roadmap = RoadmapEngine.getRoadmap(selectedId, getStates());
      if (roadmap) {
        if (!roadmap.settings) roadmap.settings = {};
        const dailyMins = parseInt(document.getElementById('roadmap-settings-daily-minutes')?.value || '120', 10);
        const weeklyDays = parseInt(document.getElementById('roadmap-settings-weekly-days')?.value || '5', 10);
        roadmap.settings.dailyMinutes = dailyMins;
        roadmap.settings.weeklyStudyDays = weeklyDays;
        RoadmapEngine.saveRoadmap(selectedId, roadmap);
        showPlanConfirmation('Roadmap track settings saved.');
      }
    });

    document.getElementById('btn-toggle-archive-roadmap')?.addEventListener('click', async () => {
      const selectedId = RoadmapEngine.getSelectedRoadmapId ? RoadmapEngine.getSelectedRoadmapId() : 'dual_stream_120';
      const catalog = RoadmapEngine.getRoadmapCatalog ? RoadmapEngine.getRoadmapCatalog(getProblems(), getStates()) : [];
      const item = catalog.find(c => c.id === selectedId);
      if (!item) return;

      if (item.isArchived) {
        RoadmapEngine.unarchiveRoadmap(selectedId);
        showAppToast('Roadmap "' + item.title + '" unarchived.');
      } else {
        if (item.isActive) {
          showAppToast('Cannot archive the currently active learning roadmap. Set another roadmap as active first.');
          return;
        }
        if (await showAppConfirm('Archive "' + item.title + '"? It will be hidden from the active list.', { danger: true, confirmText: 'Archive' })) {
          RoadmapEngine.archiveRoadmap(selectedId);
        }
      }
      C().currentRoadmapSubview = 'library';
      window.location.hash = '#/roadmaps';
      renderRoadmapsLibrary();
    });
  }

  function setupRoadmapListeners() {
    // --- ROADMAP & DAY-WISE PLAN CONTROLS ---
    // 1. Track selector
    document.getElementById('roadmap-track-select')?.addEventListener('change', (e) => {
      if (!window.RoadmapEngine) return;
      const trackVal = e.target.value;
      RoadmapEngine.progress.activeTrack = trackVal;
      RoadmapEngine.progress.selectedWeek = 1;
      RoadmapEngine.progress.selectedDay = 1;
      if (trackVal === 'pedagogical_120' && typeof RoadmapEngine.restorePedagogicalRoadmap === 'function') {
        RoadmapEngine.progress.explicitlyChosePedagogicalTrack = true;
        RoadmapEngine.restorePedagogicalRoadmap(getStates());
      } else if (trackVal === 'dual_stream_120' && typeof RoadmapEngine.restoreDualStreamRoadmap === 'function') {
        RoadmapEngine.restoreDualStreamRoadmap(getStates());
      } else if (trackVal === 'striver_hero' && typeof RoadmapEngine.restoreDefaultRoadmap === 'function') {
        RoadmapEngine.progress.explicitlyChoseLegacyTrack = true;
        RoadmapEngine.restoreDefaultRoadmap(getStates());
      }
      RoadmapEngine.saveProgress();
      renderRoadmapView();
    });

    // 1b. Start / Continue Active Curriculum Action
    document.getElementById('btn-roadmap-primary-action')?.addEventListener('click', () => {
      const curProg = (RoadmapEngine && typeof RoadmapEngine.getCurriculumProgress === 'function') ?
        RoadmapEngine.getCurriculumProgress(getStates()) : null;
      const targetDay = curProg ? curProg.currentCurriculumDay : 1;

      // In list view: scroll directly to the target day card
      const dayEl = document.querySelector(`.roadmap-120-day-card[data-day-num="${targetDay}"]`);
      if (dayEl) {
        dayEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        dayEl.style.transition = 'box-shadow 0.3s ease';
        dayEl.style.boxShadow = '0 0 0 3px var(--primary), 0 8px 30px rgba(99,102,241,0.4)';
        setTimeout(() => { dayEl.style.boxShadow = ''; }, 2500);
      } else {
        // If not directly visible in list (e.g. filtered), reset filter and re-render
        activeRoadmap120Filter = 'all';
        renderRoadmapView();
        setTimeout(() => {
          const el = document.querySelector(`.roadmap-120-day-card[data-day-num="${targetDay}"]`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.style.boxShadow = '0 0 0 3px var(--primary), 0 8px 30px rgba(99,102,241,0.4)';
            setTimeout(() => { el.style.boxShadow = ''; }, 2500);
          }
        }, 100);
      }
    });

    // 2. Switch Topic Modal Controls & Tabs
    const switchTopicModal = document.getElementById('switch-day-topic-modal');
    const btnCloseSwitchTopic = document.getElementById('btn-close-switch-topic-modal');
    const tabSwitchSingleBtn = document.getElementById('tab-switch-single-topic-btn');
    const tabMixMultiBtn = document.getElementById('tab-mix-multi-topics-btn');
    const containerSwitchSingle = document.getElementById('container-switch-single-topic');
    const containerMixMulti = document.getElementById('container-mix-multi-topics');
    const mixerPillsContainer = document.getElementById('topic-mixer-pills-container');

    function resetSwitchTopicTabs() {
      tabSwitchSingleBtn?.classList.remove('active');
      tabMixMultiBtn?.classList.remove('active');
      if (containerSwitchSingle) containerSwitchSingle.style.display = 'none';
      if (containerMixMulti) containerMixMulti.style.display = 'none';
    }

    tabSwitchSingleBtn?.addEventListener('click', () => {
      resetSwitchTopicTabs();
      tabSwitchSingleBtn.classList.add('active');
      if (containerSwitchSingle) containerSwitchSingle.style.display = 'block';
    });

    tabMixMultiBtn?.addEventListener('click', () => {
      resetSwitchTopicTabs();
      tabMixMultiBtn.classList.add('active');
      if (containerMixMulti) containerMixMulti.style.display = 'block';
    });

    btnCloseSwitchTopic?.addEventListener('click', () => {
      switchTopicModal?.classList.remove('open');
    });

    // Topic Mixer Pill Selection Handler
    mixerPillsContainer?.addEventListener('click', (e) => {
      const pill = e.target.closest('.mixer-topic-pill');
      if (!pill) return;

      pill.classList.toggle('selected');
      const isSelected = pill.classList.contains('selected');
      const icon = pill.querySelector('i');
      if (icon) {
        icon.className = isSelected ? 'fa-solid fa-square-check' : 'fa-regular fa-square';
      }

      const selectedCount = document.querySelectorAll('.mixer-topic-pill.selected').length;
      const countTxt = document.getElementById('mixer-selection-count-txt');
      if (countTxt) {
        countTxt.textContent = selectedCount === 1 ? '1 topic selected' : `${selectedCount} topics selected`;
      }
    });

    // Apply Single Topic to Day
    document.getElementById('btn-apply-single-topic')?.addEventListener('click', () => {
      if (!window.RoadmapEngine) return;
      const selTopic = document.getElementById('select-switch-day-topic')?.value;
      if (!selTopic) return;

      const track = RoadmapEngine.progress.activeTrack;
      const week = RoadmapEngine.progress.selectedWeek;
      const day = RoadmapEngine.progress.selectedDay;

      RoadmapEngine.setDayCustomTopic(track, week, day, selTopic);
      switchTopicModal?.classList.remove('open');
      renderRoadmapView();
    });

    // Reset Day to Roadmap Default
    document.getElementById('btn-reset-to-default-topic')?.addEventListener('click', () => {
      if (!window.RoadmapEngine) return;
      const track = RoadmapEngine.progress.activeTrack;
      const week = RoadmapEngine.progress.selectedWeek;
      const day = RoadmapEngine.progress.selectedDay;

      RoadmapEngine.resetDayTopic(track, week, day);
      switchTopicModal?.classList.remove('open');
      renderRoadmapView();
    });

    // Generate & Apply Multi-Topic Mixed Workout
    document.getElementById('btn-generate-mixed-day-workout')?.addEventListener('click', () => {
      if (!window.RoadmapEngine) return;
      const selectedPills = document.querySelectorAll('.mixer-topic-pill.selected');
      const selectedTopics = Array.from(selectedPills).map(p => p.dataset.topic).filter(Boolean);

      if (selectedTopics.length === 0) {
        showAppToast('Please select at least 1 topic from the list to mix into today\'s session.');
        return;
      }

      const diff = document.getElementById('select-mixer-difficulty')?.value || 'balanced';
      const count = document.getElementById('select-mixer-count')?.value || 'auto';

      const mixed = RoadmapEngine.generateMultiTopicMixedProblems(getProblems(), selectedTopics, { difficulty: diff, count: count });
      if (!mixed || mixed.length === 0) {
        showAppToast('Could not find problems matching the selected topics and difficulty. Please try selecting more topics.');
        return;
      }

      const track = RoadmapEngine.progress.activeTrack;
      const week = RoadmapEngine.progress.selectedWeek;
      const day = RoadmapEngine.progress.selectedDay;
      const problemIds = mixed.map(p => p.id);

      RoadmapEngine.saveCustomDayMixedWorkout(track, week, day, problemIds, selectedTopics);
      switchTopicModal?.classList.remove('open');
      renderRoadmapView();
    });

    // --- 120-DAY ROADMAP EVENT LISTENERS ---
    // A. View Navigation Tabs
    document.querySelectorAll('.roadmap-120-view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        C().activeRoadmap120View = btn.dataset.roadmapView || 'list';
        renderRoadmapView();
      });
    });

    // B. Filter Pills
    document.querySelectorAll('.roadmap-120-filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        activeRoadmap120Filter = pill.dataset.filter || 'all';
        renderRoadmapView();
      });
    });

    // C. Search Input
    document.getElementById('roadmap-120-search-input')?.addEventListener('input', (e) => {
      roadmap120SearchQuery = e.target.value;
      renderRoadmapView();
    });

    // D. Global Action Toolbar Buttons
    document.getElementById('btn-roadmap-adjust-topics')?.addEventListener('click', () => {
      openRoadmapAdjustTopicsModal('current_learning');
    });

    document.getElementById('btn-close-roadmap-adjust-modal')?.addEventListener('click', closeRoadmapAdjustTopicsModal);
    document.getElementById('btn-close-topic-adjust')?.addEventListener('click', closeRoadmapAdjustTopicsModal);

    document.getElementById('btn-adjust-tab-stream-a')?.addEventListener('click', () => {
      openRoadmapAdjustTopicsModal('current_learning');
    });
    document.getElementById('btn-adjust-tab-stream-b')?.addEventListener('click', () => {
      openRoadmapAdjustTopicsModal('foundation_revision');
    });

    document.getElementById('btn-reset-topic-order')?.addEventListener('click', async () => {
      if (!window.RoadmapEngine) return;
      const streamName = activeReorderStream === 'current_learning' ? 'Current Learning' : 'Foundation Revision';
      if (await showAppConfirm(`Reset ${streamName} topic sequence back to default blueprint?`, { danger: true, confirmText: 'Reset' })) {
        RoadmapEngine.resetTopicOrder(activeReorderStream);
        renderRoadmapTopicsReorderList();
        renderRoadmapView();
      }
    });

    document.getElementById('roadmap-adjust-topics-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'roadmap-adjust-topics-modal') {
        closeRoadmapAdjustTopicsModal();
      }
    });

    document.getElementById('roadmap-topics-reorder-container')?.addEventListener('click', (e) => {
      if (!window.RoadmapEngine) return;

      const topBtn = e.target.closest('.btn-modal-topic-top');
      if (topBtn) {
        const topic = topBtn.dataset.topic;
        RoadmapEngine.moveTopic(activeReorderStream, topic, 0);
        renderRoadmapTopicsReorderList();
        renderRoadmapView();
        return;
      }

      const upBtn = e.target.closest('.btn-modal-topic-up');
      if (upBtn) {
        const topic = upBtn.dataset.topic;
        RoadmapEngine.moveTopic(activeReorderStream, topic, 'up');
        renderRoadmapTopicsReorderList();
        renderRoadmapView();
        return;
      }

      const downBtn = e.target.closest('.btn-modal-topic-down');
      if (downBtn) {
        const topic = downBtn.dataset.topic;
        RoadmapEngine.moveTopic(activeReorderStream, topic, 'down');
        renderRoadmapTopicsReorderList();
        renderRoadmapView();
        return;
      }

      const bottomBtn = e.target.closest('.btn-modal-topic-bottom');
      if (bottomBtn) {
        const topic = bottomBtn.dataset.topic;
        const total = RoadmapEngine.getTopicsList(activeReorderStream).length;
        RoadmapEngine.moveTopic(activeReorderStream, topic, total - 1);
        renderRoadmapTopicsReorderList();
        renderRoadmapView();
        return;
      }
    });

    const onInsertDay = () => openRoadmapInsertModal(1);
    document.getElementById('btn-roadmap-insert-day')?.addEventListener('click', onInsertDay);

    document.getElementById('btn-roadmap-shift')?.addEventListener('click', () => {
      openRoadmapShiftModal(1);
    });

    document.getElementById('btn-roadmap-condense')?.addEventListener('click', () => {
      openRoadmapCondenseModal(1);
    });

    document.getElementById('btn-roadmap-extend')?.addEventListener('click', () => {
      if (!window.RoadmapEngine) return;
      const daysStr = prompt('Enter number of days to extend roadmap (e.g. 7, 14, 30):', '14');
      if (daysStr) {
        const count = parseInt(daysStr, 10);
        if (!isNaN(count) && count > 0) {
          RoadmapEngine.extendRoadmap(count);
          renderRoadmapView();
        }
      }
    });

    document.getElementById('btn-roadmap-undo')?.addEventListener('click', () => {
      if (!window.RoadmapEngine) return;
      const res = RoadmapEngine.undoLastAction();
      if (res && res.success) {
        renderRoadmapView();
      } else {
        showAppToast(res?.message || 'Nothing to undo.');
      }
    });

    document.getElementById('btn-roadmap-history')?.addEventListener('click', () => {
      openRoadmapHistoryModal();
    });

    const onRestoreDefault = async () => {
      if (!window.RoadmapEngine) return;
      const selectedId = RoadmapEngine.getSelectedRoadmapId ? RoadmapEngine.getSelectedRoadmapId() : null;
      const targetPlan = RoadmapEngine.getRoadmap ? RoadmapEngine.getRoadmap(selectedId, getStates()) : null;
      const totalDays = targetPlan?.days?.length || (selectedId === 'core_90_neetcode' ? 90 : 120);
      const label = `original ${totalDays}-day plan`;
      if (await showAppConfirm(`Reset this roadmap back to the ${label}? Custom edits and auto-shifted layout will reset cleanly while preserving all solved problems.`, { danger: true, confirmText: 'Reset' })) {
        RoadmapEngine.restoreDefaultRoadmap(getStates(), selectedId);
        editorWorkingRoadmap = null;
        editorIsDirty = false;
        renderRoadmapView();
        renderDashboard();
        updateSidebarBadges();
        showPlanConfirmation(`Roadmap reset to ${label} (solved history preserved).`);
      }
    };
    document.getElementById('btn-roadmap-restore')?.addEventListener('click', onRestoreDefault);
    document.getElementById('btn-editor-restore-original')?.addEventListener('click', onRestoreDefault);

    // E. Bulk Action Bar Handlers
    document.getElementById('btn-bulk-deselect')?.addEventListener('click', () => {
      selectedRoadmap120Days.clear();
      renderRoadmapView();
    });

    document.getElementById('btn-bulk-shift')?.addEventListener('click', () => {
      if (selectedRoadmap120Days.size === 0) return;
      const minDay = Math.min(...Array.from(selectedRoadmap120Days));
      openRoadmapShiftModal(minDay);
    });

    document.getElementById('btn-bulk-condense')?.addEventListener('click', () => {
      if (selectedRoadmap120Days.size === 0) return;
      const minDay = Math.min(...Array.from(selectedRoadmap120Days));
      openRoadmapCondenseModal(minDay);
    });

    document.getElementById('btn-bulk-defer')?.addEventListener('click', () => {
      if (!window.RoadmapEngine || selectedRoadmap120Days.size === 0) return;
      selectedRoadmap120Days.forEach(dayNum => {
        RoadmapEngine.deferTask(dayNum, 'current_learning');
        RoadmapEngine.deferTask(dayNum, 'foundation_revision');
      });
      selectedRoadmap120Days.clear();
      renderRoadmapView();
    });

    // F. Modal Dialog Buttons (Close, Save, Preview)
    document.getElementById('btn-close-roadmap-edit-modal')?.addEventListener('click', closeRoadmapEditModal);
    document.getElementById('btn-cancel-roadmap-edit')?.addEventListener('click', closeRoadmapEditModal);
    document.getElementById('btn-save-roadmap-edit')?.addEventListener('click', saveRoadmapEditModal);

    document.getElementById('btn-close-insert-modal')?.addEventListener('click', closeRoadmapInsertModal);
    document.getElementById('btn-cancel-insert-day')?.addEventListener('click', closeRoadmapInsertModal);
    document.getElementById('btn-confirm-insert-day')?.addEventListener('click', saveRoadmapInsertModal);

    document.getElementById('btn-close-shift-modal')?.addEventListener('click', closeRoadmapShiftModal);
    document.getElementById('btn-cancel-shift')?.addEventListener('click', closeRoadmapShiftModal);
    document.getElementById('btn-confirm-shift')?.addEventListener('click', saveRoadmapShiftModal);

    document.getElementById('btn-close-condense-modal')?.addEventListener('click', closeRoadmapCondenseModal);
    document.getElementById('btn-cancel-condense')?.addEventListener('click', closeRoadmapCondenseModal);
    document.getElementById('btn-run-condense-preview')?.addEventListener('click', previewRoadmapCondense);
    document.getElementById('btn-confirm-condense')?.addEventListener('click', saveRoadmapCondenseModal);

    document.getElementById('btn-close-history-modal')?.addEventListener('click', closeRoadmapHistoryModal);
    document.getElementById('btn-close-history-footer')?.addEventListener('click', closeRoadmapHistoryModal);
    document.getElementById('btn-history-undo')?.addEventListener('click', () => {
      if (!window.RoadmapEngine) return;
      RoadmapEngine.undoLastAction();
      openRoadmapHistoryModal();
      renderRoadmapView();
    });

    function handleTopicsMatrixClick(e, switchToPlanTab = false) {
      const topicMoveBtn = e.target.closest('.btn-topic-move');
      if (topicMoveBtn) {
        e.stopPropagation();
        const stream = topicMoveBtn.dataset.stream;
        const topic = topicMoveBtn.dataset.topic;
        const dir = topicMoveBtn.dataset.dir;
        if (window.RoadmapEngine) {
          RoadmapEngine.moveTopic(stream, topic, dir);
          renderRoadmapView();
        }
        return true;
      }

      const quickTopicBtn = e.target.closest('.btn-quick-topic-shift');
      if (quickTopicBtn) {
        e.stopPropagation();
        const stream = quickTopicBtn.dataset.stream;
        const topic = quickTopicBtn.dataset.topic;
        const dir = quickTopicBtn.dataset.dir;
        if (window.RoadmapEngine && topic) {
          RoadmapEngine.moveTopic(stream, topic, dir);
          renderRoadmapView();
        }
        return true;
      }

      const openReorderBtn = e.target.closest('.btn-open-topic-reorder-modal');
      if (openReorderBtn) {
        e.stopPropagation();
        const stream = openReorderBtn.dataset.stream || 'current_learning';
        openRoadmapAdjustTopicsModal(stream);
        return true;
      }

      const topicCard = e.target.closest('.roadmap-120-topic-card');
      if (topicCard) {
        const topic = topicCard.dataset.topic;
        if (switchToPlanTab) C().activeRoadmapDetailTab = 'plan';
        C().activeRoadmap120View = 'list';
        roadmap120SearchQuery = topic;
        const searchInput = document.getElementById('roadmap-120-search-input');
        if (searchInput) searchInput.value = topic;
        renderRoadmapView();
        return true;
      }
      return false;
    }

    // G. Dynamic Event Delegation for Topics Detail Tab
    document.getElementById('roadmap-topics-curriculum-container')?.addEventListener('click', (e) => {
      handleTopicsMatrixClick(e, true);
    });

    // G2. Dynamic Event Delegation for 120-Day Content Area
    document.getElementById('roadmap-120-content-area')?.addEventListener('click', (e) => {
      // 1. Checkbox click for bulk selection
      const chk = e.target.closest('.roadmap-120-day-checkbox');
      if (chk) {
        const dayNum = parseInt(chk.dataset.day, 10);
        if (chk.checked) {
          selectedRoadmap120Days.add(dayNum);
        } else {
          selectedRoadmap120Days.delete(dayNum);
        }
        const bulkBarEl = document.getElementById('roadmap-120-bulk-bar');
        const bulkCountEl = document.getElementById('roadmap-120-bulk-count');
        if (bulkBarEl && bulkCountEl) {
          if (selectedRoadmap120Days.size > 0) {
            bulkBarEl.style.display = 'flex';
            bulkCountEl.textContent = `${selectedRoadmap120Days.size} Days Selected`;
          } else {
            bulkBarEl.style.display = 'none';
          }
        }
        return;
      }

      // 1a. Toggle Later Section Collapse
      const toggleLaterSecBtn = e.target.closest('#btn-toggle-roadmap-later-section');
      if (toggleLaterSecBtn) {
        roadmap120LaterCollapsed = !roadmap120LaterCollapsed;
        const bodyEl = document.getElementById('roadmap-120-later-body');
        if (bodyEl) bodyEl.style.display = roadmap120LaterCollapsed ? 'none' : 'flex';
        toggleLaterSecBtn.setAttribute('aria-expanded', String(!roadmap120LaterCollapsed));
        const iconEl = toggleLaterSecBtn.querySelector('i');
        if (iconEl) iconEl.className = `fa-solid ${roadmap120LaterCollapsed ? 'fa-chevron-down' : 'fa-chevron-up'}`;
        const labelEl = toggleLaterSecBtn.querySelector('span');
        if (labelEl) labelEl.textContent = roadmap120LaterCollapsed ? 'Show Saved for Later' : 'Collapse Later';
        return;
      }

      // 1b. Toggle Completed Section Collapse
      const toggleCompletedSecBtn = e.target.closest('#btn-toggle-roadmap-completed-section');
      if (toggleCompletedSecBtn) {
        roadmap120CompletedCollapsed = !roadmap120CompletedCollapsed;
        const bodyEl = document.getElementById('roadmap-120-completed-body');
        if (bodyEl) {
          bodyEl.style.display = roadmap120CompletedCollapsed ? 'none' : 'flex';
        }
        toggleCompletedSecBtn.setAttribute('aria-expanded', String(!roadmap120CompletedCollapsed));
        const iconEl = toggleCompletedSecBtn.querySelector('i');
        if (iconEl) {
          iconEl.className = `fa-solid ${roadmap120CompletedCollapsed ? 'fa-chevron-down' : 'fa-chevron-up'}`;
        }
        const labelEl = toggleCompletedSecBtn.querySelector('span');
        if (labelEl) {
          labelEl.textContent = roadmap120CompletedCollapsed ? 'Show Completed' : 'Collapse Completed';
        }
        return;
      }

      // 2. Toggle Day Completed
      const toggleCompleteBtn = e.target.closest('.btn-roadmap-toggle-complete');
      if (toggleCompleteBtn) {
        const dayNum = parseInt(toggleCompleteBtn.dataset.day, 10);
        if (window.RoadmapEngine) {
          const targetId = RoadmapEngine.getSelectedRoadmapId ? RoadmapEngine.getSelectedRoadmapId() : (RoadmapEngine.getActiveRoadmapId ? RoadmapEngine.getActiveRoadmapId() : 'dual_stream_120');
          const activeId = RoadmapEngine.getActiveRoadmapId ? RoadmapEngine.getActiveRoadmapId() : 'dual_stream_120';
          const plan = RoadmapEngine.getRoadmap ? RoadmapEngine.getRoadmap(targetId, getStates()) : RoadmapEngine.get120DayRoadmap(getStates());
          const day = plan && Array.isArray(plan.days) ? plan.days.find(d => (d.dayNumber || d.sequenceIndex) === dayNum) : null;
          if (day) {
            const nextDone = !day.isCompleted;
            if (targetId === activeId && (targetId === 'dual_stream_120' || targetId === 'pedagogical_120')) {
              RoadmapEngine.editDay(dayNum, { isCompleted: nextDone }, getStates());
            } else {
              day.isCompleted = nextDone;
              day._manualCompleted = nextDone;
              if (Array.isArray(day.tasks)) {
                day.tasks.forEach(t => { t.status = nextDone ? 'completed' : 'pending'; });
              }
              if (day.streams?.current_learning) day.streams.current_learning.status = nextDone ? 'completed' : 'pending';
              RoadmapEngine.saveRoadmap(targetId, plan);
            }
            renderRoadmapView();
            renderDashboard();
            updateSidebarBadges();
          }
        }
        return;
      }

      // 3. Edit Day
      const editDayBtn = e.target.closest('.btn-roadmap-edit-day');
      if (editDayBtn) {
        const dayNum = parseInt(editDayBtn.dataset.day, 10);
        openRoadmapEditModal(dayNum);
        return;
      }

      // 4. Insert Blank Buffer Day After
      const insertAfterBtn = e.target.closest('.btn-roadmap-insert-after');
      if (insertAfterBtn) {
        const dayNum = parseInt(insertAfterBtn.dataset.day, 10);
        openRoadmapInsertModal(dayNum);
        return;
      }

      // 5. Split Day Workload
      const splitBtn = e.target.closest('.btn-roadmap-split-day');
      if (splitBtn) {
        const dayNum = parseInt(splitBtn.dataset.day, 10);
        if (window.RoadmapEngine) {
          RoadmapEngine.splitDay(dayNum);
          renderRoadmapView();
        }
        return;
      }

      // 6. Shift From Day
      const shiftFromBtn = e.target.closest('.btn-roadmap-shift-from');
      if (shiftFromBtn) {
        const dayNum = parseInt(shiftFromBtn.dataset.day, 10);
        openRoadmapShiftModal(dayNum);
        return;
      }

      // 7. Move Day Up / Down
      const moveDayBtn = e.target.closest('.btn-roadmap-move-day');
      if (moveDayBtn) {
        const dayNum = parseInt(moveDayBtn.dataset.day, 10);
        const dir = moveDayBtn.dataset.dir;
        const targetDay = dir === 'up' ? dayNum - 1 : dayNum + 1;
        if (window.RoadmapEngine && targetDay >= 1) {
          RoadmapEngine.moveDay(dayNum, targetDay);
          renderRoadmapView();
        }
        return;
      }

      // 8. Skip Task (Prompt reason and audit without marking mastered)
      const skipBtn = e.target.closest('.btn-task-skip');
      if (skipBtn) {
        const dayNum = parseInt(skipBtn.dataset.day, 10);
        const stream = skipBtn.dataset.stream;
        const reason = prompt('Reason for skipping this task (will be logged in audit history, does NOT mark as mastered):', 'Already proficient');
        if (reason !== null && window.RoadmapEngine) {
          RoadmapEngine.skipTask(dayNum, stream, reason);
          renderRoadmapView();
        }
        return;
      }

      // 9. Defer Task
      const deferBtn = e.target.closest('.btn-task-defer');
      if (deferBtn) {
        const dayNum = parseInt(deferBtn.dataset.day, 10);
        const stream = deferBtn.dataset.stream;
        if (window.RoadmapEngine) {
          RoadmapEngine.deferTask(dayNum, stream);
          renderRoadmapView();
        }
        return;
      }

      // 10. Replace / Edit Task
      const replaceBtn = e.target.closest('.btn-task-replace');
      if (replaceBtn) {
        const dayNum = parseInt(replaceBtn.dataset.day, 10);
        openRoadmapEditModal(dayNum);
        return;
      }

      // 11. Calendar Day Cell Click
      const calCell = e.target.closest('.calendar-day-cell');
      if (calCell) {
        const dayNum = parseInt(calCell.dataset.day, 10);
        openRoadmapEditModal(dayNum);
        return;
      }

      // 12-13. Topic Up/Down, Quick Shift, Adjust Modal, and Filter Card Click
      if (handleTopicsMatrixClick(e, false)) return;
    });

    // 3. Delegate Dynamic Roadmap Actions (Open Modal, Toggle Done, Defer Rollover, Weekend Exam/Flashcards)
    document.getElementById('roadmap-active-day-content')?.addEventListener('click', (e) => {
      // A. Open Switch Topic / Mixer Modal
      const openModalBtn = e.target.closest('#btn-open-switch-topic-modal');
      if (openModalBtn) {
        if (!window.RoadmapEngine) return;
        const track = RoadmapEngine.progress.activeTrack;
        const week = RoadmapEngine.progress.selectedWeek;
        const day = RoadmapEngine.progress.selectedDay;
        const schedule = RoadmapEngine.getSchedule(track, getProblems());
        const curWeek = schedule.find(w => w.weekNumber === week) || schedule[0];
        const curDay = curWeek.days.find(d => d.dayNumber === day) || curWeek.days[0];
        const customTopic = RoadmapEngine.getDayCustomTopic(track, week, day);

        const subTitle = document.getElementById('modal-switch-topic-subtitle');
        if (subTitle) {
          subTitle.textContent = `Day ${day}: ${curDay.title}`;
        }

        // Prepopulate single topic select
        const singleSelect = document.getElementById('select-switch-day-topic');
        if (singleSelect) {
          if (typeof customTopic === 'string') {
            singleSelect.value = customTopic;
          } else if (curDay.topic) {
            singleSelect.value = curDay.topic;
          }
        }

        // Prepopulate mixer pills
        const existingMixed = Array.isArray(customTopic) ? customTopic : [];
        document.querySelectorAll('.mixer-topic-pill').forEach(pill => {
          const t = pill.dataset.topic;
          const isSelected = existingMixed.includes(t);
          if (isSelected) {
            pill.classList.add('selected');
            const ic = pill.querySelector('i');
            if (ic) ic.className = 'fa-solid fa-square-check';
          } else {
            pill.classList.remove('selected');
            const ic = pill.querySelector('i');
            if (ic) ic.className = 'fa-regular fa-square';
          }
        });

        const selCount = document.querySelectorAll('.mixer-topic-pill.selected').length;
        const countTxt = document.getElementById('mixer-selection-count-txt');
        if (countTxt) {
          countTxt.textContent = selCount === 1 ? '1 topic selected' : `${selCount} topics selected`;
        }

        if (Array.isArray(customTopic) && customTopic.length > 0) {
          tabMixMultiBtn?.click();
        } else {
          tabSwitchSingleBtn?.click();
        }

        switchTopicModal?.classList.add('open');
        return;
      }

      // B. Inline Reset Day Topic
      const resetDayBtn = e.target.closest('.btn-reset-day-topic');
      if (resetDayBtn) {
        if (!window.RoadmapEngine) return;
        RoadmapEngine.resetDayTopic(RoadmapEngine.progress.activeTrack, RoadmapEngine.progress.selectedWeek, RoadmapEngine.progress.selectedDay);
        renderRoadmapView();
        return;
      }

      // C. Toggle Day Completed
      const toggleDoneBtn = e.target.closest('#btn-toggle-day-complete');
      if (toggleDoneBtn) {
        const track = toggleDoneBtn.dataset.track;
        const week = parseInt(toggleDoneBtn.dataset.week, 10);
        const day = parseInt(toggleDoneBtn.dataset.day, 10);
        RoadmapEngine.toggleDayCompleted(track, week, day);
        renderRoadmapView();
        renderDashboard();
        return;
      }

      // D. Defer Rollover Problem
      const deferBtn = e.target.closest('.btn-defer-rollover');
      if (deferBtn) {
        const probId = deferBtn.dataset.id;
        RoadmapEngine.deferRolloverProblem(probId);
        renderRoadmapView();
        return;
      }

      // E. Launch Weekend Exam
      const examBtn = e.target.closest('#btn-launch-weekend-exam');
      if (examBtn) {
        const topic = examBtn.dataset.topic;
        startWeekendExam(topic);
        return;
      }

      // F. Launch Weekend Flashcards
      const fcBtn = e.target.closest('#btn-launch-weekend-flashcards');
      if (fcBtn) {
        const topic = fcBtn.dataset.topic;
        if (C().launchTopicFlashcards) C().launchTopicFlashcards(topic);
        return;
      }
    });

    setupRoadmapLibraryAndEditorListeners();
  }

  if (typeof window !== "undefined") {
    window.RoadmapView = {
      renderView: renderRoadmapView,
      renderLibrary: renderRoadmapsLibrary,
      renderDetail: renderRoadmapDetail,
      renderPlanPanel: renderRoadmapPlanPanel,
      setupListeners: setupRoadmapListeners
    };
  }
})();

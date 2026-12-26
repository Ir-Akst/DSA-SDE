/**
 * AlgoRecall 2.0 - Progress Analytics, Topic Matrix, Metric Registry & Activity Heatmap
 * Extracted from app.js for cleaner modular architecture.
 */
(function () {
  'use strict';

  const C = () => (typeof window !== "undefined" && window.__AlgoRecallCtx) || {};
  const getProblems = () => C().allProblems || [];
  const getStates = () => C().userStates || {};
  const getTestHistory = () => C().monthlyTestHistory || [];
  const escapeHtml = (s) => (C().escapeHtml ? C().escapeHtml(s) : String(s || ""));
  const formatMinutesCompact = (m) => (C().formatMinutesCompact ? C().formatMinutesCompact(m) : `${m}m`);
  const renderMasteryCalibration = () => C().renderMasteryCalibration && C().renderMasteryCalibration();
  const switchView = (v, s) => C().switchView && C().switchView(v, s);

  let currentAnalyticsWindow = 'all';
  let currentAnalyticsScope = 'active'; // 'active' | 'overall'

  function setupAnalyticsTimeFilterListeners() {
    const filterBtns = document.querySelectorAll('#analytics-time-filters .analytics-filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const win = btn.getAttribute('data-window') || 'all';
        currentAnalyticsWindow = win;
        filterBtns.forEach(b => b.classList.toggle('active', b === btn));
        renderAnalytics();
      });
    });
    const scopeBtns = document.querySelectorAll('#analytics-scope-filters .analytics-scope-btn');
    scopeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const scope = btn.getAttribute('data-scope') || 'active';
        currentAnalyticsScope = scope;
        scopeBtns.forEach(b => b.classList.toggle('active', b === btn));
        renderAnalytics();
      });
    });
  }

  // --- VIEW 5: TOPIC MASTERY & ANALYTICS ---
  let analyticsTopicSearch = '';
  let analyticsTopicFilter = 'all';
  let cachedTopicMasteryList = [];

  function renderAnalytics() {
    // 1. Stage 9 Authoritative Analytics Computation
    if (typeof AnalyticsEngine !== 'undefined') {
      const isOverallScope = currentAnalyticsScope === 'overall';
      const activeStates = getStates();
      const scopedStates = (isOverallScope && window.RoadmapEngine && typeof RoadmapEngine.getOverallUserStates === 'function')
        ? RoadmapEngine.getOverallUserStates(activeStates)
        : activeStates;
      const baseRmProgress = (window.RoadmapEngine && RoadmapEngine.progress) ? RoadmapEngine.progress : undefined;
      const scopedRmProgress = (isOverallScope && baseRmProgress)
        ? { ...baseRmProgress, activeTrack: 'overall_general' }
        : baseRmProgress;
      const analytics = AnalyticsEngine.computeComprehensiveAnalytics({
        timeWindow: currentAnalyticsWindow,
        userStates: scopedStates,
        roadmapProgress: scopedRmProgress,
        useCache: false
      });

      const ov = analytics.overview || {};
      const act = analytics.activity || {};
      const eff = analytics.effectiveness || {};
      const adh = analytics.adherence || analytics.consistency || {};
      const top = analytics.topicMastery || analytics.topicAnalytics || {};
      const ret = analytics.retention || {};
      const ps = analytics.problemSolving || analytics.performance || {};
      const mock = analytics.mock || {};
      const recs = analytics.recommendations || [];

      // SECTION 1: LEARNING OVERVIEW
      const uniqueSolvedEl = document.getElementById('analytics-unique-solved');
      const catalogTotalEl = document.getElementById('analytics-catalog-total');
      const uniqueAttemptedEl = document.getElementById('analytics-unique-attempted');
      const coverageBadgeEl = document.getElementById('analytics-coverage-badge');
      const attemptedBadgeEl = document.getElementById('analytics-attempted-badge');
      const sessionsInitiatedEl = document.getElementById('analytics-sessions-initiated');
      const verifiedSolvedEl = document.getElementById('analytics-verified-solved');
      const roadmapPctEl = document.getElementById('analytics-roadmap-pct');
      const roadmapCompletedEl = document.getElementById('analytics-roadmap-completed');
      const roadmapTotalEl = document.getElementById('analytics-roadmap-total');
      const roadmapNameEl = document.getElementById('analytics-roadmap-name');
      const currentStreakEl = document.getElementById('analytics-current-streak');
      const learningTimeEl = document.getElementById('analytics-learning-time');
      const timeEventsCountEl = document.getElementById('analytics-time-events-count');

      const totalCatalog = ov.totalCatalogProblems || act.totalCatalogProblems || 479;
      const solvedCount = ov.selfReportedSolvedProblems !== undefined ? ov.selfReportedSolvedProblems : (act.uniqueProblemsSolved || 0);
      const attemptedCount = ov.uniqueProblemsAttempted !== undefined ? ov.uniqueProblemsAttempted : (act.uniqueProblemsAttempted || 0);

      if (uniqueSolvedEl) uniqueSolvedEl.textContent = solvedCount;
      if (catalogTotalEl) catalogTotalEl.textContent = totalCatalog;
      if (coverageBadgeEl) {
        const covPct = totalCatalog > 0 ? Math.round((solvedCount / totalCatalog) * 100) : 0;
        coverageBadgeEl.textContent = `${covPct}% of Catalog`;
      }

      if (uniqueAttemptedEl) uniqueAttemptedEl.textContent = attemptedCount;
      if (attemptedBadgeEl) {
        const attPct = totalCatalog > 0 ? Math.round((attemptedCount / totalCatalog) * 100) : 0;
        attemptedBadgeEl.textContent = `${attPct}% of Catalog`;
      }
      if (sessionsInitiatedEl) sessionsInitiatedEl.textContent = ov.totalPracticeSessions !== undefined ? ov.totalPracticeSessions : (act.totalSessionsInitiated || 0);
      if (verifiedSolvedEl) verifiedSolvedEl.textContent = ov.verifiedSolvedProblems !== undefined ? ov.verifiedSolvedProblems : 0;

      if (roadmapPctEl) roadmapPctEl.textContent = `${ov.roadmapCompletionPercent !== undefined ? ov.roadmapCompletionPercent : 0}%`;
      if (roadmapCompletedEl) roadmapCompletedEl.textContent = ov.completedRoadmapAssignments !== undefined ? ov.completedRoadmapAssignments : 0;
      if (roadmapTotalEl) roadmapTotalEl.textContent = ov.totalRoadmapAssignments !== undefined ? ov.totalRoadmapAssignments : 0;
      if (roadmapNameEl) roadmapNameEl.textContent = ov.activeRoadmapTitle || 'Active Roadmap';

      if (currentStreakEl) currentStreakEl.textContent = ov.currentStreak !== undefined ? ov.currentStreak : (adh.currentStreak || 0);

      if (learningTimeEl) {
        const totalMins = (act.timeTracking && act.timeTracking.totalReliableTimeMinutes) || 0;
        learningTimeEl.textContent = formatMinutesCompact(totalMins);
      }
      if (timeEventsCountEl && act.timeTracking) {
        timeEventsCountEl.textContent = act.timeTracking.recordedTimeEventCount || 0;
      }

      const dailyTimeSummaryEl = document.getElementById('analytics-daily-time-summary');
      const dailyTimeListEl = document.getElementById('analytics-daily-time-list');
      if (dailyTimeSummaryEl && act.timeTracking) {
        const todayM = act.timeTracking.todayMinutes || 0;
        const weekM = act.timeTracking.last7DaysMinutes || 0;
        dailyTimeSummaryEl.textContent = `Today: ${formatMinutesCompact(todayM)} • Last 7d: ${formatMinutesCompact(weekM)}`;
      }
      if (dailyTimeListEl) {
        const breakdown = (act.timeTracking && Array.isArray(act.timeTracking.dailyBreakdown))
          ? act.timeTracking.dailyBreakdown.slice(0, 14)
          : [];
        if (breakdown.length === 0) {
          dailyTimeListEl.innerHTML = `<div style="font-size:12.5px; color:var(--text-dim); padding:10px 4px; text-align:center;">No timed study sessions recorded yet. Open any problem or mock interview to track daily study time.</div>`;
        } else {
          const nowLocal = new Date();
          const toLocalKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
          const todayKey = toLocalKey(nowLocal);
          const yestDate = new Date(nowLocal);
          yestDate.setDate(nowLocal.getDate() - 1);
          const yesterdayKey = toLocalKey(yestDate);
          const maxMins = Math.max(15, ...breakdown.map(d => Number(d.totalMinutes) || 0));

          dailyTimeListEl.innerHTML = breakdown.map(entry => {
            const totalM = Number(entry.totalMinutes) || 0;
            const practiceM = Number(entry.practiceMinutes) || 0;
            const mockM = Number(entry.mockMinutes) || 0;
            const pct = Math.min(100, Math.max(4, Math.round((totalM / maxMins) * 100)));
            let dateLabel = entry.date;
            if (entry.date === todayKey) {
              dateLabel = 'Today';
            } else if (entry.date === yesterdayKey) {
              dateLabel = 'Yesterday';
            } else {
              const parts = String(entry.date).split('-');
              if (parts.length === 3) {
                const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
                dateLabel = dt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
              }
            }
            const splitParts = [];
            if (practiceM > 0) splitParts.push(`Practice ${formatMinutesCompact(practiceM)}`);
            if (mockM > 0) splitParts.push(`Mock ${formatMinutesCompact(mockM)}`);
            if (entry.sessionsCount) splitParts.push(`${entry.sessionsCount} session${entry.sessionsCount === 1 ? '' : 's'}`);
            const metaStr = splitParts.join(' • ');

            return `
              <div class="daily-time-row" data-date="${escapeHtml(entry.date)}" style="display:grid; grid-template-columns:120px 1fr auto; align-items:center; gap:12px;">
                <div style="font-size:12.5px; font-weight:${entry.date === todayKey ? '700' : '600'}; color:${entry.date === todayKey ? 'var(--primary)' : 'var(--text-main)'};">
                  ${escapeHtml(dateLabel)}
                </div>
                <div title="${escapeHtml(metaStr)}">
                  <div style="height:8px; background:rgba(148,163,184,0.16); border-radius:999px; overflow:hidden;">
                    <div style="width:${pct}%; height:100%; background:linear-gradient(90deg, var(--primary), #10b981); border-radius:999px;"></div>
                  </div>
                  ${metaStr ? `<div style="font-size:10.5px; color:var(--text-dim); margin-top:3px;">${escapeHtml(metaStr)}</div>` : ''}
                </div>
                <div style="font-size:12.5px; font-weight:700; color:var(--text-main); min-width:54px; text-align:right;">
                  ${formatMinutesCompact(totalM)}
                </div>
              </div>
            `;
          }).join('');
        }
      }

      // SECTION 2: ACTIONABLE RECOMMENDATIONS
      const recContainer = document.getElementById('analytics-recommendations-container');
      if (recContainer) {
        recContainer.innerHTML = '';
        if (recs.length === 0) {
          recContainer.innerHTML = `
            <div style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:8px; padding:20px; text-align:center; color:var(--text-muted); font-size:13px;">
              <i class="fa-solid fa-circle-check" style="color:var(--accent-green); font-size:24px; margin-bottom:8px; display:block;"></i>
              <strong>All recommendations up to date!</strong><br>
              Continue your roadmap schedule or review upcoming flashcards to keep retention optimal.
            </div>
          `;
        } else {
          const recFrag = document.createDocumentFragment();
          recs.forEach(rec => {
            const card = document.createElement('div');
            const priorityClass = rec.priority >= 4 ? 'priority-high' : (rec.priority >= 3 ? 'priority-medium' : 'priority-low');
            const badgeClass = rec.priority >= 4 ? 'badge-hard' : (rec.priority >= 3 ? 'badge-medium' : 'badge-easy');
            const priorityLabel = rec.priority >= 4 ? 'High Priority' : (rec.priority >= 3 ? 'Recommended' : 'Optional');

            card.className = `recommendation-card ${priorityClass}`;
            card.innerHTML = `
              <div class="rec-card-header">
                <div class="rec-badge-title">
                  <span class="badge ${badgeClass}">${escapeHtml(rec.badge || 'Action')}</span>
                  <h4 class="rec-card-title">${escapeHtml(rec.title)}</h4>
                </div>
                <span class="rec-priority-label">${priorityLabel}</span>
              </div>
              <p class="rec-reason">${escapeHtml(rec.reason)}</p>
              <div class="rec-evidence-block">
                <span class="rec-evidence-icon"><i class="fa-solid fa-chart-line"></i></span>
                <span class="rec-evidence-text"><strong>Evidence:</strong> ${escapeHtml(rec.supportingEvidence)}</span>
              </div>
              <div class="rec-action-footer">
                <span class="rec-action-note">${escapeHtml(rec.recommendedAction)}</span>
                <button type="button" class="btn btn-primary btn-sm btn-rec-action" data-destination="${escapeHtml(rec.destination)}">
                  ${escapeHtml(rec.actionLabel || 'Proceed')} <i class="fa-solid fa-arrow-right" style="margin-left:4px;"></i>
                </button>
              </div>
            `;
            recFrag.appendChild(card);
          });
          recContainer.appendChild(recFrag);
        }
      }

      // SECTION 3: TOPIC MASTERY METRICS
      const strengthsEl = document.getElementById('analytics-top-strengths');
      const weaknessesEl = document.getElementById('analytics-top-weaknesses');
      if (strengthsEl) {
        strengthsEl.textContent = top.topStrengths && top.topStrengths.length > 0
          ? top.topStrengths.map(s => `${s.topic} (${s.masteryScore || s.accuracy || 0}%)`).join(', ')
          : 'None recorded yet';
      }
      if (weaknessesEl) {
        weaknessesEl.textContent = top.topWeaknesses && top.topWeaknesses.length > 0
          ? top.topWeaknesses.map(w => `${w.topic} (${w.masteryScore || w.accuracy || 0}%)`).join(', ')
          : 'None recorded yet';
      }

      // Cache topic list for filtering
      if (Array.isArray(top.topics) && top.topics.length > 0) {
        cachedTopicMasteryList = top.topics;
      } else {
        const topicMasteryMap = SRSEngine.calculateTopicMastery(getProblems(), getStates());
        cachedTopicMasteryList = Object.values(topicMasteryMap);
      }
      renderTopicMatrixOnly();

      // SECTION 4: RETENTION & REVISION ANALYTICS
      const srsDueEl = document.getElementById('analytics-srs-due');
      const srsOverdueEl = document.getElementById('analytics-srs-overdue');
      const srsCompletedEl = document.getElementById('analytics-srs-completed');
      const srsRecallRateEl = document.getElementById('analytics-srs-recall-rate');

      if (srsDueEl) srsDueEl.textContent = ret.dueReviews !== undefined ? ret.dueReviews : 0;
      if (srsOverdueEl) srsOverdueEl.textContent = ret.overdueReviews !== undefined ? ret.overdueReviews : 0;
      if (srsCompletedEl) srsCompletedEl.textContent = ret.completedReviews !== undefined ? ret.completedReviews : 0;
      if (srsRecallRateEl) srsRecallRateEl.textContent = ret.recallSuccessRate !== null && ret.recallSuccessRate !== undefined ? `${ret.recallSuccessRate}%` : '--%';

      const srsDiff = ret.difficultyDistribution || {};
      const simpleCountEl = document.getElementById('analytics-srs-simple-count');
      const medCountEl = document.getElementById('analytics-srs-medium-count');
      const hardCountEl = document.getElementById('analytics-srs-hard-count');
      const failedCountEl = document.getElementById('analytics-srs-failed-count');
      if (simpleCountEl) simpleCountEl.textContent = srsDiff.simple || 0;
      if (medCountEl) medCountEl.textContent = srsDiff.medium || 0;
      if (hardCountEl) hardCountEl.textContent = srsDiff.hard || 0;
      if (failedCountEl) failedCountEl.textContent = srsDiff.failed || 0;

      const srsStage = ret.stageDistribution || {};
      const st0El = document.getElementById('analytics-stage-0-count');
      const st1El = document.getElementById('analytics-stage-1-count');
      const st2El = document.getElementById('analytics-stage-2-count');
      const st3El = document.getElementById('analytics-stage-3-count');
      const st4El = document.getElementById('analytics-stage-4-count');
      if (st0El) st0El.textContent = srsStage.stage0 || 0;
      if (st1El) st1El.textContent = srsStage.stage1 || 0;
      if (st2El) st2El.textContent = srsStage.stage2 || 0;
      if (st3El) st3El.textContent = srsStage.stage3 || 0;
      if (st4El) st4El.textContent = srsStage.stage4Plus || 0;

      // SECTION 5: PROBLEM-SOLVING PERFORMANCE
      const sampleSizeEl = document.getElementById('analytics-outcome-sample-size');
      if (sampleSizeEl) sampleSizeEl.textContent = `${act.totalTerminalAttempts || 0} evaluated attempts`;

      const indCountEl = document.getElementById('analytics-ind-count');
      const indPctEl = document.getElementById('analytics-ind-pct');
      const astCountEl = document.getElementById('analytics-ast-count');
      const astPctEl = document.getElementById('analytics-ast-pct');
      const revCountEl = document.getElementById('analytics-rev-count');
      const revPctEl = document.getElementById('analytics-rev-pct');
      const failCountEl = document.getElementById('analytics-fail-count');
      const failPctEl = document.getElementById('analytics-fail-pct');

      const outcomes = act.outcomes || { independentSolves: 0, assistedSolves: 0, solutionReveals: 0, failedAttempts: 0 };
      if (indCountEl) indCountEl.textContent = outcomes.independentSolves || 0;
      if (indPctEl) indPctEl.textContent = `${eff.independentSolveRate || 0}%`;
      if (astCountEl) astCountEl.textContent = outcomes.assistedSolves || 0;
      if (astPctEl) astPctEl.textContent = `${eff.assistedSolveRate || 0}%`;
      if (revCountEl) revCountEl.textContent = outcomes.solutionReveals || 0;
      if (revPctEl) revPctEl.textContent = `${eff.solutionRevealRate || 0}%`;
      if (failCountEl) failCountEl.textContent = outcomes.failedAttempts || 0;
      if (failPctEl) failPctEl.textContent = `${eff.failureRate || 0}%`;

      if (window.DSACharts && typeof window.DSACharts.renderOutcomeDoughnut === 'function') {
        window.DSACharts.renderOutcomeDoughnut('analytics-outcome-chart', outcomes);
      }

      const independenceRateEl = document.getElementById('analytics-independence-rate');
      const independenceCaptionEl = document.getElementById('analytics-independence-caption');
      if (independenceRateEl) {
        independenceRateEl.textContent = eff.independentSolveRate !== null && eff.independentSolveRate !== undefined ? `${eff.independentSolveRate}%` : '--%';
      }
      if (independenceCaptionEl) {
        independenceCaptionEl.textContent = eff.insufficientData
          ? 'No terminal evaluations in window'
          : `${outcomes.independentSolves || 0} of ${act.totalTerminalAttempts || 0} solves unassisted`;
      }

      const hintDepEl = document.getElementById('analytics-hint-dependency');
      const adherenceEl = document.getElementById('analytics-adherence-rate');
      const pausedEl = document.getElementById('analytics-paused-count');
      const abandonedEl = document.getElementById('analytics-abandoned-count');
      const draftsEl = document.getElementById('analytics-drafts-count');

      if (hintDepEl) hintDepEl.textContent = eff.hintDependencyIndex !== null && eff.hintDependencyIndex !== undefined ? `${eff.hintDependencyIndex} hints` : 'N/A';
      if (adherenceEl) adherenceEl.textContent = adh.adherenceRate !== null && adh.adherenceRate !== undefined ? `${adh.adherenceRate}%` : 'N/A';
      if (pausedEl) pausedEl.textContent = outcomes.pausedSessions || 0;
      if (abandonedEl) abandonedEl.textContent = outcomes.abandonedSessions || 0;
      if (draftsEl) draftsEl.textContent = outcomes.activeDrafts || 0;

      const diffBreak = ps.difficultyBreakdown || {};
      const diffEasyEl = document.getElementById('analytics-diff-easy-stat');
      const diffMedEl = document.getElementById('analytics-diff-med-stat');
      const diffHardEl = document.getElementById('analytics-diff-hard-stat');
      if (diffEasyEl) diffEasyEl.textContent = `${diffBreak.Easy?.attempts || 0} attempts (${diffBreak.Easy?.solved || 0} solved)`;
      if (diffMedEl) diffMedEl.textContent = `${diffBreak.Medium?.attempts || 0} attempts (${diffBreak.Medium?.solved || 0} solved)`;
      if (diffHardEl) diffHardEl.textContent = `${diffBreak.Hard?.attempts || 0} attempts (${diffBreak.Hard?.solved || 0} solved)`;

      // SECTION 6: MOCK INTERVIEW PERFORMANCE
      const mockCompletedEl = document.getElementById('analytics-mock-completed');
      const mockAbandonedEl = document.getElementById('analytics-mock-abandoned');
      const mockCompRateEl = document.getElementById('analytics-mock-completion-rate');
      const mockAvgScoreEl = document.getElementById('analytics-mock-avg-score');
      const mockBestScoreEl = document.getElementById('analytics-mock-best-score');
      const mockReviewReqEl = document.getElementById('analytics-mock-review-req');
      const mockGradeDistEl = document.getElementById('analytics-mock-grade-distribution');
      const mockTopicsListEl = document.getElementById('analytics-mock-topics-list');

      if (mockCompletedEl) mockCompletedEl.textContent = mock.completedCount || 0;
      if (mockAbandonedEl) mockAbandonedEl.textContent = mock.abandonedCount || 0;
      if (mockCompRateEl) mockCompRateEl.textContent = `${mock.completionRate || 0}%`;
      if (mockAvgScoreEl) mockAvgScoreEl.textContent = mock.averageScore > 0 ? `${Math.round(mock.averageScore)}% (${(mock.averageScore / 5).toFixed(1)}/20)` : 'N/A';
      if (mockBestScoreEl) mockBestScoreEl.textContent = mock.bestScore > 0 ? `${Math.round(mock.bestScore)}% (${(mock.bestScore / 5).toFixed(1)}/20)` : 'N/A';
      if (mockReviewReqEl) mockReviewReqEl.textContent = mock.reviewRequiredCount || 0;

      if (mockGradeDistEl) {
        const gd = mock.gradeDistribution || {};
        mockGradeDistEl.innerHTML = `
          <span class="badge badge-accent" style="font-size:11px;">Strong Hire: ${gd.strongHire || 0}</span>
          <span class="badge badge-easy" style="font-size:11px;">Solid Hire: ${gd.solidHire || 0}</span>
          <span class="badge badge-medium" style="font-size:11px;">Borderline: ${gd.borderline || 0}</span>
          <span class="badge badge-hard" style="font-size:11px;">Needs Practice: ${gd.notReady || 0}</span>
        `;
      }

      if (mockTopicsListEl) {
        if (Array.isArray(mock.topicsPracticed) && mock.topicsPracticed.length > 0) {
          mockTopicsListEl.innerHTML = mock.topicsPracticed.map(tp => `
            <span class="badge badge-secondary" style="font-size:11px; margin-right:4px; margin-bottom:4px;">${escapeHtml(tp)}</span>
          `).join('');
        } else {
          mockTopicsListEl.textContent = 'None recorded yet';
        }
      }

      // SECTION 7: ACTIVITY & CONSISTENCY
      const consistencyEl = document.getElementById('analytics-consistency-score');
      if (consistencyEl) {
        consistencyEl.textContent = `${adh.consistencyScore || 0}% (${adh.activeDaysLast30d || 0}/30d)`;
      }

      const scopeBadgeEl = document.getElementById('analytics-account-scope-badge');
      if (scopeBadgeEl) {
        scopeBadgeEl.textContent = analytics.context && analytics.context.isGuest ? 'Guest Scope' : `User: ${(analytics.context && analytics.context.userId ? analytics.context.userId.substring(0, 8) : 'anon')}...`;
      }
    }

    // Preserved Charts & Radar
    const topicMasteryMap = SRSEngine.calculateTopicMastery(getProblems(), getStates());
    let easySolved = 0, mediumSolved = 0, hardSolved = 0;
    getProblems().forEach(p => {
      const state = getStates()[p.id];
      if (state && state.lastReviewed) {
        if (p.difficulty === 'Easy') easySolved++;
        else if (p.difficulty === 'Medium') mediumSolved++;
        else if (p.difficulty === 'Hard') hardSolved++;
      }
    });

    if (window.DSACharts) {
      if (typeof DSACharts.renderMasteryRadar === 'function') {
        DSACharts.renderMasteryRadar('analytics-radar-chart', topicMasteryMap);
      }
      if (typeof DSACharts.renderDifficultyDoughnut === 'function') {
        DSACharts.renderDifficultyDoughnut('analytics-doughnut-chart', { easySolved, mediumSolved, hardSolved });
      }
    }

    renderMasteryCalibration();
    renderActivityHeatmap();
  }

  function renderTopicMatrixOnly() {
    const container = document.getElementById('topic-matrix-container');
    if (!container) return;

    container.innerHTML = '';
    const matrixFragment = document.createDocumentFragment();

    const filtered = cachedTopicMasteryList.filter(t => {
      // 1. Search text filter
      if (analyticsTopicSearch && !t.topic.toLowerCase().includes(analyticsTopicSearch)) {
        return false;
      }
      // 2. Status filter
      if (analyticsTopicFilter === 'at-risk') {
        return t.isAtRisk === true || t.retentionStatus === 'at-risk' || (t.accuracy !== null && t.accuracy < 50 && (t.attempted || t.solved) >= 3);
      } else if (analyticsTopicFilter === 'proficient') {
        return t.retentionStatus === 'proficient' || (t.accuracy >= 70 && !t.isAtRisk);
      } else if (analyticsTopicFilter === 'mastered') {
        return t.retentionStatus === 'mastered' || (t.mastered > 0 && t.mastered === t.total);
      } else if (analyticsTopicFilter === 'unattempted') {
        return t.retentionStatus === 'unattempted' || (!t.attempted && !t.solved);
      }
      return true;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 24px; text-align: center; color: var(--text-muted); font-size: 13px;">
          <i class="fa-solid fa-filter" style="font-size: 20px; margin-bottom: 8px; display: block; opacity: 0.5;"></i>
          No topics match the selected search or filter criteria.
        </div>
      `;
      return;
    }

    filtered.forEach(t => {
      const card = document.createElement('div');
      card.className = 'topic-health-card';

      const isUnattempted = (!t.solved && !t.attempted) || t.retentionStatus === 'unattempted';
      const isRisk = t.isAtRisk || t.retentionStatus === 'at-risk';
      const isMastered = t.retentionStatus === 'mastered';
      const isProficient = t.retentionStatus === 'proficient';

      const healthBadge = isUnattempted ? 'badge-srs-unsolved' : (isRisk ? 'badge-hard' : (isMastered ? 'badge-accent' : (isProficient ? 'badge-easy' : 'badge-medium')));
      const healthLabel = isUnattempted ? 'Not Started ⚪' : (isRisk ? 'Needs Attention ⚠️' : (isMastered ? 'Mastered 🏆' : (isProficient ? 'Proficient 🟢' : 'Developing 🟡')));

      const score = t.score !== undefined ? t.score : (t.accuracy !== null && t.accuracy !== undefined ? t.accuracy : 0);
      const solved = t.solved || 0;
      const total = t.total || 0;
      const mastered = t.mastered || 0;
      const weakCount = t.weakProblemsCount || 0;
      const conf = t.avgConfidence ? Number(t.avgConfidence).toFixed(1) : 0;

      card.innerHTML = `
        <div class="topic-card-top">
          <span class="topic-card-title">${escapeHtml(t.topic)}</span>
          <span class="badge ${healthBadge}">${healthLabel}</span>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-muted); margin-top:4px;">
          <span>Accuracy: <strong style="color:var(--text-main);">${t.accuracy !== null && t.accuracy !== undefined ? `${t.accuracy}%` : `${score}%`}</strong></span>
          <span>${solved} / ${total} Solved</span>
        </div>
        <div class="mastery-progress-bar" style="margin: 6px 0;">
          <div class="mastery-fill" style="width: ${Math.round((solved / Math.max(1, total)) * 100)}%;"></div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:11px; color:var(--text-dim);">
          <span>🏆 ${mastered} Mastered</span>
          ${conf > 0 ? `<span class="conf-badge conf-${Math.round(conf)}" style="font-size:10px;">★ ${conf}/5 Conf</span>` : `<span>🔔 ${(t.due || 0) + (t.overdue || 0)} Due</span>`}
        </div>
        ${weakCount > 0 ? `<div style="font-size:11px; color:var(--accent-red); margin-top:4px;"><i class="fa-solid fa-triangle-exclamation"></i> ${weakCount} weak problem${weakCount > 1 ? 's' : ''}</div>` : ''}
        <button type="button" class="btn btn-secondary btn-xs btn-topic-matrix-practice" data-topic="${escapeHtml(t.topic)}" style="margin-top:8px; width:100%; justify-content:center; font-size:11px; padding:5px 8px;">
          <i class="fa-solid fa-play"></i> Practice ${escapeHtml(t.topic)}
        </button>
      `;
      matrixFragment.appendChild(card);
    });

    container.appendChild(matrixFragment);
  }

  function populateMetricRegistryModal() {
    const container = document.getElementById('metric-registry-cards-container');
    if (!container || typeof AnalyticsEngine === 'undefined') return;

    const registry = AnalyticsEngine.METRIC_REGISTRY;
    container.innerHTML = '';
    const fragment = document.createDocumentFragment();

    Object.entries(registry).forEach(([key, item]) => {
      const card = document.createElement('div');
      card.className = 'metric-registry-card';
      card.innerHTML = `
        <div class="metric-registry-header">
          <h4 class="metric-registry-title">${escapeHtml(item.name)}</h4>
          <span class="badge badge-secondary" style="font-family:monospace; font-size:11px;">${escapeHtml(key)}</span>
        </div>
        <p class="metric-registry-definition">${escapeHtml(item.definition)}</p>
        <div class="metric-registry-grid">
          <div class="metric-meta-item">
            <span class="metric-meta-label">Source of Truth</span>
            <span class="metric-meta-val">${escapeHtml(item.sourceOfTruth)}</span>
          </div>
          <div class="metric-meta-item">
            <span class="metric-meta-label">Denominator</span>
            <span class="metric-meta-val">${escapeHtml(item.denominator)}</span>
          </div>
          <div class="metric-meta-item">
            <span class="metric-meta-label">Inclusion Rules</span>
            <span class="metric-meta-val">${escapeHtml(item.inclusionRules)}</span>
          </div>
          <div class="metric-meta-item">
            <span class="metric-meta-label">Exclusion Rules</span>
            <span class="metric-meta-val">${escapeHtml(item.exclusionRules)}</span>
          </div>
          <div class="metric-meta-item">
            <span class="metric-meta-label">Null Handling</span>
            <span class="metric-meta-val">${escapeHtml(item.nullHandling)}</span>
          </div>
          <div class="metric-meta-item">
            <span class="metric-meta-label">Deduplication</span>
            <span class="metric-meta-val">${escapeHtml(item.deduplicationPolicy)}</span>
          </div>
        </div>
        ${item.limitations ? `
          <div class="metric-registry-limitation">
            <i class="fa-solid fa-triangle-exclamation" style="margin-right:6px;"></i>
            <span><strong>Limitation:</strong> ${escapeHtml(item.limitations)}</span>
          </div>
        ` : ''}
      `;
      fragment.appendChild(card);
    });

    container.appendChild(fragment);
  }

  function setupAnalyticsViewListeners() {
    // 1. Metric Registry modal open/close
    const btnOpenRegistry = document.getElementById('btn-open-metric-registry');
    const modalRegistry = document.getElementById('modal-metric-registry');
    const btnCloseRegistry = document.getElementById('btn-close-metric-registry');
    const btnDoneRegistry = document.getElementById('btn-done-metric-registry');

    if (btnOpenRegistry && !btnOpenRegistry.dataset.bound) {
      btnOpenRegistry.dataset.bound = 'true';
      btnOpenRegistry.addEventListener('click', () => {
        populateMetricRegistryModal();
        modalRegistry?.classList.add('open');
      });
    }

    if (btnCloseRegistry && !btnCloseRegistry.dataset.bound) {
      btnCloseRegistry.dataset.bound = 'true';
      btnCloseRegistry.addEventListener('click', () => {
        modalRegistry?.classList.remove('open');
      });
    }

    if (btnDoneRegistry && !btnDoneRegistry.dataset.bound) {
      btnDoneRegistry.dataset.bound = 'true';
      btnDoneRegistry.addEventListener('click', () => {
        modalRegistry?.classList.remove('open');
      });
    }

    if (modalRegistry && !modalRegistry.dataset.bound) {
      modalRegistry.dataset.bound = 'true';
      modalRegistry.addEventListener('click', (e) => {
        if (e.target === modalRegistry) {
          modalRegistry.classList.remove('open');
        }
      });
    }

    // 2. Topic Search & Filter
    const topicSearchInput = document.getElementById('analytics-topic-search');
    if (topicSearchInput && !topicSearchInput.dataset.bound) {
      topicSearchInput.dataset.bound = 'true';
      topicSearchInput.addEventListener('input', (e) => {
        analyticsTopicSearch = (e.target.value || '').trim().toLowerCase();
        renderTopicMatrixOnly();
      });
    }

    const topicFilterSelect = document.getElementById('analytics-topic-filter');
    if (topicFilterSelect && !topicFilterSelect.dataset.bound) {
      topicFilterSelect.dataset.bound = 'true';
      topicFilterSelect.addEventListener('change', (e) => {
        analyticsTopicFilter = e.target.value || 'all';
        renderTopicMatrixOnly();
      });
    }

    // 3. Delegated clicks on Recommendations container
    const recContainer = document.getElementById('analytics-recommendations-container');
    if (recContainer && !recContainer.dataset.bound) {
      recContainer.dataset.bound = 'true';
      recContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-rec-action');
        if (btn && btn.dataset.destination) {
          e.preventDefault();
          const dest = btn.dataset.destination;
          if (dest.startsWith('#/')) {
            window.location.hash = dest;
            const route = dest.replace('#/', '');
            if (typeof switchView === 'function') {
              switchView(route);
            }
          }
        }
      });
    }
  }

  // Helper for consistent local date keys (YYYY-MM-DD)
  function toLocalDateKey(dateInput) {
    if (!dateInput) return '';
    try {
      const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
      if (isNaN(d.getTime())) return '';
      return SRSEngine.getLocalDateString(d);
    } catch {
      return '';
    }
  }

  // --- DAILY ACTIVITY HEATMAP & STREAK TRACKER ---
  function renderActivityHeatmap() {
    const gridEl = document.getElementById('dashboard-heatmap-grid');
    const analyticsGridEl = document.getElementById('analytics-heatmap-grid');
    if (!gridEl && !analyticsGridEl) return;

    // Build date activity map
    const activityMap = {};
    Object.values(getStates()).forEach(st => {
      if (!st) return;
      if (Array.isArray(st.history) && st.history.length > 0) {
        st.history.forEach(h => {
          const dStr = toLocalDateKey(h.date || h.reviewedAt);
          if (dStr) activityMap[dStr] = (activityMap[dStr] || 0) + 1;
        });
      } else if (st.lastReviewed) {
        const dStr = toLocalDateKey(st.lastReviewed);
        if (dStr) activityMap[dStr] = (activityMap[dStr] || 0) + 1;
      }
    });

    getTestHistory().forEach(test => {
      const dStr = toLocalDateKey(test.date);
      if (dStr) activityMap[dStr] = (activityMap[dStr] || 0) + 5;
    });

    // Calculate current and max streaks
    let currentStreak = 0;
    let maxStreak = 0;
    let tempStreak = 0;

    // Generate 52 weeks x 7 days = 364 days
    const totalDays = 52 * 7;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - (totalDays - 1));

    gridEl.innerHTML = '';
    const heatmapFragment = document.createDocumentFragment();

    for (let i = 0; i < totalDays; i++) {
      const cur = new Date(startDate);
      cur.setDate(startDate.getDate() + i);
      const curStr = SRSEngine.getLocalDateString(cur);
      const count = activityMap[curStr] || 0;

      if (count > 0) {
        tempStreak++;
        if (tempStreak > maxStreak) maxStreak = tempStreak;
      } else {
        tempStreak = 0;
      }

      if (i === totalDays - 1) { // today
        currentStreak = tempStreak;
      }

      let levelClass = '';
      if (count >= 5) levelClass = 'level-4';
      else if (count >= 3) levelClass = 'level-3';
      else if (count >= 2) levelClass = 'level-2';
      else if (count >= 1) levelClass = 'level-1';

      const cell = document.createElement('div');
      cell.className = `heatmap-cell ${levelClass}`;
      cell.title = `${count} revision/practice actions on ${cur.toDateString()}`;
      heatmapFragment.appendChild(cell);
    }
    if (gridEl) {
      gridEl.innerHTML = '';
      gridEl.appendChild(heatmapFragment);
    }
    if (analyticsGridEl) {
      analyticsGridEl.innerHTML = '';
      analyticsGridEl.appendChild(heatmapFragment.cloneNode(true));
    }

    const curStreakEl = document.getElementById('streak-current-count');
    const maxStreakEl = document.getElementById('streak-max-count');
    if (curStreakEl) curStreakEl.textContent = currentStreak;
    if (maxStreakEl) maxStreakEl.textContent = maxStreak;
  }

  if (typeof window !== "undefined") {
    window.AnalyticsView = {
      render: renderAnalytics,
      renderTopicMatrix: renderTopicMatrixOnly,
      populateMetricRegistry: populateMetricRegistryModal,
      setupTimeFilterListeners: setupAnalyticsTimeFilterListeners,
      setupListeners: setupAnalyticsViewListeners,
      toLocalDateKey,
      renderActivityHeatmap
    };
  }
})();

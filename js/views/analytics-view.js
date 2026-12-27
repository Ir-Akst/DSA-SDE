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
  let currentHeatmapYear = 'rolling'; // 'rolling' | 'YYYY'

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
  function formatLocalYMD(d) {
    if (typeof SRSEngine !== 'undefined' && SRSEngine && typeof SRSEngine.getLocalDateString === 'function') {
      return SRSEngine.getLocalDateString(d);
    }
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function toLocalDateKey(dateInput) {
    if (!dateInput) return '';
    try {
      if (typeof dateInput === 'string') {
        const trimmed = dateInput.trim();
        // Parse bare YYYY-MM-DD directly as local calendar date (avoid UTC shift)
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
        if (m) return trimmed;
        const d = new Date(trimmed);
        if (isNaN(d.getTime())) return '';
        return formatLocalYMD(d);
      }
      const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
      if (isNaN(d.getTime())) return '';
      return formatLocalYMD(d);
    } catch {
      return '';
    }
  }

  const PROBLEMS_PER_FOREST_TREE = 50;
  const MONTH_NAMES_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function buildMiniForestTreeSVG(idx) {
    const shade = idx % 2 === 0 ? '#16a34a' : '#10b981';
    const light = idx % 2 === 0 ? '#4ade80' : '#34d399';
    return `<svg viewBox="0 0 20 22" width="16" height="18" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <rect x="8.8" y="15" width="2.4" height="6" rx="0.8" fill="#7c5035"/>
      <polygon points="10,1 3,11 17,11" fill="${shade}"/>
      <polygon points="10,5 2,16 18,16" fill="${light}"/>
    </svg>`;
  }

  function buildStreakTreeSVG(currentStreak, maxStreak, solvedToday) {
    // Slow 90-day growth curve so consistency feels earned:
    // 0: Seed | broken: Wilted (Sad) | 1-6: Sprout | 7-20: Sapling | 21-44: Young | 45-89: Lush | 90+: Blossom
    const isBroken = currentStreak === 0 && maxStreak > 0;
    const isWaitingToday = currentStreak > 0 && !solvedToday;

    if (currentStreak === 0 && !isBroken) {
      return {
        label: 'Seed',
        caption: 'Solve 1 problem today to sprout your tree!',
        progress: '0 / 1 day to sprout',
        mood: 'neutral',
        svg: `<svg viewBox="0 0 140 130" width="136" height="126" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="70" cy="112" rx="46" ry="9" fill="rgba(120,85,55,0.45)"/>
          <path d="M36 112 Q70 94 104 112 Z" fill="#5c4033"/>
          <ellipse cx="70" cy="96" rx="8" ry="11" fill="#c08457" transform="rotate(-12 70 96)"/>
          <circle cx="67" cy="94" r="1.4" fill="#3b2618"/>
          <circle cx="73" cy="95" r="1.4" fill="#3b2618"/>
          <path d="M68 99 Q70 101 72 99" stroke="#3b2618" stroke-width="1.3" fill="none" stroke-linecap="round"/>
          <path d="M70 84 Q66 76 62 78" stroke="#4ade80" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.5"/>
        </svg>`
      };
    }

    if (isBroken) {
      return {
        label: 'Wilted (Sad)',
        caption: 'Streak broken — solve 1 problem to revive me!',
        progress: `Best was ${maxStreak}d · Restart today`,
        mood: 'sad',
        svg: `<svg viewBox="0 0 140 130" width="136" height="126" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="70" cy="114" rx="46" ry="8" fill="rgba(120,85,55,0.35)"/>
          <path d="M38 114 Q70 98 102 114 Z" fill="#4b3a32"/>
          <path d="M66 108 C65 92, 68 78, 76 66" stroke="#6b5344" stroke-width="8" fill="none" stroke-linecap="round"/>
          <path d="M72 78 C58 76, 48 84, 46 92" stroke="#6b5344" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M76 68 C88 68, 96 76, 98 86" stroke="#6b5344" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <ellipse cx="46" cy="95" rx="9" ry="5" fill="#9a6b3e" transform="rotate(28 46 95)" opacity="0.85"/>
          <ellipse cx="98" cy="89" rx="9" ry="5" fill="#8b5e3c" transform="rotate(-32 98 89)" opacity="0.85"/>
          <ellipse cx="79" cy="60" rx="14" ry="8" fill="#7c6a46" transform="rotate(14 79 60)"/>
          <ellipse cx="106" cy="106" rx="5" ry="2.6" fill="#9a6b3e" transform="rotate(18 106 106)" opacity="0.8"/>
          <circle cx="66" cy="86" r="1.6" fill="#2b1e16"/>
          <circle cx="72" cy="86" r="1.6" fill="#2b1e16"/>
          <path d="M66 93 Q69 89 72 93" stroke="#2b1e16" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          <path d="M64 89 Q63 93 65 94" stroke="#38bdf8" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        </svg>`
      };
    }

    if (currentStreak <= 6) {
      return {
        label: 'Sprout',
        caption: isWaitingToday ? 'Alive! Solve 1 today to keep growing.' : 'Seed sprouted — build your first week!',
        progress: `${currentStreak} / 7 days to Sapling`,
        mood: 'happy',
        svg: `<svg viewBox="0 0 140 130" width="136" height="126" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="70" cy="112" rx="46" ry="9" fill="rgba(120,85,55,0.45)"/>
          <path d="M36 112 Q70 94 104 112 Z" fill="#5c4033"/>
          <path d="M70 102 C70 88, 70 78, 70 68" stroke="#22c55e" stroke-width="5" fill="none" stroke-linecap="round"/>
          <ellipse cx="56" cy="68" rx="14" ry="8" fill="#4ade80" transform="rotate(-28 56 68)"/>
          <ellipse cx="84" cy="68" rx="14" ry="8" fill="#22c55e" transform="rotate(28 84 68)"/>
          <circle cx="67" cy="82" r="1.5" fill="#0f3d23"/>
          <circle cx="73" cy="82" r="1.5" fill="#0f3d23"/>
          <path d="M67 86 Q70 89 73 86" stroke="#0f3d23" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        </svg>`
      };
    }

    if (currentStreak <= 20) {
      return {
        label: 'Sapling',
        caption: isWaitingToday ? 'Still growing — solve 1 today!' : 'Growing steady week by week!',
        progress: `${currentStreak} / 21 days to Young Tree`,
        mood: 'happy',
        svg: `<svg viewBox="0 0 140 130" width="136" height="126" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="70" cy="114" rx="46" ry="8" fill="rgba(16,185,129,0.16)"/>
          <path d="M40 114 Q70 100 100 114 Z" fill="#5c4033"/>
          <path d="M66 108 L68 62 L72 62 L74 108 Z" fill="#7c5035"/>
          <circle cx="70" cy="54" r="18" fill="#16a34a"/>
          <circle cx="56" cy="60" r="12" fill="#22c55e"/>
          <circle cx="84" cy="60" r="12" fill="#22c55e"/>
          <circle cx="70" cy="46" r="12" fill="#4ade80"/>
          <circle cx="67" cy="82" r="1.4" fill="#2d1a10"/>
          <circle cx="73" cy="82" r="1.4" fill="#2d1a10"/>
          <path d="M67 86 Q70 89 73 86" stroke="#2d1a10" stroke-width="1.3" fill="none" stroke-linecap="round"/>
        </svg>`
      };
    }

    if (currentStreak <= 44) {
      return {
        label: 'Young Tree',
        caption: isWaitingToday ? 'Strong roots — check in today!' : 'Strong roots forming!',
        progress: `${currentStreak} / 45 days to Lush Tree`,
        mood: 'happy',
        svg: `<svg viewBox="0 0 140 130" width="136" height="126" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="70" cy="114" rx="48" ry="8" fill="rgba(16,185,129,0.22)"/>
          <path d="M36 114 Q70 100 104 114 Z" fill="#4b3629"/>
          <path d="M63 110 L66 56 L74 56 L77 110 Z" fill="#7c5035"/>
          <circle cx="70" cy="48" r="24" fill="#15803d"/>
          <circle cx="50" cy="58" r="16" fill="#16a34a"/>
          <circle cx="90" cy="58" r="16" fill="#16a34a"/>
          <circle cx="70" cy="36" r="16" fill="#22c55e"/>
          <circle cx="62" cy="42" r="9" fill="#4ade80" opacity="0.85"/>
          <circle cx="66" cy="84" r="1.5" fill="#2d1a10"/>
          <circle cx="74" cy="84" r="1.5" fill="#2d1a10"/>
          <path d="M66 89 Q70 93 74 89" stroke="#2d1a10" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        </svg>`
      };
    }

    if (currentStreak <= 89) {
      return {
        label: 'Lush Tree',
        caption: isWaitingToday ? 'Thriving! Keep your streak alive.' : 'Your consistency is thriving!',
        progress: `${currentStreak} / 90 days to Blossom Tree`,
        mood: 'happy',
        svg: `<svg viewBox="0 0 140 130" width="136" height="126" xmlns="http://www.w3.org/2000/svg">
          <circle cx="70" cy="48" r="42" fill="rgba(16,185,129,0.14)"/>
          <ellipse cx="70" cy="115" rx="50" ry="8" fill="rgba(16,185,129,0.28)"/>
          <path d="M34 115 Q70 100 106 115 Z" fill="#4b3629"/>
          <path d="M61 112 L65 54 L75 54 L79 112 Z" fill="#6f462c"/>
          <circle cx="70" cy="46" r="28" fill="#15803d"/>
          <circle cx="44" cy="56" r="19" fill="#16a34a"/>
          <circle cx="96" cy="56" r="19" fill="#16a34a"/>
          <circle cx="58" cy="30" r="16" fill="#22c55e"/>
          <circle cx="82" cy="30" r="16" fill="#22c55e"/>
          <circle cx="70" cy="38" r="18" fill="#34d399" opacity="0.85"/>
          <circle cx="52" cy="48" r="3.2" fill="#f59e0b"/>
          <circle cx="88" cy="44" r="3.2" fill="#f59e0b"/>
          <circle cx="72" cy="24" r="2.8" fill="#fbbf24"/>
          <circle cx="65" cy="84" r="1.6" fill="#2d1a10"/>
          <circle cx="75" cy="84" r="1.6" fill="#2d1a10"/>
          <path d="M65 89 Q70 94 75 89" stroke="#2d1a10" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        </svg>`
      };
    }

    return {
      label: 'Blossom Tree',
      caption: isWaitingToday ? 'Unstoppable — keep blooming!' : '90+ day full cycle mastery!',
      progress: `${currentStreak}d streak · Max stage unlocked`,
      mood: 'happy',
      svg: `<svg viewBox="0 0 140 130" width="136" height="126" xmlns="http://www.w3.org/2000/svg">
        <circle cx="70" cy="48" r="46" fill="rgba(251,191,36,0.14)"/>
        <ellipse cx="70" cy="115" rx="52" ry="8" fill="rgba(251,191,36,0.22)"/>
        <path d="M32 115 Q70 100 108 115 Z" fill="#4b3629"/>
        <path d="M60 112 L64 52 L76 52 L80 112 Z" fill="#6f462c"/>
        <circle cx="70" cy="44" r="30" fill="#15803d"/>
        <circle cx="42" cy="56" r="20" fill="#16a34a"/>
        <circle cx="98" cy="56" r="20" fill="#16a34a"/>
        <circle cx="56" cy="26" r="17" fill="#22c55e"/>
        <circle cx="84" cy="26" r="17" fill="#22c55e"/>
        <circle cx="70" cy="36" r="19" fill="#4ade80" opacity="0.8"/>
        <circle cx="46" cy="44" r="4" fill="#f472b6"/>
        <circle cx="92" cy="42" r="4" fill="#f472b6"/>
        <circle cx="64" cy="20" r="3.6" fill="#fbbf24"/>
        <circle cx="80" cy="24" r="3.6" fill="#f9a8d4"/>
        <circle cx="72" cy="42" r="3.2" fill="#fde68a"/>
        <circle cx="34" cy="34" r="2.2" fill="#fbbf24" opacity="0.85"/>
        <circle cx="106" cy="32" r="2.2" fill="#f472b6" opacity="0.85"/>
        <circle cx="65" cy="84" r="1.7" fill="#2d1a10"/>
        <circle cx="75" cy="84" r="1.7" fill="#2d1a10"/>
        <path d="M65 89 Q70 94 75 89" stroke="#2d1a10" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      </svg>`
    };
  }

  // --- DAILY ACTIVITY HEATMAP & STREAK TRACKER ---
  function renderActivityHeatmap() {
    const gridEl = document.getElementById('dashboard-heatmap-grid');
    const visibleDashGridEl = document.getElementById('dash-visible-heatmap-grid');
    const analyticsGridEl = document.getElementById('analytics-heatmap-grid');
    const treeSvgEl = document.getElementById('dash-streak-tree-svg');
    if (!gridEl && !visibleDashGridEl && !analyticsGridEl && !treeSvgEl) return;

    // Build date activity map from OVERALL union + global repo fallback so earlier solves always appear
    const repoStates = (typeof window !== 'undefined' && window.LearnerRepository && typeof window.LearnerRepository.getUserStates === 'function')
      ? (window.LearnerRepository.getUserStates() || {})
      : {};
    const activeStates = getStates();
    const mergedFallback = { ...repoStates, ...activeStates };
    const overallStates = (typeof window !== 'undefined' && window.RoadmapEngine && typeof window.RoadmapEngine.getOverallUserStates === 'function')
      ? window.RoadmapEngine.getOverallUserStates(mergedFallback)
      : mergedFallback;
    const activityMap = {};
    const addActivity = (dateVal, weight = 1) => {
      const dStr = toLocalDateKey(dateVal);
      if (dStr) activityMap[dStr] = (activityMap[dStr] || 0) + weight;
    };

    Object.values(overallStates || {}).forEach(st => {
      if (!st || typeof st !== 'object') return;
      // Exclude unsolved problems so heatmap, streak, and tree drop immediately on unsolve
      if (!st.solved && !st.lastReviewed) return;
      const seenProblemDates = new Set();
      let hadTimestamp = false;
      if (Array.isArray(st.history)) {
        st.history.forEach(h => {
          if (!h) return;
          const dStr = toLocalDateKey(h.date || h.reviewedAt || h.timestamp || h.createdAt || h.at);
          if (dStr) {
            hadTimestamp = true;
            seenProblemDates.add(dStr);
            activityMap[dStr] = (activityMap[dStr] || 0) + 1;
          }
        });
      }
      // Always check lastReviewed/solvedDate/completedAt too (skip_revision & Day-Complete don't push to history)
      [st.lastReviewed, st.solvedDate, st.completedAt].forEach(val => {
        const dStr = toLocalDateKey(val);
        if (dStr && !seenProblemDates.has(dStr)) {
          hadTimestamp = true;
          seenProblemDates.add(dStr);
          activityMap[dStr] = (activityMap[dStr] || 0) + 1;
        }
      });
      if (!hadTimestamp && st.solved && st.updatedAt) {
        addActivity(st.updatedAt, 1);
      }
    });

    getTestHistory().forEach(test => {
      if (test) addActivity(test.date || test.completedAt, 5);
    });

    const mockHistory = (typeof window !== 'undefined' && window.LearnerRepository && typeof window.LearnerRepository.getMockHistory === 'function')
      ? (window.LearnerRepository.getMockHistory() || [])
      : [];
    mockHistory.forEach(m => {
      if (m) addActivity(m.completedAt || m.date || m.startedAt, 2);
    });

    const todayDate = new Date();
    todayDate.setHours(0, 0, 0, 0);
    const todayYear = todayDate.getFullYear();
    const todayStr = formatLocalYMD(todayDate);
    const yest = new Date(todayDate);
    yest.setDate(yest.getDate() - 1);
    const yesterdayStr = formatLocalYMD(yest);

    // Populate year filter dropdown dynamically (Last 12 Months + all years with activity + current year)
    const yearsSet = new Set([todayYear]);
    Object.keys(activityMap).forEach(k => {
      const y = Number(String(k).slice(0, 4));
      if (Number.isInteger(y) && y >= 2020 && y <= todayYear + 1) yearsSet.add(y);
    });
    const sortedYears = [...yearsSet].sort((a, b) => b - a);
    if (currentHeatmapYear !== 'rolling' && !yearsSet.has(Number(currentHeatmapYear))) {
      currentHeatmapYear = 'rolling';
    }
    const yearFilterEl = document.getElementById('dash-heatmap-year-filter');
    if (yearFilterEl) {
      const optsHtml = ['<option value="rolling">Last 12 Months</option>']
        .concat(sortedYears.map(y => `<option value="${y}">${y}</option>`))
        .join('');
      if (yearFilterEl.innerHTML !== optsHtml) yearFilterEl.innerHTML = optsHtml;
      yearFilterEl.value = currentHeatmapYear;
      if (!yearFilterEl.dataset.bound && typeof yearFilterEl.addEventListener === 'function') {
        yearFilterEl.dataset.bound = 'true';
        yearFilterEl.addEventListener('change', (e) => {
          currentHeatmapYear = (e && e.target && e.target.value) || 'rolling';
          renderActivityHeatmap();
        });
      }
    }

    // Always compute live streak & maxStreak from ALL-TIME activity up to today (independent of year filter)
    const allActiveDates = Object.keys(activityMap).filter(d => activityMap[d] > 0).sort();
    let maxStreak = 0;
    let runStreak = 0;
    let prevDateObj = null;
    allActiveDates.forEach(dStr => {
      const [yy, mm, dd] = dStr.split('-').map(Number);
      const curObj = new Date(yy, mm - 1, dd);
      if (curObj > todayDate) return;
      if (prevDateObj) {
        const diffDays = Math.round((curObj - prevDateObj) / 86400000);
        runStreak = diffDays === 1 ? runStreak + 1 : 1;
      } else {
        runStreak = 1;
      }
      if (runStreak > maxStreak) maxStreak = runStreak;
      prevDateObj = curObj;
    });
    const solvedToday = (activityMap[todayStr] || 0) > 0;
    let currentStreak = 0;
    const probe = new Date(todayDate);
    if (!solvedToday) probe.setDate(probe.getDate() - 1);
    while ((activityMap[formatLocalYMD(probe)] || 0) > 0) {
      currentStreak++;
      probe.setDate(probe.getDate() - 1);
    }

    const buildLevelClass = (count) => {
      if (count >= 5) return 'level-4';
      if (count >= 3) return 'level-3';
      if (count >= 2) return 'level-2';
      if (count >= 1) return 'level-1';
      return '';
    };

    // Build visible monthly blocks for either rolling 12 months OR selected calendar year
    const monthStarts = [];
    if (currentHeatmapYear === 'rolling') {
      for (let mOffset = 11; mOffset >= 0; mOffset--) {
        monthStarts.push(new Date(todayDate.getFullYear(), todayDate.getMonth() - mOffset, 1));
      }
    } else {
      const selYear = Number(currentHeatmapYear);
      for (let m = 0; m < 12; m++) {
        monthStarts.push(new Date(selYear, m, 1));
      }
    }

    const monthlyFragment = document.createDocumentFragment();
    const flatHeatmapFragment = document.createDocumentFragment();
    let activeDaysCount = 0;
    let prevLabelYear = null;

    monthStarts.forEach(mStart => {
      const mYear = mStart.getFullYear();
      const daysInMonth = new Date(mYear, mStart.getMonth() + 1, 0).getDate();
      const firstWeekday = mStart.getDay();

      const block = document.createElement('div');
      block.className = 'heatmap-month-block';
      const labelEl = document.createElement('div');
      labelEl.className = 'heatmap-month-label';
      const shortName = MONTH_NAMES_SHORT[mStart.getMonth()];
      // In rolling mode, show short year suffix (e.g. "Jan '27") whenever the year rolls over
      labelEl.textContent = (currentHeatmapYear === 'rolling' && prevLabelYear !== null && mYear !== prevLabelYear)
        ? `${shortName} '${String(mYear).slice(-2)}`
        : shortName;
      prevLabelYear = mYear;

      const mGrid = document.createElement('div');
      mGrid.className = 'heatmap-month-grid';

      for (let s = 0; s < firstWeekday; s++) {
        const sp = document.createElement('div');
        sp.className = 'heatmap-cell-spacer';
        mGrid.appendChild(sp);
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const cur = new Date(mYear, mStart.getMonth(), day);
        if (cur > todayDate && (currentHeatmapYear === 'rolling' || mYear === todayYear)) break;
        const curStr = formatLocalYMD(cur);
        const count = activityMap[curStr] || 0;
        if (count > 0) activeDaysCount++;

        const levelClass = buildLevelClass(count);
        const cell = document.createElement('div');
        cell.className = `heatmap-cell ${levelClass}`.trim();
        cell.title = `${count} revision/practice actions on ${cur.toDateString()}`;
        mGrid.appendChild(cell);

        const flatCell = document.createElement('div');
        flatCell.className = cell.className;
        flatCell.title = cell.title;
        flatHeatmapFragment.appendChild(flatCell);
      }

      block.appendChild(labelEl);
      block.appendChild(mGrid);
      monthlyFragment.appendChild(block);
    });

    const summaryEl = document.getElementById('dash-heatmap-summary');
    if (summaryEl) {
      summaryEl.textContent = currentHeatmapYear === 'rolling'
        ? 'Last 12 months of practice & reviews'
        : `Calendar year ${currentHeatmapYear} (Jan – Dec)`;
    }

    if (visibleDashGridEl) {
      visibleDashGridEl.innerHTML = '';
      visibleDashGridEl.appendChild(monthlyFragment);
      const wrap = visibleDashGridEl.closest('.heatmap-scroll-wrap');
      if (wrap) wrap.scrollLeft = wrap.scrollWidth;
    }
    if (analyticsGridEl) {
      analyticsGridEl.innerHTML = '';
      analyticsGridEl.appendChild(flatHeatmapFragment.cloneNode(true));
    }
    if (gridEl) {
      gridEl.innerHTML = '';
      gridEl.appendChild(flatHeatmapFragment);
    }

    const curStreakEl = document.getElementById('streak-current-count');
    const maxStreakEl = document.getElementById('streak-max-count');
    if (curStreakEl) curStreakEl.textContent = currentStreak;
    if (maxStreakEl) maxStreakEl.textContent = maxStreak;

    const dashStreakPill = document.getElementById('dash-streak-pill');
    const dashMaxPill = document.getElementById('dash-max-streak-pill');
    const dashDaysPill = document.getElementById('dash-active-days-pill');
    if (dashStreakPill) dashStreakPill.textContent = `${currentStreak}d streak`;
    if (dashMaxPill) dashMaxPill.textContent = `Best: ${maxStreak}d`;
    if (dashDaysPill) dashDaysPill.textContent = `${activeDaysCount} active day${activeDaysCount === 1 ? '' : 's'}`;

    const headerStreakCount = document.getElementById('header-streak-count');
    const headerStreakPill = document.getElementById('header-streak-pill');
    if (headerStreakCount) headerStreakCount.textContent = `${currentStreak}d`;
    if (headerStreakPill) {
      headerStreakPill.style.color = currentStreak > 0 ? '#fbbf24' : '#94a3b8';
      headerStreakPill.style.borderColor = currentStreak > 0 ? 'rgba(245,158,11,0.38)' : 'rgba(148,163,184,0.28)';
      headerStreakPill.style.background = currentStreak > 0 ? 'rgba(245,158,11,0.12)' : 'rgba(148,163,184,0.08)';
      headerStreakPill.title = currentStreak > 0
        ? `${currentStreak}-day streak (Best: ${maxStreak}d) — click to view consistency & tree`
        : `No active streak (Best: ${maxStreak}d) — click to view consistency & tree`;
    }

    const treeData = buildStreakTreeSVG(currentStreak, maxStreak, solvedToday);
    const treeCard = document.getElementById('dash-streak-tree-card');
    const treeLabel = document.getElementById('dash-tree-stage-label');
    const treeCaption = document.getElementById('dash-tree-caption');
    const treeProgress = document.getElementById('dash-tree-progress');
    if (treeSvgEl) treeSvgEl.innerHTML = treeData.svg;
    if (treeLabel) treeLabel.textContent = treeData.label;
    if (treeCaption) treeCaption.textContent = treeData.caption;
    if (treeProgress) treeProgress.textContent = treeData.progress;
    if (treeCard) treeCard.dataset.mood = treeData.mood;

    // Permanent Mini-Forest: 1 tree per 50 unique solved problems (never wilts when streak breaks)
    const uniqueSolvedTotal = Object.values(overallStates || {}).filter(
      st => st && (st.lastReviewed || st.solved) && st.lastRating !== 'failed'
    ).length;
    const plantedTrees = Math.floor(uniqueSolvedTotal / PROBLEMS_PER_FOREST_TREE);
    const treeRemainder = uniqueSolvedTotal % PROBLEMS_PER_FOREST_TREE;
    const forestPct = Math.round((treeRemainder / PROBLEMS_PER_FOREST_TREE) * 100);
    const forestCountEl = document.getElementById('dash-forest-count');
    const forestIconsEl = document.getElementById('dash-forest-icons');
    const forestBarFillEl = document.getElementById('dash-forest-bar-fill');
    const forestSubEl = document.getElementById('dash-forest-sub');
    if (forestCountEl) forestCountEl.textContent = `${plantedTrees} ${plantedTrees === 1 ? 'tree' : 'trees'}`;
    if (forestIconsEl) {
      if (plantedTrees === 0) {
        forestIconsEl.innerHTML = `<span style="font-size:10.5px; color:#64748b;">Plant your first tree at 50 solved</span>`;
      } else {
        const shown = Math.min(plantedTrees, 10);
        let html = '';
        for (let t = 0; t < shown; t++) html += buildMiniForestTreeSVG(t);
        if (plantedTrees > 10) html += `<span style="font-size:10.5px; color:#34d399; font-weight:700;">+${plantedTrees - 10}</span>`;
        forestIconsEl.innerHTML = html;
      }
    }
    if (forestBarFillEl) forestBarFillEl.style.width = `${forestPct}%`;
    if (forestSubEl) forestSubEl.textContent = `${treeRemainder} / ${PROBLEMS_PER_FOREST_TREE} solved to Tree #${plantedTrees + 1}`;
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

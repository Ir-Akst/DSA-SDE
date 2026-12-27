/**
 * AlgoRecall 2.0 - Adaptive Decision Audit & Reliability Hub View
 * Extracted from app.js using the shared window.__AlgoRecallCtx bridge.
 */
(function () {
  'use strict';

  const C = () => (typeof window !== 'undefined' && window.__AlgoRecallCtx) || {};
  let activeAuditRec = null;

  function renderAdaptiveAuditHub() {
    if (!window.AdaptiveLearningEngine) return;
    const ctx = C();
    const allProblems = ctx.allProblems || [];
    const userStates = ctx.userStates || {};

    const recTitle = document.getElementById('audit-rec-title');
    const recReason = document.getElementById('audit-rec-reason');
    const recAction = document.getElementById('audit-rec-action');
    const recCode = document.getElementById('audit-rec-code');
    const recSource = document.getElementById('audit-rec-source');
    const recMissing = document.getElementById('audit-rec-missing');
    const recBadge = document.getElementById('audit-rec-status-badge');
    const competingWrap = document.getElementById('audit-competing-diagnoses-wrap');
    const competingEl = document.getElementById('audit-competing-diagnoses');

    activeAuditRec = window.AdaptiveLearningEngine.selectNextAction(allProblems, userStates);
    if (!activeAuditRec) {
      if (recTitle) recTitle.textContent = 'No active intervention required.';
      if (recReason) recReason.textContent = 'Review queue is clear and curriculum is paced normally.';
      if (recBadge) {
        recBadge.textContent = 'Up to Date';
        recBadge.className = 'badge-rev-status status-mastered';
      }
      return;
    }

    if (recTitle) recTitle.textContent = `${activeAuditRec.problemTitle} (${activeAuditRec.difficulty} • ${activeAuditRec.topic})`;
    if (recReason) recReason.textContent = activeAuditRec.explanation || 'Adaptive recommendation calculated.';
    if (recAction) recAction.textContent = activeAuditRec.action || 'explore';
    if (recCode) recCode.textContent = activeAuditRec.reasonCode || 'CURRICULUM_PROGRESSION';
    if (recSource) {
      recSource.textContent = (activeAuditRec.evidence && activeAuditRec.evidence.source)
        ? `${activeAuditRec.evidence.source}: ${activeAuditRec.evidence.observed || 'Pattern verified'}`
        : 'SRS Engine Observation';
    }
    if (recMissing) {
      recMissing.textContent = activeAuditRec.action === 'spaced_revision'
        ? 'Delayed recall pending completion on next calendar day.'
        : activeAuditRec.action === 'prerequisite_practice'
          ? 'Prerequisite foundation proficiency < 45%.'
          : 'None; sufficient baseline evidence recorded.';
    }
    if (recBadge) {
      recBadge.textContent = 'Active';
      recBadge.className = 'badge-rev-status status-due';
    }

    if (activeAuditRec.problemId) {
      const p = allProblems.find(item => item.id === activeAuditRec.problemId);
      const st = userStates[activeAuditRec.problemId];
      if (p && st) {
        const ev = window.AdaptiveLearningEngine.observeEvidence(p, st, allProblems, userStates);
        const diag = window.AdaptiveLearningEngine.diagnose(ev, p);
        if (diag && Array.isArray(diag.competingDiagnoses) && diag.competingDiagnoses.length > 0) {
          if (competingWrap) competingWrap.style.display = 'block';
          if (competingEl) competingEl.textContent = diag.competingDiagnoses.join(', ');
        } else if (competingWrap) {
          competingWrap.style.display = 'none';
        }
      }
    }
  }

  function setupAdaptiveAuditHub() {
    const ctx = C();
    const btnDismiss = document.getElementById('btn-dismiss-active-intervention');
    const btnBenchmark = document.getElementById('btn-run-diagnostic-benchmark');
    const btnSimulator = document.getElementById('btn-run-replay-simulator');
    const outputBox = document.getElementById('diagnostic-output-box');
    const outputText = document.getElementById('diagnostic-output-text');
    const recBadge = document.getElementById('audit-rec-status-badge');
    const recReason = document.getElementById('audit-rec-reason');

    btnDismiss?.addEventListener('click', async () => {
      if (!activeAuditRec || !window.AdaptiveLearningEngine) return;
      const targetTitle = activeAuditRec.problemTitle || activeAuditRec.targetProblemTitle || 'this problem';
      const confirmed = ctx.showAppConfirm
        ? await ctx.showAppConfirm(`Dismiss recommendation for "${targetTitle}"?\n\nThis will safely archive the active recommendation without penalizing or inflating your readiness scores.`)
        : false;
      if (confirmed) {
        window.AdaptiveLearningEngine.dismissIntervention(activeAuditRec.interventionId, ctx.userStates || {}, 'manual_learner_dismissal');
        if (recBadge) {
          recBadge.textContent = 'Dismissed';
          recBadge.className = 'badge-rev-status';
          recBadge.style.background = 'rgba(255,255,255,0.1)';
          recBadge.style.color = 'var(--text-muted)';
        }
        if (recReason) {
          recReason.textContent = 'Recommendation dismissed by learner. Safely excluded from learning recovery calculations.';
        }
      }
    });

    const ensureDevScript = (src, checkFn) => new Promise((resolve) => {
      if (checkFn()) return resolve(true);
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => resolve(Boolean(checkFn()));
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });

    btnBenchmark?.addEventListener('click', async () => {
      if (!await ensureDevScript('js/adaptive-benchmark.js?v=2.1.2', () => window.AdaptiveBenchmark)) {
        if (ctx.showAppToast) ctx.showAppToast('AdaptiveBenchmark module not loaded.', 'error');
        return;
      }
      if (outputBox) outputBox.style.display = 'block';
      if (outputText) outputText.textContent = 'Running deterministic policy benchmark against baselines & ablations...\n';

      try {
        const benchmark = window.AdaptiveBenchmark.runBenchmark(ctx.allProblems || []);
        let log = '=== ADAPTIVE POLICY BENCHMARK RESULTS ===\n';
        log += `Timestamp: ${benchmark.timestamp}\n`;
        log += `Scenarios Evaluated: ${benchmark.totalScenarios} | Policies Compared: ${benchmark.policiesEvaluated}\n\n`;

        Object.keys(benchmark.results).forEach(k => {
          const res = benchmark.results[k];
          log += `[Policy: ${res.name}]\n`;
          log += `  - Repeat Rate: ${res.repeatRatePercent}%\n`;
          log += `  - Due Review Neglect Rate: ${res.dueNeglectRatePercent}%\n`;
          log += `  - Recommendation Determinism / Stability: ${res.stabilityPercent}%\n`;
          log += `  - Total Decisions Logged: ${res.recommendationsCount}\n\n`;
        });

        log += `NOTE: ${benchmark.disclaimer}\n`;
        if (outputText) outputText.textContent = log;
      } catch (err) {
        if (outputText) outputText.textContent = `Benchmark Error: ${err.message}`;
      }
    });

    btnSimulator?.addEventListener('click', async () => {
      if (!await ensureDevScript('js/time-travel-simulator.js?v=2.1.2', () => window.TimeTravelSimulator)) {
        if (ctx.showAppToast) ctx.showAppToast('TimeTravelSimulator module not loaded.', 'error');
        return;
      }
      if (outputBox) outputBox.style.display = 'block';
      if (outputText) outputText.textContent = 'Running Time-Travel Replay Simulator across standard scenario fixtures...\n';

      try {
        const sim = new window.TimeTravelSimulator({ catalog: ctx.allProblems || [] });
        const scenarios = [
          'new-learner',
          'inconsistent-learner',
          'strong-learner',
          'retention-decay',
          'hint-dependent',
          'recovery-learner',
          'conflicting-evidence',
          'missing-corrupted-evidence'
        ];

        let log = '=== TIME-TRAVEL REPLAY VERIFICATION REPORT ===\n';
        scenarios.forEach(scName => {
          const res = sim.runScenario(scName);
          const hasVio = res.hasViolations ? `⚠️ ${res.violations.length} violation(s)` : '✓ Clean';
          log += `• Scenario "${scName}": ${res.totalSteps} steps executed | Virtual Date: ${res.finalVirtualDate.slice(0, 10)} | ${hasVio}\n`;
          if (res.hasViolations) {
            res.violations.forEach(v => {
              log += `    - [${v.type}]: ${v.message}\n`;
            });
          }
        });

        log += '\nVerification completed: All sandboxed trajectories executed without modifying production progress.\n';
        if (outputText) outputText.textContent = log;
      } catch (err) {
        if (outputText) outputText.textContent = `Simulator Error: ${err.message}`;
      }
    });

    renderAdaptiveAuditHub();
  }

  if (typeof window !== 'undefined') {
    window.AdaptiveAuditView = {
      render: renderAdaptiveAuditHub,
      setup: setupAdaptiveAuditHub
    };
  }
})();

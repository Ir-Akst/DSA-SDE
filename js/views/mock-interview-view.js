/**
 * AlgoRecall 2.0 - Mock Interview Simulator View & Runner
 * Extracted from app.js for modular loading and lower startup parse cost.
 */
(function () {
  'use strict';

  const C = () => (typeof window !== "undefined" && window.__AlgoRecallCtx) || {};
  const getProblems = () => C().allProblems || [];
  const getStates = () => C().userStates || {};
  const capitalize = (str) => (C().capitalize ? C().capitalize(str) : String(str || ""));
  const saveUserStates = () => C().saveUserStates && C().saveUserStates();
  const updateGamificationHeader = () => C().updateGamificationHeader && C().updateGamificationHeader();

  // --- VIEW 10: REALISTIC MOCK INTERVIEW SIMULATOR ---
  let activeMockSession = null;
  let mockTimerInterval = null;
  let currentMockHistoryFilter = 'all';

  function updateMockConfigPreview() {
    const trackSelect = document.getElementById('mock-config-track');
    const durSelect = document.getElementById('mock-config-duration');
    const customDurInput = document.getElementById('mock-config-custom-duration');
    const diffSelect = document.getElementById('mock-config-difficulty');
    const countSelect = document.getElementById('mock-config-count');
    const topicSelect = document.getElementById('mock-config-topic');
    const previewEl = document.getElementById('mock-config-preview-text');

    if (!previewEl) return;

    const trackId = trackSelect?.value || 'faang_standard';
    const track = (window.MockEngine && window.MockEngine.TRACKS[trackId]) || { title: 'FAANG Standard', defaultDuration: 45 };
    
    let duration = durSelect?.value === 'custom' 
      ? parseInt(customDurInput?.value || '45', 10) 
      : parseInt(durSelect?.value || '45', 10);
    if (isNaN(duration) || duration < 5) duration = 45;

    const count = parseInt(countSelect?.value || '2', 10);
    const diff = diffSelect?.value || 'Mixed';
    const topic = topicSelect?.value === 'all' ? 'All Topics' : (topicSelect?.value || 'All Topics');

    previewEl.textContent = `${duration} Minutes • ${track.title || trackId} • ${count} Questions (${diff}) • ${topic}`;
  }

  function renderMockInterviewView() {
    // 1. Populate Topics
    const topicSelect = document.getElementById('mock-config-topic');
    if (topicSelect && topicSelect.children.length <= 1) {
      const canonicalTopics = (window.MockEngine && window.MockEngine.CANONICAL_TOPICS) || [];
      const catalogTopics = Array.from(new Set(getProblems().map(p => SRSEngine.canonicalizeTopic(p.topic)))).sort();
      const combined = Array.from(new Set([...canonicalTopics, ...catalogTopics])).sort();
      
      topicSelect.innerHTML = '<option value="all">All Topics (Comprehensive Pool)</option>';
      combined.forEach(t => {
        const opt = document.createElement('option');
        opt.value = t;
        opt.textContent = t;
        topicSelect.appendChild(opt);
      });
    }

    // 2. Update Stats Summary Grid
    if (window.MockEngine) {
      const stats = MockEngine.getMockStats();
      const elTotal = document.getElementById('mock-stat-total');
      const elCompleted = document.getElementById('mock-stat-completed');
      const elAbandoned = document.getElementById('mock-stat-abandoned');
      const elAvg = document.getElementById('mock-stat-avg-score');

      if (elTotal) elTotal.textContent = stats.totalSessions;
      if (elCompleted) elCompleted.textContent = stats.completedCount;
      if (elAbandoned) elAbandoned.textContent = stats.abandonedCount;
      if (elAvg) elAvg.textContent = stats.completedCount > 0 ? `${stats.averageScore}%` : '-%';
    }

    // 3. Check and update Active Session Resume Card
    const resumeCard = document.getElementById('mock-active-resume-card');
    const active = window.MockEngine ? MockEngine.getActiveSession() : null;
    if (resumeCard) {
      if (active && !active.isExpired) {
        resumeCard.style.display = 'flex';
        const titleEl = document.getElementById('mock-resume-track-title');
        const timeEl = document.getElementById('mock-resume-time-left');
        const countEl = document.getElementById('mock-resume-q-count');

        if (titleEl) titleEl.textContent = active.trackTitle || 'Active Mock Round';
        if (countEl) countEl.textContent = `${active.problems.length} Questions`;
        if (timeEl) {
          const mins = Math.floor(active.remainingSeconds / 60);
          const secs = active.remainingSeconds % 60;
          timeEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        }
      } else {
        resumeCard.style.display = 'none';
      }
    }

    // 4. Track Preset Cards Interactions
    document.querySelectorAll('[data-mock-track-preset]').forEach(card => {
      if (!card.dataset.bound) {
        card.dataset.bound = 'true';
        card.addEventListener('click', () => {
          document.querySelectorAll('[data-mock-track-preset]').forEach(c => c.classList.remove('active'));
          card.classList.add('active');
          const presetId = card.getAttribute('data-mock-track-preset');

          const trackSelect = document.getElementById('mock-config-track');
          const durSelect = document.getElementById('mock-config-duration');
          const countSelect = document.getElementById('mock-config-count');
          const diffSelect = document.getElementById('mock-config-difficulty');

          if (trackSelect) trackSelect.value = presetId;

          if (presetId === 'faang_standard') {
            if (durSelect) durSelect.value = '45';
            if (countSelect) countSelect.value = '2';
            if (diffSelect) diffSelect.value = 'Mixed';
          } else if (presetId === 'blind_sprint') {
            if (durSelect) durSelect.value = '45';
            if (countSelect) countSelect.value = '2';
            if (diffSelect) diffSelect.value = 'Mixed';
          } else if (presetId === 'full_interview') {
            if (durSelect) durSelect.value = '60';
            if (countSelect) countSelect.value = '3';
            if (diffSelect) diffSelect.value = 'Mixed';
          } else if (presetId === 'custom') {
            if (durSelect) durSelect.value = 'custom';
            document.getElementById('mock-config-custom-duration').style.display = 'block';
          }

          if (durSelect && durSelect.value !== 'custom') {
            const customInput = document.getElementById('mock-config-custom-duration');
            if (customInput) customInput.style.display = 'none';
          }

          updateMockConfigPreview();
        });
      }
    });

    // 5. Config Controls Change Listeners
    ['mock-config-track', 'mock-config-duration', 'mock-config-custom-duration', 'mock-config-difficulty', 'mock-config-count', 'mock-config-hints', 'mock-config-topic'].forEach(id => {
      const el = document.getElementById(id);
      if (el && !el.dataset.bound) {
        el.dataset.bound = 'true';
        el.addEventListener('change', () => {
          if (id === 'mock-config-duration') {
            const customInput = document.getElementById('mock-config-custom-duration');
            if (customInput) customInput.style.display = el.value === 'custom' ? 'block' : 'none';
          }
          updateMockConfigPreview();
        });
        if (id === 'mock-config-custom-duration') {
          el.addEventListener('input', updateMockConfigPreview);
        }
      }
    });

    updateMockConfigPreview();

    // 6. History Table & Filters
    renderMockHistoryTable();

    // 7. Wire Resume and Abandon Banner Actions
    const btnResumeActive = document.getElementById('btn-resume-active-mock');
    if (btnResumeActive && !btnResumeActive.dataset.bound) {
      btnResumeActive.dataset.bound = 'true';
      btnResumeActive.addEventListener('click', () => {
        const activeSess = window.MockEngine ? MockEngine.getActiveSession() : null;
        if (activeSess && !activeSess.isExpired) {
          startActiveMockSession(activeSess);
        } else {
          alert('No active mock session found or session has expired.');
          renderMockInterviewView();
        }
      });
    }

    const btnAbandonActive = document.getElementById('btn-abandon-active-mock');
    if (btnAbandonActive && !btnAbandonActive.dataset.bound) {
      btnAbandonActive.dataset.bound = 'true';
      btnAbandonActive.addEventListener('click', () => {
        if (confirm('Are you sure you want to abandon the current mock session? It will be logged as abandoned.')) {
          abandonMockInterview();
        }
      });
    }

    // 8. Start Mock Button
    const startBtn = document.getElementById('btn-start-mock-interview');
    if (startBtn && !startBtn.dataset.bound) {
      startBtn.dataset.bound = 'true';
      startBtn.addEventListener('click', () => {
        if (!window.MockEngine) return;

        const activeSess = MockEngine.getActiveSession();
        if (activeSess && !activeSess.isExpired) {
          if (!confirm('You already have an active mock interview in progress. Abandon it and start a new round?')) {
            return;
          }
        }

        const trackId = document.getElementById('mock-config-track')?.value || 'faang_standard';
        const durSelect = document.getElementById('mock-config-duration');
        let duration = durSelect?.value === 'custom' 
          ? parseInt(document.getElementById('mock-config-custom-duration')?.value || '45', 10) 
          : parseInt(durSelect?.value || '45', 10);
        if (isNaN(duration) || duration < 5) duration = 45;

        const hints = document.getElementById('mock-config-hints')?.value || 'penalty';
        const topic = document.getElementById('mock-config-topic')?.value || 'all';
        const diff = document.getElementById('mock-config-difficulty')?.value || 'Mixed';
        const count = parseInt(document.getElementById('mock-config-count')?.value || '2', 10);

        const session = MockEngine.createSession(getProblems(), getStates(), {
          trackId: trackId,
          durationMinutes: duration,
          hintPolicy: hints,
          topicFilter: topic,
          difficulty: diff,
          questionsCount: count
        });

        startActiveMockSession(session);
      });
    }

    // 9. Report Modal Done/Close
    const btnCloseReport = document.getElementById('btn-close-mock-report');
    if (btnCloseReport && !btnCloseReport.dataset.bound) {
      btnCloseReport.dataset.bound = 'true';
      btnCloseReport.addEventListener('click', () => {
        document.getElementById('mock-report-modal')?.classList.remove('open');
      });
    }

    const btnReportDone = document.getElementById('btn-mock-report-done');
    if (btnReportDone && !btnReportDone.dataset.bound) {
      btnReportDone.dataset.bound = 'true';
      btnReportDone.addEventListener('click', () => {
        document.getElementById('mock-report-modal')?.classList.remove('open');
        renderMockInterviewView();
      });
    }
  }

  function renderMockHistoryTable() {
    const tbody = document.getElementById('mock-history-tbody');
    if (!tbody) return;

    let history = window.MockEngine ? MockEngine.getMockHistory() : [];
    
    // Wire filter tabs
    document.querySelectorAll('#mock-history-filter-tabs button').forEach(tab => {
      if (!tab.dataset.bound) {
        tab.dataset.bound = 'true';
        tab.addEventListener('click', () => {
          document.querySelectorAll('#mock-history-filter-tabs button').forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          currentMockHistoryFilter = tab.getAttribute('data-mock-history-filter') || 'all';
          renderMockHistoryTable();
        });
      }
    });

    if (currentMockHistoryFilter === 'completed') {
      history = history.filter(h => h.status !== 'abandoned');
    } else if (currentMockHistoryFilter === 'abandoned') {
      history = history.filter(h => h.status === 'abandoned');
    }

    if (history.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:24px; color:var(--text-dim); font-size:13px;">No matching mock interview rounds found. Start your technical round above!</td></tr>';
      return;
    }

    tbody.innerHTML = history.slice().reverse().map(m => {
      const isAbandoned = m.status === 'abandoned';
      const scoreColor = isAbandoned ? '#94a3b8' : (m.overallPercentage >= 75 ? '#10b981' : (m.overallPercentage >= 60 ? '#38bdf8' : '#f59e0b'));
      const statusBadge = isAbandoned 
        ? '<span class="badge" style="background:rgba(244,63,94,0.15); color:#f87171; border:1px solid rgba(244,63,94,0.3);">Abandoned</span>' 
        : '<span class="badge" style="background:rgba(16,185,129,0.15); color:#34d399; border:1px solid rgba(16,185,129,0.3);">Completed</span>';

      return `
        <tr>
          <td><strong style="color:var(--text-main); font-size:12.5px;">${new Date(m.completedAt || Date.now()).toLocaleDateString()}</strong></td>
          <td><span class="badge badge-srs-upcoming" style="font-size:11px;">${m.trackTitle || 'Mock Session'}</span></td>
          <td>${m.actualMinutes || m.durationMinutes}m / ${m.durationMinutes}m</td>
          <td><strong style="font-size:14px; color:${scoreColor};">${isAbandoned ? '0%' : (m.overallPercentage || 0) + '%'}</strong></td>
          <td><span class="badge ${m.overallPercentage >= 75 ? 'badge-easy' : (m.overallPercentage >= 60 ? 'badge-medium' : 'badge-hard')}">${m.grade}</span></td>
          <td>${statusBadge}</td>
          <td style="text-align:right;">
            <button type="button" class="btn btn-secondary btn-xs btn-review-mock-record" data-session-id="${m.sessionId}" style="padding:4px 8px;">
              <i class="fa-solid fa-file-lines"></i> Review
            </button>
          </td>
        </tr>
      `;
    }).join('');

    // Wire Review buttons
    tbody.querySelectorAll('.btn-review-mock-record').forEach(btn => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.sessionId;
        const allMocks = window.MockEngine ? MockEngine.getMockHistory() : [];
        const match = allMocks.find(h => h.sessionId === sid);
        if (match) {
          showMockReport(match);
        }
      });
    });
  }

  function startActiveMockSession(session) {
    if (!session) return;
    activeMockSession = session;

    const cockpit = document.getElementById('mock-interview-cockpit');
    if (cockpit) {
      cockpit.style.display = 'flex';
      cockpit.classList.add('open');
    }

    const titleEl = document.getElementById('mock-cockpit-title');
    if (titleEl) {
      titleEl.innerHTML = `<i class="fa-solid fa-stopwatch-20" style="color:#f43f5e;"></i> ${session.trackTitle || 'Mock Interview'}`;
    }

    renderActiveMockQuestion();

    if (mockTimerInterval) clearInterval(mockTimerInterval);
    updateMockTimer();
    mockTimerInterval = setInterval(() => {
      updateMockTimer();
      const now = Date.now();
      const remaining = Math.max(0, Math.floor((activeMockSession.targetEndTime - now) / 1000));
      if (remaining <= 0) {
        clearInterval(mockTimerInterval);
        alert('⏱️ Mock interview time is up! Submitting evaluation.');
        finishMockInterview();
      }
    }, 1000);
  }

  function updateMockTimer() {
    if (!activeMockSession) return;
    const now = Date.now();
    const remainingSeconds = Math.max(0, Math.floor((activeMockSession.targetEndTime - now) / 1000));
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    const timerEl = document.getElementById('mock-cockpit-timer');
    if (timerEl) {
      timerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      timerEl.classList.toggle('danger', remainingSeconds <= 300);
    }
  }

  function saveCurrentMockQuestionState() {
    if (!activeMockSession || !activeMockSession.problems[activeMockSession.activeQuestionIndex]) return;
    const p = activeMockSession.problems[activeMockSession.activeQuestionIndex];
    const ans = activeMockSession.answers[p.id] || {};

    ans.code = document.getElementById('mock-code-editor')?.value || '';
    ans.approach = document.getElementById('mock-approach-editor')?.value || '';
    ans.timeComplexity = document.getElementById('mock-input-time')?.value || '';
    ans.spaceComplexity = document.getElementById('mock-input-space')?.value || '';

    // Edge cases
    const edges = [];
    document.querySelectorAll('#mock-edge-cases-container input[type="checkbox"]:checked').forEach(cb => {
      edges.push(cb.getAttribute('data-edge'));
    });
    ans.edgeCases = edges;

    const activeRatingBtn = document.querySelector('#mock-q-rating-options .rating-btn.active');
    const hasWork = Boolean(
      ans.code.trim() ||
      ans.approach.trim() ||
      ans.timeComplexity.trim() ||
      ans.spaceComplexity.trim() ||
      edges.length > 0 ||
      activeRatingBtn
    );
    ans.hasExplicitRating = Boolean(activeRatingBtn);
    ans.rating = activeRatingBtn ? activeRatingBtn.dataset.mockRating : 'medium';

    // Derive status
    let qStatus = 'not_started';
    if (hasWork && (ans.rating === 'simple' || ans.rating === 'medium')) {
      qStatus = 'solved';
      ans.selfReportedStatus = 'solved';
    } else if (hasWork) {
      qStatus = 'in_progress';
      ans.selfReportedStatus = ans.rating === 'hard' ? 'attempted' : 'unsolved';
    } else {
      ans.selfReportedStatus = 'not_assessed';
    }
    if (activeMockSession.questionStatuses) {
      activeMockSession.questionStatuses[p.id] = qStatus;
    }

    activeMockSession.answers[p.id] = ans;
    if (window.MockEngine) {
      MockEngine.saveActiveSession(activeMockSession);
    }
  }

  function renderActiveMockQuestion() {
    if (!activeMockSession) return;
    const idx = activeMockSession.activeQuestionIndex;
    const p = activeMockSession.problems[idx];
    if (!p) return;

    const counterEl = document.getElementById('mock-cockpit-q-counter');
    if (counterEl) counterEl.textContent = `Problem ${idx + 1} of ${activeMockSession.problems.length}`;

    const titleEl = document.getElementById('mock-active-title');
    if (titleEl) titleEl.textContent = p.title;

    const badgesEl = document.getElementById('mock-active-badges');
    if (badgesEl) {
      const isMarked = !!(activeMockSession.markedForReview && activeMockSession.markedForReview[p.id]);
      badgesEl.innerHTML = `
        <span class="badge badge-${p.difficulty.toLowerCase()}">${p.difficulty}</span>
        <span class="badge badge-srs-upcoming">${p.topic}</span>
        ${p.pattern ? `<span class="badge badge-srs-unsolved">${p.pattern}</span>` : ''}
        <span class="badge" style="background:rgba(255,255,255,0.06); color:var(--text-dim); font-size:11px;">Self-Reported Evaluation</span>
        ${isMarked ? '<span class="badge" style="background:rgba(234,179,8,0.15); color:#facc15;"><i class="fa-solid fa-flag"></i> Flagged for Review</span>' : ''}
      `;
    }

    const linkEl = document.getElementById('mock-active-link');
    if (linkEl) linkEl.href = p.url || `https://leetcode.com/problemset/all/?search=${encodeURIComponent(p.title)}`;

    // Statement Container
    const stmtContainer = document.getElementById('mock-statement-container');
    if (stmtContainer) {
      stmtContainer.innerHTML = `
        <div><strong style="color:#fff;">Interview Objective:</strong> Implement an optimal algorithmic solution for <strong>${p.title}</strong> (${p.difficulty}).</div>
        <div style="margin-top:6px; color:var(--text-muted); font-size:12px;"><strong>Topic:</strong> ${p.topic} ${p.pattern ? `• <strong>Pattern:</strong> ${p.pattern}` : ''}</div>
        <div style="margin-top:8px; font-size:11.5px; color:#38bdf8; background:rgba(6,182,212,0.06); padding:8px 12px; border-radius:6px; border:1px solid rgba(6,182,212,0.15);">
          <i class="fa-solid fa-circle-info"></i> Open the verified LeetCode link above to review constraints and run test cases on the platform runner. Complete your approach, solution, edge cases, and complexity analysis below for rubric grading.
        </div>
      `;
    }

    const ans = activeMockSession.answers[p.id] || {};
    const codeEl = document.getElementById('mock-code-editor');
    if (codeEl) codeEl.value = ans.code || '';

    const approachEl = document.getElementById('mock-approach-editor');
    if (approachEl) approachEl.value = ans.approach || '';

    const timeEl = document.getElementById('mock-input-time');
    if (timeEl) timeEl.value = ans.timeComplexity || '';

    const spaceEl = document.getElementById('mock-input-space');
    if (spaceEl) spaceEl.value = ans.spaceComplexity || '';

    // Restore Edge Cases
    const currentEdges = Array.isArray(ans.edgeCases) ? ans.edgeCases : [];
    document.querySelectorAll('#mock-edge-cases-container input[type="checkbox"]').forEach(cb => {
      cb.checked = currentEdges.includes(cb.getAttribute('data-edge'));
    });

    // Rating buttons
    document.querySelectorAll('#mock-q-rating-options .rating-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mockRating === (ans.rating || 'medium'));
    });

    // Mark for Review Button state
    const markBtn = document.getElementById('btn-mock-mark-review');
    const isMarked = !!(activeMockSession.markedForReview && activeMockSession.markedForReview[p.id]);
    if (markBtn) {
      markBtn.style.color = isMarked ? '#facc15' : 'var(--text-muted)';
      const label = document.getElementById('mock-mark-review-label');
      if (label) label.textContent = isMarked ? 'Flagged for Review' : 'Mark for Review';
    }

    const hintBanner = document.getElementById('mock-hint-banner');
    if (hintBanner) hintBanner.style.display = 'none';

    // Left Sidebar questions list
    const qList = document.getElementById('mock-question-list');
    if (qList) {
      qList.innerHTML = activeMockSession.problems.map((prob, i) => {
        const pStatus = (activeMockSession.questionStatuses && activeMockSession.questionStatuses[prob.id]) || 'not_started';
        const pMarked = !!(activeMockSession.markedForReview && activeMockSession.markedForReview[prob.id]);
        
        let statusBadge = '<span class="badge" style="font-size:10px; background:rgba(255,255,255,0.06); color:var(--text-dim);">Not Started</span>';
        if (pStatus === 'solved') {
          statusBadge = '<span class="badge" style="font-size:10px; background:rgba(16,185,129,0.15); color:#34d399;">Solved</span>';
        } else if (pStatus === 'in_progress') {
          statusBadge = '<span class="badge" style="font-size:10px; background:rgba(59,130,246,0.15); color:#60a5fa;">In Progress</span>';
        }

        return `
          <div class="test-q-item ${i === idx ? 'active' : ''}" data-mock-idx="${i}">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:13px; color:var(--text-main);">Q${i + 1}: ${prob.title}</strong>
              ${pMarked ? '<i class="fa-solid fa-flag" style="color:#facc15; font-size:11px;"></i>' : ''}
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:2px;">
              <span class="badge badge-${prob.difficulty.toLowerCase()}" style="font-size:10px;">${prob.difficulty}</span>
              ${statusBadge}
            </div>
          </div>
        `;
      }).join('');

      qList.querySelectorAll('.test-q-item').forEach(item => {
        item.addEventListener('click', () => {
          saveCurrentMockQuestionState();
          activeMockSession.activeQuestionIndex = parseInt(item.dataset.mockIdx, 10);
          renderActiveMockQuestion();
        });
      });
    }
  }

  function checkAndRestoreActiveMockSession() {
    if (!window.MockEngine) return;
    const session = MockEngine.getActiveSession();
    if (session && !session.isExpired) {
      renderMockInterviewView();
    }
  }

  function finishMockInterview() {
    if (!activeMockSession || !window.MockEngine) return;
    saveCurrentMockQuestionState();

    if (mockTimerInterval) clearInterval(mockTimerInterval);

    // SEPARATION INVARIANT: evaluateSession ONLY scores the session & records to mock history.
    // IT DOES NOT MUTATE getStates(), advance SRS, or mark roadmap days complete!
    const report = MockEngine.evaluateSession(activeMockSession, getStates());

    if (window.GamificationEngine) {
      GamificationEngine.awardXP('mock_interview');
      GamificationEngine.evaluateBadges(getProblems(), getStates(), [report]);
      updateGamificationHeader();
    }

    const cockpit = document.getElementById('mock-interview-cockpit');
    if (cockpit) {
      cockpit.style.display = 'none';
      cockpit.classList.remove('open');
    }
    activeMockSession = null;

    showMockReport(report);
    renderMockInterviewView();
  }

  function abandonMockInterview() {
    if (!activeMockSession && window.MockEngine) {
      activeMockSession = MockEngine.getActiveSession();
    }
    if (!activeMockSession || !window.MockEngine) return;

    saveCurrentMockQuestionState();
    if (mockTimerInterval) clearInterval(mockTimerInterval);

    const report = MockEngine.abandonSession(activeMockSession);

    const cockpit = document.getElementById('mock-interview-cockpit');
    if (cockpit) {
      cockpit.style.display = 'none';
      cockpit.classList.remove('open');
    }
    activeMockSession = null;

    if (report) showMockReport(report);
    renderMockInterviewView();
  }

  function showMockReport(report) {
    if (!report) return;
    const modal = document.getElementById('mock-report-modal');
    if (!modal) return;

    const isAbandoned = report.status === 'abandoned';

    document.getElementById('mock-report-date').textContent = new Date(report.completedAt).toLocaleString();
    const scoreEl = document.getElementById('mock-report-score');
    if (scoreEl) {
      scoreEl.textContent = isAbandoned ? '0%' : `${report.overallPercentage}%`;
      scoreEl.style.color = isAbandoned ? '#f43f5e' : (report.overallPercentage >= 75 ? '#10b981' : '#38bdf8');
    }

    const gradeEl = document.getElementById('mock-report-grade');
    if (gradeEl) gradeEl.textContent = report.grade;

    const trackInfoEl = document.getElementById('mock-report-track-info');
    if (trackInfoEl) {
      trackInfoEl.textContent = `${report.trackTitle} • ${report.actualMinutes || report.durationMinutes} mins elapsed of ${report.durationMinutes}m`;
    }

    const provInfoEl = document.getElementById('mock-report-provenance-info');
    if (provInfoEl) {
      provInfoEl.textContent = `Provenance: Self-reported solution & deterministic rubric scoring (${report.problemsCount} questions evaluated)`;
    }

    const breakdownEl = document.getElementById('mock-report-breakdown');
    if (breakdownEl) {
      breakdownEl.innerHTML = (report.questionResults || []).map(q => {
        const st = getStates()[q.problemId] || {};
        const isBookmarked = !!(st.bookmarked || st.isBookmarked);
        const isDue = SRSEngine.isDue(st);

        return `
          <div style="background:rgba(255,255,255,0.03); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:14px 16px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px;">
              <div>
                <strong style="font-size:14px; color:var(--text-main);">${q.title}</strong>
                <span style="font-size:11.5px; color:var(--text-dim); display:block; margin-top:2px;">
                  ${q.topic} • ${q.difficulty} • Self-Rating: <strong>${capitalize(q.rating || 'medium')}</strong>
                  ${q.markedForReview ? ' • <span style="color:#facc15;"><i class="fa-solid fa-flag"></i> Flagged for Review</span>' : ''}
                </span>
              </div>
              <div style="text-align:right;">
                <strong style="font-size:16px; color:${q.score >= 70 ? '#10b981' : '#f59e0b'};">${q.score} / 100</strong>
                ${q.hintsUsedCount > 0 ? `<span style="font-size:10.5px; color:#f43f5e; display:block;">-${q.hintsUsedCount * 5} hint penalty</span>` : ''}
              </div>
            </div>

            ${q.approach ? `
              <div style="margin-top:8px; font-size:12px; color:var(--text-muted); background:rgba(0,0,0,0.2); padding:8px 10px; border-radius:4px; font-family:'JetBrains Mono', monospace;">
                Approach: ${q.approach.substring(0, 120)}${q.approach.length > 120 ? '...' : ''}
              </div>
            ` : ''}

            <!-- Actionable Follow-ups -->
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:12px; padding-top:10px; border-top:1px solid rgba(255,255,255,0.05);">
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <a href="${q.url || `https://leetcode.com/problemset/all/?search=${encodeURIComponent(q.title)}`}" target="_blank" class="btn btn-secondary btn-xs">
                  <i class="fa-solid fa-arrow-up-right-from-square"></i> Open LeetCode
                </a>
                <button type="button" class="btn btn-secondary btn-xs btn-mock-report-bookmark" data-problem-id="${q.problemId}">
                  <i class="fa-${isBookmarked ? 'solid' : 'regular'} fa-bookmark"></i> ${isBookmarked ? 'Bookmarked' : 'Bookmark'}
                </button>
                <button type="button" class="btn btn-secondary btn-xs btn-mock-report-add-srs" data-problem-id="${q.problemId}">
                  <i class="fa-solid fa-clock-rotate-left"></i> ${isDue ? 'Due in SRS' : 'Schedule SRS Revision'}
                </button>
              </div>

              <button type="button" class="btn btn-secondary btn-xs btn-mock-toggle-note-field" data-problem-id="${q.problemId}">
                <i class="fa-solid fa-pen"></i> Add Mistake Note
              </button>
            </div>

            <div class="mock-note-input-container" id="mock-note-area-${q.problemId}" style="display:none; margin-top:10px;">
              <textarea class="code-editor-area" style="min-height:60px; font-size:12px;" placeholder="Document what you missed or what to remember next time..."></textarea>
              <div style="display:flex; justify-content:flex-end; gap:6px; margin-top:6px;">
                <button type="button" class="btn btn-primary btn-xs btn-save-mock-note" data-problem-id="${q.problemId}">Save Note</button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      // Wire Bookmark buttons
      breakdownEl.querySelectorAll('.btn-mock-report-bookmark').forEach(btn => {
        btn.addEventListener('click', () => {
          const pid = btn.dataset.problemId;
          if (!getStates()[pid]) getStates()[pid] = { id: pid };
          const cur = !!(getStates()[pid].bookmarked || getStates()[pid].isBookmarked);
          getStates()[pid].bookmarked = !cur;
          getStates()[pid].isBookmarked = !cur;
          saveUserStates();
          btn.innerHTML = `<i class="fa-${!cur ? 'solid' : 'regular'} fa-bookmark"></i> ${!cur ? 'Bookmarked' : 'Bookmark'}`;
        });
      });

      // Wire Explicit Add-to-Revision buttons
      breakdownEl.querySelectorAll('.btn-mock-report-add-srs').forEach(btn => {
        btn.addEventListener('click', () => {
          const pid = btn.dataset.problemId;
          if (!getStates()[pid]) getStates()[pid] = { id: pid };
          
          const todayStr = (function() {
            const d = new Date();
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
          })();
          getStates()[pid].nextReviewDate = todayStr;
          getStates()[pid].isMastered = false;
          saveUserStates();

          btn.textContent = '✓ Queued for Revision';
          btn.disabled = true;
          btn.style.color = '#10b981';
          btn.style.borderColor = 'rgba(16,185,129,0.4)';
        });
      });

      // Wire Mistake Note fields
      breakdownEl.querySelectorAll('.btn-mock-toggle-note-field').forEach(btn => {
        btn.addEventListener('click', () => {
          const pid = btn.dataset.problemId;
          const container = document.getElementById(`mock-note-area-${pid}`);
          if (container) {
            container.style.display = container.style.display === 'none' ? 'block' : 'none';
          }
        });
      });

      breakdownEl.querySelectorAll('.btn-save-mock-note').forEach(btn => {
        btn.addEventListener('click', () => {
          const pid = btn.dataset.problemId;
          const container = document.getElementById(`mock-note-area-${pid}`);
          const text = container?.querySelector('textarea')?.value || '';
          if (!getStates()[pid]) getStates()[pid] = { id: pid };
          getStates()[pid].notes = ((getStates()[pid].notes ? getStates()[pid].notes + '\n\n' : '') + '[Mock Note]: ' + text).trim();
          saveUserStates();
          btn.textContent = 'Saved!';
          btn.disabled = true;
          setTimeout(() => {
            btn.textContent = 'Save Note';
            btn.disabled = false;
            if (container) container.style.display = 'none';
          }, 1500);
        });
      });
    }

    modal.classList.add('open');
  }

  function setupMockInterviewListeners() {
    // Mock Cockpit Listeners
    document.getElementById('btn-mock-request-hint')?.addEventListener('click', async () => {
      if (!activeMockSession || !window.AIEngine) return;
      const p = activeMockSession.problems[activeMockSession.activeQuestionIndex];
      if (!p) return;

      const ans = activeMockSession.answers[p.id] || {};
      ans.hintsUsedCount = (ans.hintsUsedCount || 0) + 1;
      const currentHintLevel = Math.min(5, ans.hintsUsedCount);

      const banner = document.getElementById('mock-hint-banner');
      if (banner) {
        banner.style.display = 'block';
        banner.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Loading hint...`;
      }

      const hint = await AIEngine.getProgressiveHint(p, currentHintLevel);
      if (banner) {
        banner.innerHTML = `
          <div style="font-weight:700; margin-bottom:4px; display:flex; justify-content:space-between;">
            <span>💡 Mock Hint (${hint.levelTitle})</span>
            <span style="font-size:11px; opacity:0.8;">Hint #${ans.hintsUsedCount}</span>
          </div>
          <div style="white-space:pre-wrap; line-height:1.5;">${hint.content}</div>
        `;
      }
    });

    // Mock Cockpit Abandon
    document.getElementById('btn-cockpit-abandon-mock')?.addEventListener('click', () => {
      if (confirm('Are you sure you want to abandon this mock round? It will be recorded as abandoned in your history.')) {
        abandonMockInterview();
      }
    });

    // Mock Cockpit Mark for Review
    document.getElementById('btn-mock-mark-review')?.addEventListener('click', () => {
      if (!activeMockSession || !activeMockSession.problems[activeMockSession.activeQuestionIndex]) return;
      const p = activeMockSession.problems[activeMockSession.activeQuestionIndex];
      if (!activeMockSession.markedForReview) activeMockSession.markedForReview = {};
      activeMockSession.markedForReview[p.id] = !activeMockSession.markedForReview[p.id];
      renderActiveMockQuestion();
      if (window.MockEngine) MockEngine.saveActiveSession(activeMockSession);
    });

    // Auto-save on inputs in mock workspace
    ['mock-code-editor', 'mock-approach-editor', 'mock-input-time', 'mock-input-space'].forEach(fieldId => {
      document.getElementById(fieldId)?.addEventListener('input', () => {
        saveCurrentMockQuestionState();
      });
    });

    document.querySelectorAll('#mock-edge-cases-container input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', () => {
        saveCurrentMockQuestionState();
      });
    });

    document.getElementById('btn-finish-mock-interview')?.addEventListener('click', () => {
      if (confirm('Are you sure you want to finish and submit your mock interview for grading?')) {
        finishMockInterview();
      }
    });

    document.querySelectorAll('#mock-q-rating-options .rating-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#mock-q-rating-options .rating-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        saveCurrentMockQuestionState();
      });
    });
  }

  if (typeof window !== "undefined") {
    window.MockInterviewView = {
      render: renderMockInterviewView,
      startSession: startActiveMockSession,
      checkAndRestoreActiveSession: checkAndRestoreActiveMockSession,
      finish: finishMockInterview,
      abandon: abandonMockInterview,
      showReport: showMockReport,
      setupListeners: setupMockInterviewListeners
    };
  }
})();

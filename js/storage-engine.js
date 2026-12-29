/**
 * AlgoRecall 2.0 - Unified Storage & Data Portability Engine
 * Provides versioned schema management (v2), migration from v1,
 * integrity validation, conflict previews, multi-tab sync, and recovery.
 */

(function () {
  'use strict';

  const SCHEMA_VERSION = '2.0.0';

  const STORAGE_KEYS = {
    SCHEMA: 'algorecall_schema_version',
    PROBLEMS: 'algorecall_problems_v2',
    USER_STATES: 'algorecall_user_states_v2',
    EXAM_HISTORY: 'algorecall_exam_history_v2',
    MOCK_HISTORY: 'algorecall_mock_history_v2',
    FAILURES: 'algorecall_failures_v2',
    GAMIFICATION: 'algorecall_gamification_v2',
    SETTINGS: 'algorecall_settings_v2',
    ACTIVE_EXAM: 'algorecall_active_exam_session_v2',
    ACTIVE_MOCK: 'algorecall_active_mock_session_v2',
    ROADMAP: 'algorecall_roadmap_progress_v1' // Preserved backward compatibility
  };

  const LEGACY_KEYS_V1 = {
    PROBLEMS: 'algorecall_problems_v1',
    USER_STATES: 'algorecall_user_states_v1',
    EXAM_HISTORY: 'algorecall_monthly_test_history_v1',
    ACTIVE_EXAM: 'algorecall_active_exam_state_v1'
  };

  const DEFAULT_SETTINGS = {
    theme: 'dark', // 'dark' | 'light' | 'high-contrast'
    reducedMotion: false,
    fontSize: 'standard', // 'standard' | 'large' | 'dyslexic'
    targetDailyMinutes: 45,
    targetDailyProblems: 3,
    defaultDifficultyFilter: 'all', // 'all' | 'Easy' | 'Medium' | 'Hard'
    preferredRoadmap: 'dual_stream_120',
    studyReminderCadence: 'self_paced', // 'self_paced' | 'morning' | 'evening' | 'weekend'
    compactMode: false,
    showSolutionInsights: true,
    srsReviewOrder: 'overdue_first', // 'overdue_first' | 'confidence_asc' | 'stage_asc' | 'random'
    aiProvider: 'offline', // 'offline' | 'openai' | 'gemini' | 'custom'
    aiApiKey: '',
    aiApiEndpoint: '',
    aiModel: 'default',
    enableGamification: true,
    enableStreakShield: true,
    interviewStrictTimer: true
  };

  const mergeRoadmapTrack = (curTrack, incTrack, mergedStates = {}) => {
    if (!curTrack || !Array.isArray(curTrack.days)) return incTrack || null;
    if (!incTrack || !Array.isArray(incTrack.days)) return curTrack;

    const isSolved = (id) => {
      const st = mergedStates && mergedStates[id];
      return Boolean(st && (st.lastReviewed || st.solved) && st.lastRating !== 'failed');
    };
    const curTs = curTrack.updatedAt ? new Date(curTrack.updatedAt).getTime() : 0;
    const incTs = incTrack.updatedAt ? new Date(incTrack.updatedAt).getTime() : 0;
    const base = incTs >= curTs ? { ...curTrack, ...incTrack } : { ...incTrack, ...curTrack };

    const mergedCompleted = Array.from(new Set([
      ...(Array.isArray(curTrack.problemListCompletedIds) ? curTrack.problemListCompletedIds : []),
      ...(Array.isArray(incTrack.problemListCompletedIds) ? incTrack.problemListCompletedIds : [])
    ].filter(Boolean)));
    const completedSet = new Set(mergedCompleted);

    const mergedLater = Array.from(new Set([
      ...(Array.isArray(curTrack.laterProblemIds) ? curTrack.laterProblemIds : []),
      ...(Array.isArray(incTrack.laterProblemIds) ? incTrack.laterProblemIds : [])
    ].filter(id => id && !completedSet.has(id) && !isSolved(id))));
    const laterSet = new Set(mergedLater);

    const mergedTopics = {
      ...(curTrack.laterProblemTopics || {}),
      ...(incTrack.laterProblemTopics || {})
    };
    Object.keys(mergedTopics).forEach(k => {
      if (!laterSet.has(k)) delete mergedTopics[k];
    });

    const curDayMap = new Map();
    curTrack.days.forEach((d, idx) => curDayMap.set(d.dayNumber || d.sequenceIndex || (idx + 1), d));
    const incDayMap = new Map();
    incTrack.days.forEach((d, idx) => incDayMap.set(d.dayNumber || d.sequenceIndex || (idx + 1), d));

    base.days = (base.days || []).map((day, idx) => {
      const key = day.dayNumber || day.sequenceIndex || (idx + 1);
      const curDay = curDayMap.get(key);
      const incDay = incDayMap.get(key);
      const mergedDay = { ...day };
      mergedDay.isCompleted = Boolean((curDay && curDay.isCompleted) || (incDay && incDay.isCompleted));
      if (mergedDay.isCompleted || (curDay && curDay._isCompleted) || (incDay && incDay._isCompleted)) {
        mergedDay._isCompleted = true;
      }
      if (!mergedDay.notes) {
        mergedDay.notes = (incTs >= curTs ? (incDay?.notes || curDay?.notes) : (curDay?.notes || incDay?.notes)) || '';
      }
      const compactedUnion = Array.from(new Set([
        ...(Array.isArray(curDay?._compactedSolvedIds) ? curDay._compactedSolvedIds : []),
        ...(Array.isArray(incDay?._compactedSolvedIds) ? incDay._compactedSolvedIds : [])
      ].filter(Boolean)));
      if (compactedUnion.length > 0) mergedDay._compactedSolvedIds = compactedUnion;
      return mergedDay;
    });

    base.problemListCompletedIds = mergedCompleted;
    base.laterProblemIds = mergedLater;
    base.laterProblemTopics = mergedTopics;
    base.updatedAt = new Date().toISOString();
    return base;
  };

  const mergeRoadmapProgress = (existingRm, incomingRm, mergedStates = {}) => {
    if (!existingRm) return incomingRm;
    if (!incomingRm) return existingRm;
    const merged = { ...existingRm, ...incomingRm };

    const studyDates = new Set([
      ...Object.keys(existingRm.dailyStudySeconds || {}),
      ...Object.keys(incomingRm.dailyStudySeconds || {})
    ]);
    if (studyDates.size > 0) {
      merged.dailyStudySeconds = {};
      studyDates.forEach(dateKey => {
        merged.dailyStudySeconds[dateKey] = Math.max(
          (existingRm.dailyStudySeconds && existingRm.dailyStudySeconds[dateKey]) || 0,
          (incomingRm.dailyStudySeconds && incomingRm.dailyStudySeconds[dateKey]) || 0
        );
      });
    }

    if (existingRm.trackUserStates || incomingRm.trackUserStates) {
      const mergedTracks = {};
      const curTracks = (existingRm.trackUserStates && typeof existingRm.trackUserStates === 'object') ? existingRm.trackUserStates : {};
      const incTracks = (incomingRm.trackUserStates && typeof incomingRm.trackUserStates === 'object') ? incomingRm.trackUserStates : {};
      const allTrackIds = new Set([...Object.keys(curTracks), ...Object.keys(incTracks)]);
      allTrackIds.forEach(tId => {
        const curMap = (curTracks[tId] && typeof curTracks[tId] === 'object') ? curTracks[tId] : {};
        const incMap = (incTracks[tId] && typeof incTracks[tId] === 'object') ? incTracks[tId] : {};
        const out = {};
        new Set([...Object.keys(curMap), ...Object.keys(incMap)]).forEach(pid => {
          const a = curMap[pid];
          const b = incMap[pid];
          if (!a) { out[pid] = b; return; }
          if (!b) { out[pid] = a; return; }
          const tsA = a.lastReviewed ? new Date(a.lastReviewed).getTime() : 0;
          const tsB = b.lastReviewed ? new Date(b.lastReviewed).getTime() : 0;
          const primary = tsB >= tsA ? b : a;
          const secondary = primary === b ? a : b;
          const m = { ...secondary, ...primary };
          m.solved = Boolean(a.solved || b.solved);
          if (a.isBookmarked || b.isBookmarked) m.isBookmarked = true;
          if (!m.personalNotes) m.personalNotes = secondary.personalNotes || '';
          const seen = new Set();
          const hist = [];
          [...(Array.isArray(a.history) ? a.history : []), ...(Array.isArray(b.history) ? b.history : [])].forEach(h => {
            if (!h) return;
            const k = `${h.date || h.timestamp || ''}|${h.rating || ''}`;
            if (!seen.has(k)) { seen.add(k); hist.push(h); }
          });
          if (hist.length > 0) m.history = hist;
          out[pid] = m;
        });
        mergedTracks[tId] = out;
      });
      merged.trackUserStates = mergedTracks;
    }

    if (existingRm.completedDays || incomingRm.completedDays) {
      merged.completedDays = { ...(existingRm.completedDays || {}), ...(incomingRm.completedDays || {}) };
    }
    if (existingRm.syncedFromByTrack || incomingRm.syncedFromByTrack) {
      const mergedSync = { ...(existingRm.syncedFromByTrack || {}) };
      Object.entries(incomingRm.syncedFromByTrack || {}).forEach(([tId, inc]) => {
        if (!inc || typeof inc !== 'object') return;
        const cur = mergedSync[tId] || { sources: [], problemMap: {} };
        const srcMap = new Map();
        [...(Array.isArray(cur.sources) ? cur.sources : []), ...(Array.isArray(inc.sources) ? inc.sources : [])].forEach(s => {
          if (!s || !s.sourceId) return;
          const prev = srcMap.get(s.sourceId);
          if (!prev || String(s.syncedAt || '') >= String(prev.syncedAt || '')) srcMap.set(s.sourceId, s);
        });
        mergedSync[tId] = {
          sources: [...srcMap.values()],
          problemMap: { ...(cur.problemMap || {}), ...(inc.problemMap || {}) }
        };
      });
      merged.syncedFromByTrack = mergedSync;
    }
    if (existingRm.deferredRollovers || incomingRm.deferredRollovers) {
      merged.deferredRollovers = { ...(existingRm.deferredRollovers || {}), ...(incomingRm.deferredRollovers || {}) };
    }
    if (existingRm.skippedTasks || incomingRm.skippedTasks) {
      merged.skippedTasks = { ...(existingRm.skippedTasks || {}), ...(incomingRm.skippedTasks || {}) };
    }
    if (existingRm.dsa12DailyPlans || incomingRm.dsa12DailyPlans) {
      merged.dsa12DailyPlans = { ...(existingRm.dsa12DailyPlans || {}), ...(incomingRm.dsa12DailyPlans || {}) };
    }

    if (existingRm.dsa120Roadmap || incomingRm.dsa120Roadmap) {
      merged.dsa120Roadmap = mergeRoadmapTrack(existingRm.dsa120Roadmap, incomingRm.dsa120Roadmap, mergedStates);
    }
    if (existingRm.core90Roadmap || incomingRm.core90Roadmap) {
      merged.core90Roadmap = mergeRoadmapTrack(existingRm.core90Roadmap, incomingRm.core90Roadmap, mergedStates);
    }
    if (existingRm.pedagogical120Roadmap || incomingRm.pedagogical120Roadmap) {
      merged.pedagogical120Roadmap = mergeRoadmapTrack(existingRm.pedagogical120Roadmap, incomingRm.pedagogical120Roadmap, mergedStates);
    }

    const hasExistingCustom = existingRm.customRoadmaps && typeof existingRm.customRoadmaps === 'object';
    const hasIncomingCustom = incomingRm.customRoadmaps && typeof incomingRm.customRoadmaps === 'object';
    if (hasExistingCustom || hasIncomingCustom) {
      if (Array.isArray(existingRm.customRoadmaps) || Array.isArray(incomingRm.customRoadmaps)) {
        const customMap = new Map();
        (Array.isArray(existingRm.customRoadmaps) ? existingRm.customRoadmaps : Object.values(existingRm.customRoadmaps || {})).forEach(c => { if (c && c.id) customMap.set(c.id, c); });
        (Array.isArray(incomingRm.customRoadmaps) ? incomingRm.customRoadmaps : Object.values(incomingRm.customRoadmaps || {})).forEach(c => {
          if (!c || !c.id) return;
          customMap.set(c.id, customMap.has(c.id) ? mergeRoadmapTrack(customMap.get(c.id), c, mergedStates) : c);
        });
        merged.customRoadmaps = Array.from(customMap.values());
      } else {
        const customMerged = {};
        const keys = new Set([
          ...Object.keys(existingRm.customRoadmaps || {}),
          ...Object.keys(incomingRm.customRoadmaps || {})
        ]);
        keys.forEach(k => {
          const cur = existingRm.customRoadmaps && existingRm.customRoadmaps[k];
          const inc = incomingRm.customRoadmaps && incomingRm.customRoadmaps[k];
          customMerged[k] = (cur && inc) ? mergeRoadmapTrack(cur, inc, mergedStates) : (inc || cur);
        });
        merged.customRoadmaps = customMerged;
      }
    }
    return merged;
  };

  const _memoryStore = new Map();
  const getLocalStorage = () => {
    try {
      if (typeof localStorage !== 'undefined') return localStorage;
      if (typeof global !== 'undefined' && global.localStorage) return global.localStorage;
    } catch (_) {}
    return {
      getItem: (k) => _memoryStore.has(k) ? _memoryStore.get(k) : null,
      setItem: (k, v) => _memoryStore.set(k, String(v)),
      removeItem: (k) => _memoryStore.delete(k),
      clear: () => _memoryStore.clear()
    };
  };

  const getRepo = () => {
    try {
      if (typeof window !== 'undefined' && window.LearnerRepository) return window.LearnerRepository;
      if (typeof require !== 'undefined') return require('./learner-repository');
    } catch (_) {}
    return null;
  };

  const StorageEngine = {
    SCHEMA_VERSION,
    KEYS: STORAGE_KEYS,

    /**
     * Initialize storage and perform seamless migration if legacy data is found
     */
    init() {
      try {
        const storage = getLocalStorage();
        if (!storage) return;
        const currentVersion = storage.getItem(STORAGE_KEYS.SCHEMA);
        if (!currentVersion || currentVersion !== SCHEMA_VERSION) {
          this.migrateFromLegacy();
          storage.setItem(STORAGE_KEYS.SCHEMA, SCHEMA_VERSION);
        }
      } catch (e) {
        console.warn('StorageEngine init warning:', e);
      }
    },

    /**
     * Migrate from v1 to v2 schema without data loss
     */
    migrateFromLegacy() {
      console.log('AlgoRecall: Checking and executing schema migration to v2.0.0...');
      const storage = getLocalStorage();
      if (!storage) return;

      // 1. Migrate Problems
      if (!storage.getItem(STORAGE_KEYS.PROBLEMS) && storage.getItem(LEGACY_KEYS_V1.PROBLEMS)) {
        try {
          const v1Probs = storage.getItem(LEGACY_KEYS_V1.PROBLEMS);
          if (v1Probs) storage.setItem(STORAGE_KEYS.PROBLEMS, v1Probs);
        } catch (e) {
          console.error('Problems migration error:', e);
        }
      }

      // 2. Migrate User States
      if (!storage.getItem(STORAGE_KEYS.USER_STATES) && storage.getItem(LEGACY_KEYS_V1.USER_STATES)) {
        try {
          const v1StatesRaw = storage.getItem(LEGACY_KEYS_V1.USER_STATES);
          if (v1StatesRaw) {
            const v1States = JSON.parse(v1StatesRaw);
            const upgradedStates = {};

            Object.keys(v1States).forEach(id => {
              const s = v1States[id] || {};
              // Upgrade each state into clean v2 structure with backward-compatibility
              upgradedStates[id] = {
                ...s,
                schemaVersion: SCHEMA_VERSION,
                hintsUsed: s.hintsUsed || false,
                lastConfidence: s.confidence || s.lastConfidence || 3,
                stability: s.stability || (s.stage ? s.stage * 4 : 1),
                difficultyEst: s.difficultyEst || 5,
                retentionEst: s.isMastered ? 0.95 : (s.stage >= 3 ? 0.85 : 0.7)
              };
            });

            storage.setItem(STORAGE_KEYS.USER_STATES, JSON.stringify(upgradedStates));
          }
        } catch (e) {
          console.error('User states migration error:', e);
        }
      }

      // 3. Migrate Exam History
      if (!storage.getItem(STORAGE_KEYS.EXAM_HISTORY) && storage.getItem(LEGACY_KEYS_V1.EXAM_HISTORY)) {
        try {
          const v1Exams = storage.getItem(LEGACY_KEYS_V1.EXAM_HISTORY);
          if (v1Exams) storage.setItem(STORAGE_KEYS.EXAM_HISTORY, v1Exams);
        } catch (e) {
          console.error('Exam history migration error:', e);
        }
      }

      // 4. Migrate Active Exam if pending
      if (!storage.getItem(STORAGE_KEYS.ACTIVE_EXAM) && storage.getItem(LEGACY_KEYS_V1.ACTIVE_EXAM)) {
        try {
          const v1Active = storage.getItem(LEGACY_KEYS_V1.ACTIVE_EXAM);
          if (v1Active) storage.setItem(STORAGE_KEYS.ACTIVE_EXAM, v1Active);
        } catch (e) {
          console.error('Active exam migration error:', e);
        }
      }
    },

    /**
     * Get Settings
     */
    getSettings(ctx) {
      try {
        const repo = getRepo();
        if (repo) {
          const stored = repo.getSettings(ctx);
          return stored ? { ...DEFAULT_SETTINGS, ...stored } : { ...DEFAULT_SETTINGS };
        }
        const storage = getLocalStorage();
        const raw = storage ? storage.getItem(STORAGE_KEYS.SETTINGS) : null;
        return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : { ...DEFAULT_SETTINGS };
      } catch (e) {
        return { ...DEFAULT_SETTINGS };
      }
    },

    /**
     * Save Settings
     */
    saveSettings(newSettings, ctx) {
      try {
        const current = this.getSettings(ctx);
        const merged = { ...current, ...newSettings };
        const repo = getRepo();
        if (repo) {
          repo.saveSettings(merged, ctx);
          return merged;
        }
        const storage = getLocalStorage();
        if (storage) storage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(merged));
        return merged;
      } catch (e) {
        console.error('Error saving settings:', e);
        return null;
      }
    },

    /**
     * Load User States
     */
    getUserStates(ctx) {
      try {
        const repo = getRepo();
        if (repo) {
          return repo.getUserStates(ctx) || {};
        }
        const storage = getLocalStorage();
        const raw = storage ? storage.getItem(STORAGE_KEYS.USER_STATES) : null;
        return raw ? JSON.parse(raw) : {};
      } catch (e) {
        console.error('Error loading user states:', e);
        return {};
      }
    },

    /**
     * Save User States
     */
    saveUserStates(states, ctx) {
      try {
        const repo = getRepo();
        if (repo) {
          return repo.saveUserStates(states || {}, ctx);
        }
        const storage = getLocalStorage();
        if (storage) storage.setItem(STORAGE_KEYS.USER_STATES, JSON.stringify(states || {}));
        return true;
      } catch (e) {
        console.error('Error saving user states:', e);
        return false;
      }
    },

    /**
     * Generate Comprehensive Export Bundle
     */
    createExportBundle(options = {}, ctx) {
      const repo = getRepo();
      let problems, userStates, examHistory, mockHistory, failures, gamification, roadmap, settings;

      if (repo) {
        problems = repo.getProblems(ctx);
        userStates = repo.getUserStates(ctx);
        examHistory = repo.getExamHistory(ctx);
        mockHistory = repo.getMockHistory(ctx);
        failures = repo.getFailures(ctx);
        gamification = repo.getGamification(ctx);
        roadmap = repo.getRoadmapProgress(ctx);
        settings = this.getSettings(ctx);
      } else {
        const storage = getLocalStorage() || { getItem: () => null };
        const pRaw = storage.getItem(STORAGE_KEYS.PROBLEMS);
        problems = pRaw ? JSON.parse(pRaw) : [];
        const uRaw = storage.getItem(STORAGE_KEYS.USER_STATES);
        userStates = uRaw ? JSON.parse(uRaw) : {};
        const eRaw = storage.getItem(STORAGE_KEYS.EXAM_HISTORY);
        examHistory = eRaw ? JSON.parse(eRaw) : [];
        const mRaw = storage.getItem(STORAGE_KEYS.MOCK_HISTORY);
        mockHistory = mRaw ? JSON.parse(mRaw) : [];
        const fRaw = storage.getItem(STORAGE_KEYS.FAILURES);
        failures = fRaw ? JSON.parse(fRaw) : {};
        const gRaw = storage.getItem(STORAGE_KEYS.GAMIFICATION);
        gamification = gRaw ? JSON.parse(gRaw) : null;
        const rRaw = storage.getItem(STORAGE_KEYS.ROADMAP);
        roadmap = rRaw ? JSON.parse(rRaw) : null;
        settings = this.getSettings();
      }

      // Don't export raw API keys in backup for security!
      const sanitizedSettings = { ...settings, aiApiKey: '' };

      const bundle = {
        app: 'AlgoRecall',
        version: SCHEMA_VERSION,
        exportedAt: new Date().toISOString(),
        data: {
          problems: problems || [],
          userStates: userStates || {},
          examHistory: examHistory || [],
          mockHistory: mockHistory || [],
          failures: failures || {},
          gamification: gamification || null,
          roadmapProgress: roadmap || null,
          settings: sanitizedSettings
        }
      };

      return bundle;
    },

    /**
     * Validate an imported JSON bundle and return inspection statistics
     */
    inspectImportBundle(jsonObj) {
      if (!jsonObj || typeof jsonObj !== 'object' || Array.isArray(jsonObj)) {
        return { valid: false, error: 'File is not a valid JSON object.' };
      }

      // Check schema version support
      if (jsonObj.version && typeof jsonObj.version === 'string') {
        const majorVersion = parseInt(jsonObj.version.split('.')[0], 10);
        if (!isNaN(majorVersion) && majorVersion > 2) {
          return { valid: false, error: `Unsupported backup schema version (${jsonObj.version}). Please upgrade AlgoRecall to restore this file.` };
        }
      }

      const data = jsonObj.data || jsonObj;
      if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return { valid: false, error: 'Invalid backup format: payload data must be an object.' };
      }

      // Check for recognizable AlgoRecall signatures
      const hasSignature = jsonObj.app === 'AlgoRecall' ||
        data.userStates !== undefined ||
        data.problems !== undefined ||
        data.examHistory !== undefined ||
        data.monthlyTestHistory !== undefined ||
        data.mockHistory !== undefined ||
        data.gamification !== undefined ||
        data.roadmapProgress !== undefined ||
        data.roadmap !== undefined;

      if (!hasSignature) {
        return { valid: false, error: 'Unrecognized file format. Not an AlgoRecall backup.' };
      }

      // 1. Validate userStates if present
      if (data.userStates !== undefined) {
        if (typeof data.userStates !== 'object' || data.userStates === null || Array.isArray(data.userStates)) {
          return { valid: false, error: 'Invalid userStates format: expected a key-value object of problem states.' };
        }
        for (const [pId, st] of Object.entries(data.userStates)) {
          if (!st || typeof st !== 'object' || Array.isArray(st)) {
            return { valid: false, error: `Invalid problem state for "${pId}": state entry must be an object.` };
          }
          if (st.history !== undefined && !Array.isArray(st.history)) {
            return { valid: false, error: `Invalid history for "${pId}": review history must be an array.` };
          }
        }
      }

      // 2. Validate problems if present
      if (data.problems !== undefined && !Array.isArray(data.problems)) {
        return { valid: false, error: 'Invalid problems format: expected an array of problem definitions.' };
      }

      // 3. Validate examHistory if present
      if (data.examHistory !== undefined && !Array.isArray(data.examHistory)) {
        return { valid: false, error: 'Invalid examHistory format: expected an array.' };
      }
      if (data.monthlyTestHistory !== undefined && !Array.isArray(data.monthlyTestHistory)) {
        return { valid: false, error: 'Invalid monthlyTestHistory format: expected an array.' };
      }

      // 4. Validate mockHistory if present
      if (data.mockHistory !== undefined && !Array.isArray(data.mockHistory)) {
        return { valid: false, error: 'Invalid mockHistory format: expected an array of mock sessions.' };
      }

      // 5. Validate gamification if present
      if (data.gamification !== undefined && data.gamification !== null && (typeof data.gamification !== 'object' || Array.isArray(data.gamification))) {
        return { valid: false, error: 'Invalid gamification format: expected an object.' };
      }

      const problemsCount = Array.isArray(data.problems) ? data.problems.length : 0;
      const statesCount = data.userStates && typeof data.userStates === 'object' ? Object.keys(data.userStates).length : 0;
      const examsCount = Array.isArray(data.examHistory || data.monthlyTestHistory) ? (data.examHistory || data.monthlyTestHistory).length : 0;
      const mocksCount = Array.isArray(data.mockHistory) ? data.mockHistory.length : 0;

      if (problemsCount === 0 && statesCount === 0 && examsCount === 0 && mocksCount === 0 && !data.gamification && !data.roadmapProgress && !data.roadmap) {
        return { valid: false, error: 'The backup bundle contains no recognized AlgoRecall records.' };
      }

      return {
        valid: true,
        version: jsonObj.version || '1.0.0',
        exportedAt: jsonObj.exportedAt || null,
        stats: {
          problemsCount,
          statesCount,
          examsCount,
          mocksCount,
          hasGamification: !!data.gamification,
          hasRoadmap: !!(data.roadmapProgress || data.roadmap)
        },
        payload: data
      };
    },

    /**
     * Apply validated import bundle with conflict preservation
     */
    applyImportBundle(bundleData, mergeMode = 'merge', ctx) {
      try {
        const repo = getRepo();
        const storage = getLocalStorage();
        if (!storage && !repo) return { success: false, error: 'Storage unavailable' };

        // Ensure bundle is validated before modifying existing state
        const inspection = bundleData.stats ? bundleData : this.inspectImportBundle(bundleData);
        if (!inspection.valid) {
          return { success: false, error: inspection.error };
        }

        const payload = inspection.payload || bundleData.payload || bundleData;

        // 1. User States
        if (payload.userStates) {
          if (mergeMode === 'replace') {
            if (repo) repo.saveUserStates(payload.userStates, ctx);
            else storage.setItem(STORAGE_KEYS.USER_STATES, JSON.stringify(payload.userStates));
          } else {
            const existing = this.getUserStates(ctx);
            const merged = { ...existing };
            Object.keys(payload.userStates).forEach(id => {
              const incoming = payload.userStates[id];
              const cur = merged[id];
              if (!cur) {
                merged[id] = incoming;
              } else {
                const histA = Array.isArray(cur.history) ? cur.history : [];
                const histB = Array.isArray(incoming.history) ? incoming.history : [];
                const seenTimestamps = new Set(histA.map(h => h && h.date));
                const uniqueB = histB.filter(h => h && !seenTimestamps.has(h.date));
                const combinedHist = [...histA, ...uniqueB].sort((a, b) => new Date(a.date || 0) - new Date(b.date || 0));

                const curTs = cur.lastReviewed ? new Date(cur.lastReviewed).getTime() : 0;
                const incTs = incoming.lastReviewed ? new Date(incoming.lastReviewed).getTime() : 0;
                const primary = incTs > curTs ? incoming : cur;
                const secondary = incTs > curTs ? cur : incoming;

                merged[id] = {
                  ...secondary,
                  ...primary,
                  isBookmarked: Boolean(cur.isBookmarked || incoming.isBookmarked || cur.bookmarked || incoming.bookmarked),
                  isWeakFlagged: Boolean(primary.isWeakFlagged || secondary.isWeakFlagged),
                  isMastered: Boolean(cur.isMastered || incoming.isMastered),
                  stage: Math.max(cur.stage || 0, incoming.stage || 0),
                  history: combinedHist,
                  reviewCount: Math.max(cur.reviewCount || 0, incoming.reviewCount || 0, combinedHist.length),
                  totalTimeSpent: Math.max(cur.totalTimeSpent || 0, incoming.totalTimeSpent || 0)
                };
              }
            });
            if (repo) repo.saveUserStates(merged, ctx);
            else storage.setItem(STORAGE_KEYS.USER_STATES, JSON.stringify(merged));
          }
        }

        // 2. Exam History
        if (payload.examHistory || payload.monthlyTestHistory) {
          const incomingExams = payload.examHistory || payload.monthlyTestHistory;
          const getExamKey = (e, idx) => e && (e.testId || e.id || `${e.date || 'd'}_${e.percentage ?? e.score ?? idx}`);
          if (mergeMode === 'replace') {
            if (repo) repo.saveExamHistory(incomingExams, ctx);
            else storage.setItem(STORAGE_KEYS.EXAM_HISTORY, JSON.stringify(incomingExams));
          } else {
            const curExams = repo ? (repo.getExamHistory(ctx) || []) : (storage.getItem(STORAGE_KEYS.EXAM_HISTORY) ? JSON.parse(storage.getItem(STORAGE_KEYS.EXAM_HISTORY)) : []);
            const seenIds = new Set(curExams.map(getExamKey));
            const mergedExams = [...curExams];
            incomingExams.forEach((e, idx) => {
              const eId = getExamKey(e, idx);
              if (!seenIds.has(eId)) {
                mergedExams.push(e);
                seenIds.add(eId);
              }
            });
            if (repo) repo.saveExamHistory(mergedExams, ctx);
            else storage.setItem(STORAGE_KEYS.EXAM_HISTORY, JSON.stringify(mergedExams));
          }
        }

        // 3. Mock History
        if (payload.mockHistory) {
          const incomingMocks = payload.mockHistory;
          const getMockKey = (m, idx) => m && (m.id || m.sessionId || `${m.completedAt || m.startTime || 'm'}_${m.overallPercentage ?? idx}`);
          if (mergeMode === 'replace') {
            if (repo) repo.saveMockHistory(incomingMocks, ctx);
            else storage.setItem(STORAGE_KEYS.MOCK_HISTORY, JSON.stringify(incomingMocks));
          } else {
            const curMocks = repo ? (repo.getMockHistory(ctx) || []) : (storage.getItem(STORAGE_KEYS.MOCK_HISTORY) ? JSON.parse(storage.getItem(STORAGE_KEYS.MOCK_HISTORY)) : []);
            const seenIds = new Set(curMocks.map(getMockKey));
            const mergedMocks = [...curMocks];
            incomingMocks.forEach((m, idx) => {
              const mId = getMockKey(m, idx);
              if (!seenIds.has(mId)) {
                mergedMocks.push(m);
                seenIds.add(mId);
              }
            });
            if (repo) repo.saveMockHistory(mergedMocks, ctx);
            else storage.setItem(STORAGE_KEYS.MOCK_HISTORY, JSON.stringify(mergedMocks));
          }
        }

        // 4. Failures
        if (payload.failures) {
          if (mergeMode === 'replace') {
            if (repo) repo.saveFailures(payload.failures, ctx);
            else storage.setItem(STORAGE_KEYS.FAILURES, JSON.stringify(payload.failures));
          } else {
            const curF = repo ? (repo.getFailures(ctx) || {}) : (storage.getItem(STORAGE_KEYS.FAILURES) ? JSON.parse(storage.getItem(STORAGE_KEYS.FAILURES)) : {});
            const mergedF = { ...curF, ...payload.failures };
            if (repo) repo.saveFailures(mergedF, ctx);
            else storage.setItem(STORAGE_KEYS.FAILURES, JSON.stringify(mergedF));
          }
        }

        // 5. Gamification
        if (payload.gamification) {
          if (mergeMode === 'replace') {
            if (repo) repo.saveGamification(payload.gamification, ctx);
            else storage.setItem(STORAGE_KEYS.GAMIFICATION, JSON.stringify(payload.gamification));
          } else {
            const curG = repo ? (repo.getGamification(ctx) || {}) : (storage.getItem(STORAGE_KEYS.GAMIFICATION) ? JSON.parse(storage.getItem(STORAGE_KEYS.GAMIFICATION)) : {});
            const incG = payload.gamification || {};
            const mergedG = {
              ...curG,
              ...incG,
              xp: Math.max(curG.xp || 0, incG.xp || 0),
              level: Math.max(curG.level || 1, incG.level || 1),
              streak: Math.max(curG.streak || 0, incG.streak || 0),
              badgesUnlocked: { ...(curG.badgesUnlocked || {}), ...(incG.badgesUnlocked || {}) }
            };
            if (repo) repo.saveGamification(mergedG, ctx);
            else storage.setItem(STORAGE_KEYS.GAMIFICATION, JSON.stringify(mergedG));
          }
        }

        // 6. Roadmap (smart union merge in merge mode so day completions, study time, and Later items aren't clobbered)
        if (payload.roadmapProgress || payload.roadmap) {
          const rm = payload.roadmapProgress || payload.roadmap;
          const existingRm = repo ? repo.getRoadmapProgress(ctx) : (storage.getItem(STORAGE_KEYS.ROADMAP) ? JSON.parse(storage.getItem(STORAGE_KEYS.ROADMAP)) : null);
          const effectiveStates = this.getUserStates(ctx);
          const nextRm = (mergeMode === 'merge' && existingRm)
            ? mergeRoadmapProgress(existingRm, rm, effectiveStates)
            : rm;
          if (repo) repo.saveRoadmapProgress(nextRm, ctx);
          else storage.setItem(STORAGE_KEYS.ROADMAP, JSON.stringify(nextRm));
        }

        // 7. Problems Catalog (custom problems preserved)
        if (Array.isArray(payload.problems) && payload.problems.length > 0) {
          if (mergeMode === 'replace') {
            if (repo) repo.saveProblems(payload.problems, ctx);
            else storage.setItem(STORAGE_KEYS.PROBLEMS, JSON.stringify(payload.problems));
          } else {
            const curProbs = repo ? (repo.getProblems(ctx) || []) : (storage.getItem(STORAGE_KEYS.PROBLEMS) ? JSON.parse(storage.getItem(STORAGE_KEYS.PROBLEMS)) : []);
            const seenPids = new Set(curProbs.map(p => p && p.id).filter(Boolean));
            const mergedProbs = [...curProbs];
            payload.problems.forEach(p => {
              if (p && p.id && !seenPids.has(p.id)) {
                mergedProbs.push(p);
                seenPids.add(p.id);
              }
            });
            if (repo) repo.saveProblems(mergedProbs, ctx);
            else storage.setItem(STORAGE_KEYS.PROBLEMS, JSON.stringify(mergedProbs));
          }
        }

        // 8. Settings (preserve local API key when sanitized backup has empty aiApiKey)
        if (payload.settings && typeof payload.settings === 'object') {
          const curSettings = this.getSettings(ctx);
          const nextSettings = mergeMode === 'replace'
            ? { ...DEFAULT_SETTINGS, ...payload.settings, aiApiKey: payload.settings.aiApiKey || curSettings.aiApiKey || '' }
            : { ...curSettings, ...payload.settings, aiApiKey: payload.settings.aiApiKey || curSettings.aiApiKey || '' };
          this.saveSettings(nextSettings, ctx);
        }

        return { success: true };
      } catch (e) {
        console.error('Error applying import bundle:', e);
        return { success: false, error: e.message };
      }
    },

    /**
     * Build Safe URL Hash for sync with metadata preservation
     */
    generateSafeSyncHash() {
      const userStates = this.getUserStates();
      const compressed = {};
      Object.keys(userStates).forEach(id => {
        const s = userStates[id];
        if (s && s.lastReviewed) {
          compressed[id] = [
            s.stage || 1,
            s.lastRating || 'medium',
            s.lastConfidence || s.confidence || 3,
            s.nextReviewDate || '',
            s.isMastered ? 1 : 0,
            s.lastReviewed,
            s.intervalDays || s.interval || 1,
            s.hintsUsed ? 1 : 0,
            s.stability || 1,
            s.difficultyEst || 5
          ];
        }
      });

      const payload = {
        v: 2,
        t: Date.now(),
        s: compressed
      };

      const _safeBtoa = (str) => {
        if (typeof btoa !== 'undefined') return btoa(str);
        if (typeof Buffer !== 'undefined') return Buffer.from(str, 'binary').toString('base64');
        return '';
      };
      const jsonStr = JSON.stringify(payload);
      return _safeBtoa(encodeURIComponent(jsonStr));
    },

    /**
     * Decode and restore Safe URL Hash
     */
    parseSafeSyncHash(hashStr) {
      try {
        const _safeAtob = (b64) => {
          if (typeof atob !== 'undefined') return atob(b64);
          if (typeof Buffer !== 'undefined') return Buffer.from(b64, 'base64').toString('binary');
          return '';
        };
        const clean = hashStr.replace(/^#sync=/, '').trim();
        const decoded = decodeURIComponent(_safeAtob(clean));
        const payload = JSON.parse(decoded);

        if (!payload || !payload.s) {
          return { valid: false, error: 'Invalid sync hash data' };
        }

        const restoredStates = {};
        Object.keys(payload.s).forEach(id => {
          const arr = payload.s[id];
          const revDate = arr[5] || new Date(payload.t).toISOString();
          const intervalVal = Number(arr[6] || 1);
          const hintsVal = arr[7] === 1;
          restoredStates[id] = {
            status: arr[4] === 1 ? 'mastered' : 'scheduled',
            solved: arr[1] !== 'failed',
            stage: arr[0],
            lastRating: arr[1],
            confidence: arr[2],
            lastConfidence: arr[2],
            nextReviewDate: arr[3],
            isMastered: arr[4] === 1,
            interval: intervalVal,
            intervalDays: intervalVal,
            hintsUsed: hintsVal,
            stability: Number(arr[8] || 1),
            difficultyEst: Number(arr[9] || 5),
            lastReviewed: revDate,
            reviewCount: 1,
            history: [{
              date: revDate,
              rating: arr[1],
              confidence: arr[2],
              stage: arr[0],
              intervalDays: intervalVal,
              hintsUsed: hintsVal
            }]
          };
        });

        return { valid: true, timestamp: payload.t, count: Object.keys(restoredStates).length, states: restoredStates };
      } catch (e) {
        return { valid: false, error: 'Failed to decode sync code: ' + e.message };
      }
    }
  };

  if (typeof window !== 'undefined') {
    window.StorageEngine = StorageEngine;
    StorageEngine.init();
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = StorageEngine;
  }
})();

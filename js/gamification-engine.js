/**
 * AlgoRecall 2.0 - Mastery-Based Gamification Engine
 * Rewards authentic independent learning, delayed recall, and pattern consistency.
 * Includes Streak Shield protection for planned rest days.
 */

(function () {
  'use strict';

  const STORAGE_KEY_GAMIFICATION = 'algorecall_gamification_v2';

  const LEVELS = [
    { level: 1, title: 'Novice Coder', xpRequired: 0, icon: 'fa-seedling' },
    { level: 2, title: 'Warm-Up', xpRequired: 150, icon: 'fa-book-open' },
    { level: 3, title: 'Consistent', xpRequired: 400, icon: 'fa-fire' },
    { level: 4, title: 'Problem Solver', xpRequired: 800, icon: 'fa-code-branch' },
    { level: 5, title: 'Pattern Builder', xpRequired: 1400, icon: 'fa-layer-group' },
    { level: 6, title: 'Sharp Thinker', xpRequired: 2200, icon: 'fa-brain' },
    { level: 7, title: 'Strong Recall', xpRequired: 3500, icon: 'fa-bolt' },
    { level: 8, title: 'Solid Coder', xpRequired: 5500, icon: 'fa-shield-halved' },
    { level: 9, title: 'Interview Ready', xpRequired: 8000, icon: 'fa-award' },
    { level: 10, title: 'SDE Ready 🚀', xpRequired: 12000, icon: 'fa-crown' }
  ];

  const BADGES = [
    { id: 'first_independent', title: 'First Independent Solve', description: 'Solved a problem with confidence 4+ and zero hints.', icon: 'fa-circle-check', color: '#10b981' },
    { id: 'first_delayed_recall', title: 'Memory Champion', description: 'Successfully retained a problem on Spaced Repetition Stage 2+.', icon: 'fa-brain', color: '#8b5cf6' },
    { id: 'streak_3', title: 'Consistency Triad', description: 'Logged practice sessions 3 days in a row.', icon: 'fa-fire', color: '#f59e0b' },
    { id: 'streak_7', title: 'Weekly Warrior', description: 'Logged practice sessions 7 days in a row.', icon: 'fa-bolt', color: '#ef4444' },
    { id: 'pattern_pioneer', title: 'Pattern Pioneer', description: 'Mastered 3 distinct canonical algorithmic patterns.', icon: 'fa-code-fork', color: '#38bdf8' },
    { id: 'mock_victor', title: 'Mock Interview Victor', description: 'Completed a full timed mock interview with Grade A or higher.', icon: 'fa-award', color: '#ec4899' },
    { id: 'zero_hint_streak', title: 'Pure Recall Streak', description: 'Completed 5 consecutive problem reviews without hints.', icon: 'fa-lightbulb', color: '#10b981' },
    { id: 'ten_mastered', title: 'Double Digit Mastery', description: 'Graduated 10 problems to permanent Mastered status.', icon: 'fa-trophy', color: '#fbbf24' }
  ];

  const getLocalStorage = () => {
    try {
      if (typeof localStorage !== 'undefined') return localStorage;
      if (typeof global !== 'undefined' && global.localStorage) return global.localStorage;
    } catch (_) {}
    return null;
  };

  const getRepo = () => {
    try {
      if (typeof window !== 'undefined' && window.LearnerRepository) return window.LearnerRepository;
      if (typeof require !== 'undefined') return require('./learner-repository');
    } catch (_) {}
    return null;
  };

  const GamificationEngine = {
    LEVELS,
    BADGES,

    /**
     * Get or initialize gamification progress
     */
    getProgress(ctx) {
      const weekKey = (() => {
        const now = new Date();
        const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
        d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
        const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
        const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
        return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
      })();

      let parsed = null;
      try {
        const repo = getRepo();
        if (repo) {
          const stored = repo.getGamification(ctx);
          if (stored) parsed = stored;
        } else {
          const storage = getLocalStorage();
          const raw = storage ? storage.getItem(STORAGE_KEY_GAMIFICATION) : null;
          if (raw) parsed = JSON.parse(raw);
        }
      } catch (e) {
        console.error('Error loading gamification progress:', e);
      }

      if (parsed) {
        if (!Array.isArray(parsed.weeklyQuests) || parsed.weeklyQuests.length === 0 ||
            (parsed.weeklyQuestWeek && parsed.weeklyQuestWeek !== weekKey)) {
          parsed.weeklyQuestWeek = weekKey;
          parsed.weeklyQuests = [
            { id: 'quest_1', title: 'Complete 3 Independent Solves', target: 3, current: 0, completed: false, xpReward: 100 },
            { id: 'quest_2', title: 'Review 5 Spaced Repetitions', target: 5, current: 0, completed: false, xpReward: 150 },
            { id: 'quest_3', title: 'Complete 1 Mock Interview Round', target: 1, current: 0, completed: false, xpReward: 200 }
          ];
        } else if (!parsed.weeklyQuestWeek) {
          parsed.weeklyQuestWeek = weekKey;
        }
        return parsed;
      }

      return {
        xp: 0,
        level: 1,
        streak: 0,
        badgesUnlocked: {},
        streakShieldsAvailable: 1, // 1 shield default
        lastShieldUsedDate: null,
        weeklyQuestWeek: weekKey,
        weeklyQuests: [
          { id: 'quest_1', title: 'Complete 3 Independent Solves', target: 3, current: 0, completed: false, xpReward: 100 },
          { id: 'quest_2', title: 'Review 5 Spaced Repetitions', target: 5, current: 0, completed: false, xpReward: 150 },
          { id: 'quest_3', title: 'Complete 1 Mock Interview Round', target: 1, current: 0, completed: false, xpReward: 200 }
        ]
      };
    },

    /**
     * Save progress
     */
    saveProgress(progress, ctx) {
      try {
        const repo = getRepo();
        if (repo) {
          repo.saveGamification(progress, ctx);
          return;
        }
        const storage = getLocalStorage();
        if (storage) {
          storage.setItem(STORAGE_KEY_GAMIFICATION, JSON.stringify(progress));
        }
      } catch (e) {
        console.error('Error saving gamification progress:', e);
      }
    },

    /**
     * Award XP for authentic learning event
     * @param {string} eventType - 'independent_solve' | 'delayed_recall' | 'mock_interview' | 'pattern_mastery'
     * @param {number} customXP 
     */
    awardXP(eventType, customXP = null) {
      const progress = this.getProgress();
      let earned = customXP || 0;

      if (!customXP) {
        if (eventType === 'independent_solve') earned = 50;
        else if (eventType === 'delayed_recall') earned = 75;
        else if (eventType === 'mock_interview') earned = 150;
        else if (eventType === 'pattern_mastery') earned = 200;
        else earned = 25;
      }

      progress.xp += earned;

      // Progress weekly quests on authentic learning events
      if (Array.isArray(progress.weeklyQuests)) {
        const questEventMap = {
          independent_solve: 'quest_1',
          delayed_recall: 'quest_2',
          review: 'quest_2',
          mock_interview: 'quest_3'
        };
        const targetQuestId = questEventMap[eventType];
        if (targetQuestId) {
          const q = progress.weeklyQuests.find(item => item && item.id === targetQuestId);
          if (q) {
            q.current = (q.current || 0) + 1;
            if (!q.completed && q.current >= (q.target || 1)) {
              q.completed = true;
              const bonus = Number(q.xpReward || 0);
              if (bonus > 0) progress.xp += bonus;
            }
          }
        }
      }

      // Calculate current level
      let currentLevel = 1;
      for (let i = LEVELS.length - 1; i >= 0; i--) {
        if (progress.xp >= LEVELS[i].xpRequired) {
          currentLevel = LEVELS[i].level;
          break;
        }
      }
      progress.level = currentLevel;

      this.saveProgress(progress);
      return { earned, totalXP: progress.xp, level: currentLevel };
    },

    /**
     * Deterministically recompute XP and level from actual solved/reviewed progress
     * so XP never inflates from repeated re-ratings or stays stale after unsolve/remove-all.
     */
    recomputeXP(allProblems = [], userStates = {}, mockHistory = [], ctx) {
      const progress = this.getProgress(ctx);
      const probMap = new Map((Array.isArray(allProblems) ? allProblems : []).filter(p => p && p.id).map(p => [p.id, p]));
      const diffXP = { Easy: 10, Medium: 20, Hard: 35 };

      let totalXP = 0;
      Object.entries(userStates || {}).forEach(([probId, st]) => {
        if (!st) return;
        const isSolved = Boolean((st.solved || st.lastReviewed) && st.lastRating !== 'failed');
        if (!isSolved) return;

        const prob = probMap.get(probId);
        const diff = (prob && prob.difficulty) || st.difficulty || 'Medium';
        totalXP += diffXP[diff] || 20;

        // Independent solve bonus (no hints, confidence >= 4, not skip_revision)
        const conf = typeof st.confidence === 'number' ? st.confidence : (typeof st.lastConfidence === 'number' ? st.lastConfidence : 3);
        if (!st.skipRevision && !st.hintsUsed && conf >= 4) {
          totalXP += 5;
        }

        // Genuine delayed recall review bonus (capped at 3 per problem to prevent farming)
        if (!st.skipRevision && Array.isArray(st.history) && st.history.length > 1) {
          const validFollowups = st.history.slice(1).filter(h => h && !h.hintsUsed && h.rating !== 'failed').length;
          totalXP += Math.min(3, validFollowups) * 10;
        }

        // Mastery bonus
        if (st.isMastered) {
          totalXP += 50;
        }
      });

      // Completed mock interviews
      (Array.isArray(mockHistory) ? mockHistory : []).forEach(m => {
        if (!m) return;
        totalXP += 40;
        if ((m.overallPercentage || m.scorePercentage || 0) >= 75) totalXP += 20;
      });

      let currentLevel = 1;
      for (let i = LEVELS.length - 1; i >= 0; i--) {
        if (totalXP >= LEVELS[i].xpRequired) {
          currentLevel = LEVELS[i].level;
          break;
        }
      }

      if (progress.xp !== totalXP || progress.level !== currentLevel) {
        progress.xp = totalXP;
        progress.level = currentLevel;
        this.saveProgress(progress, ctx);
      }
      return { xp: totalXP, level: currentLevel, progress };
    },

    /**
     * Evaluate and unlock achievement badges based on user state
     */
    evaluateBadges(allProblems = [], userStates = {}, mockHistory = []) {
      const progress = this.getProgress();
      if (!progress.badgesUnlocked || typeof progress.badgesUnlocked !== 'object') {
        progress.badgesUnlocked = {};
      }
      const newlyUnlocked = [];
      const probMap = new Map((allProblems || []).map(p => [p.id, p]));

      let independentCount = 0;
      let delayedRecallCount = 0;
      let masteredCount = 0;
      let maxZeroHintStreak = 0;
      const masteredPatterns = new Set();
      const activeDayKeys = new Set();
      const chronologicalEvents = [];

      const toLocalDayKey = (raw) => {
        if (!raw) return null;
        if (typeof raw === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.trim())) return raw.trim();
        const d = new Date(raw);
        if (isNaN(d.getTime())) return null;
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      };

      Object.entries(userStates || {}).forEach(([probId, s]) => {
        if (!s || !s.lastReviewed) return;
        const conf = typeof s.confidence === 'number' ? s.confidence : (typeof s.lastConfidence === 'number' ? s.lastConfidence : 3);
        if (!s.hintsUsed && conf >= 4 && s.lastRating !== 'failed') independentCount++;
        if (s.isMastered) {
          masteredCount++;
          const prob = probMap.get(probId);
          const pat = (prob && (prob.pattern || prob.topic)) || s.pattern || s.topic;
          if (pat) masteredPatterns.add(pat);
        }
        if (s.stage >= 2 && s.lastRating !== 'failed') delayedRecallCount++;
        if ((s.independentStreak || 0) > maxZeroHintStreak) {
          maxZeroHintStreak = s.independentStreak;
        }

        const lrKey = toLocalDayKey(s.lastReviewed);
        if (lrKey) activeDayKeys.add(lrKey);

        if (Array.isArray(s.history)) {
          s.history.forEach(h => {
            if (!h) return;
            const hk = toLocalDayKey(h.date || h.reviewedAt);
            if (hk) activeDayKeys.add(hk);
            chronologicalEvents.push({
              ts: h.date ? new Date(h.date).getTime() : 0,
              hintsUsed: Boolean(h.hintsUsed),
              failed: h.rating === 'failed'
            });
          });
        }
      });

      // Evaluate max zero-hint consecutive review run
      chronologicalEvents.sort((a, b) => (a.ts || 0) - (b.ts || 0));
      let curZeroRun = 0;
      chronologicalEvents.forEach(ev => {
        if (!ev.hintsUsed && !ev.failed) {
          curZeroRun++;
          if (curZeroRun > maxZeroHintStreak) maxZeroHintStreak = curZeroRun;
        } else {
          curZeroRun = 0;
        }
      });

      // Evaluate consecutive study day streak
      const sortedDays = Array.from(activeDayKeys).sort();
      let maxDayStreak = sortedDays.length > 0 ? 1 : 0;
      let curDayStreak = sortedDays.length > 0 ? 1 : 0;
      for (let i = 1; i < sortedDays.length; i++) {
        const [y1, m1, d1] = sortedDays[i - 1].split('-').map(Number);
        const [y2, m2, d2] = sortedDays[i].split('-').map(Number);
        const prevMs = new Date(y1, m1 - 1, d1).getTime();
        const curMs = new Date(y2, m2 - 1, d2).getTime();
        const diffDays = Math.round((curMs - prevMs) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          curDayStreak++;
          if (curDayStreak > maxDayStreak) maxDayStreak = curDayStreak;
        } else if (diffDays > 1) {
          curDayStreak = 1;
        }
      }
      const bestStreak = Math.max(maxDayStreak, progress.streak || 0);
      let stateChanged = false;
      if (curDayStreak !== (progress.streak || 0) && sortedDays.length > 0) {
        progress.streak = curDayStreak;
        stateChanged = true;
      }

      const unlock = (id) => {
        if (!progress.badgesUnlocked[id]) {
          progress.badgesUnlocked[id] = new Date().toISOString();
          newlyUnlocked.push(id);
          stateChanged = true;
        }
      };

      if (independentCount >= 1) unlock('first_independent');
      if (delayedRecallCount >= 1) unlock('first_delayed_recall');
      if (bestStreak >= 3) unlock('streak_3');
      if (bestStreak >= 7) unlock('streak_7');
      if (masteredPatterns.size >= 3) unlock('pattern_pioneer');
      if (maxZeroHintStreak >= 5) unlock('zero_hint_streak');
      if (masteredCount >= 10) unlock('ten_mastered');

      const hasGoodMock = (mockHistory || []).some(m => (m.overallPercentage || m.scorePercentage || 0) >= 75);
      if (hasGoodMock) unlock('mock_victor');

      if (stateChanged) {
        this.saveProgress(progress);
      }

      return {
        progress,
        newlyUnlocked
      };
    },

    /**
     * Calculate Level Progress Percentage to next tier
     */
    getLevelProgress(xp) {
      let currentTier = LEVELS[0];
      let nextTier = LEVELS[1];

      for (let i = 0; i < LEVELS.length; i++) {
        if (xp >= LEVELS[i].xpRequired) {
          currentTier = LEVELS[i];
          nextTier = LEVELS[i + 1] || null;
        } else {
          break;
        }
      }

      if (!nextTier) {
        return { currentLevel: currentTier.level, title: currentTier.title, percent: 100, xpToNext: 0 };
      }

      const range = nextTier.xpRequired - currentTier.xpRequired;
      const progressInRange = xp - currentTier.xpRequired;
      const percent = Math.min(100, Math.round((progressInRange / range) * 100));

      return {
        currentLevel: currentTier.level,
        title: currentTier.title,
        icon: currentTier.icon,
        percent: percent,
        xpCurrent: xp,
        xpToNext: nextTier.xpRequired - xp,
        nextTitle: nextTier.title
      };
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = GamificationEngine;
  }
  if (typeof window !== 'undefined') {
    window.GamificationEngine = GamificationEngine;
  }
})();

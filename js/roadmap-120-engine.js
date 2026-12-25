/**
 * AlgoRecall 2.0 - Production-Ready 120-Day DSA Roadmap Engine & Editor
 * 
 * Supports:
 * - Three Independent Learning Streams:
 *   - Stream A: Current Learning (Graphs -> Greedy -> Recursion/Backtracking -> Trees/BST -> DP -> Mixed)
 *   - Stream B: Foundation Revision (Maths, Arrays, Strings, Two Pointers, Linked Lists, etc.)
 *   - Stream C: Spaced Repetition System (Direct SRSEngine live due reviews, invariant to roadmap edits)
 * - Flexible Day Operations:
 *   - Insert Blank Buffer Days (with notes/reason, shifts sequence, preserves task identity)
 *   - Shift Mode (aligned or independent streams, preserves completed work & timestamps)
 *   - Condense Mode (recalculates remaining workload, preserves prerequisites, combines compatible tasks, realistic trade-off analysis)
 *   - Move & Reorder (tasks or entire days, accessible controls + drag/drop, prerequisite checks)
 *   - Edit Any Day (topics, subtopics, problem targets, custom topics, notes, priorities)
 *   - Split, Merge, Skip, Replace (with audit trail, never marks skipped as mastered)
 *   - Extend Beyond 120 Days (day 121+, cyclical revisions, mock blocks, repair cycles)
 *   - Undo & Change History (bounded 30-op stack, reverts plan without touching solved history)
 * - Authoritative Recommendation Integration:
 *   - Single authoritative daily resolver with conflict detection and suggestions
 *   - Scheduling preference: 'roadmap_aligned' (default), 'adaptive', 'manual'
 */

(function () {
  'use strict';

  // Environment helpers
  const getSRSEngine = () => {
    try {
      if (typeof window !== 'undefined' && window.SRSEngine) return window.SRSEngine;
      if (typeof global !== 'undefined' && global.SRSEngine) return global.SRSEngine;
      if (typeof require !== 'undefined') return require('./srs-engine');
    } catch (_) { }
    return null;
  };

  const getRevisionEligibilityEngine = () => {
    try {
      if (typeof window !== 'undefined' && window.RevisionEligibilityEngine) return window.RevisionEligibilityEngine;
      if (typeof global !== 'undefined' && global.RevisionEligibilityEngine) return global.RevisionEligibilityEngine;
      if (typeof require !== 'undefined') return require('./revision-eligibility-engine');
    } catch (_) { }
    return null;
  };

  const getGraphEngine = () => {
    try {
      if (typeof window !== 'undefined' && window.GraphEngine) return window.GraphEngine;
      if (typeof global !== 'undefined' && global.GraphEngine) return global.GraphEngine;
      if (typeof require !== 'undefined') return require('./graph-engine');
    } catch (_) { }
    return null;
  };

  const getRecommendationEngine = () => {
    try {
      if (typeof window !== 'undefined' && window.RecommendationEngine) return window.RecommendationEngine;
      if (typeof global !== 'undefined' && global.RecommendationEngine) return global.RecommendationEngine;
      if (typeof require !== 'undefined') return require('./recommendation-engine');
    } catch (_) { }
    return null;
  };

  const getCurriculumData = () => {
    try {
      if (typeof window !== 'undefined' && window.RoadmapCurriculumData) return window.RoadmapCurriculumData;
      if (typeof global !== 'undefined' && global.RoadmapCurriculumData) return global.RoadmapCurriculumData;
      if (typeof require !== 'undefined') return require('./data/roadmap-120-curriculum');
    } catch (_) { }
    return null;
  };

  const toLocalDateString = (d = new Date()) => {
    const yr = d.getFullYear();
    const mo = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${yr}-${mo}-${day}`;
  };

  const parseLocalYMD = (dateInput) => {
    if (!dateInput) return null;
    if (dateInput instanceof Date) {
      return isNaN(dateInput.getTime()) ? null : new Date(dateInput.getFullYear(), dateInput.getMonth(), dateInput.getDate());
    }
    const m = String(dateInput).trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    const parsed = new Date(dateInput);
    return isNaN(parsed.getTime()) ? null : new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
  };

  const generateId = (prefix = 'id') => {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  };

  const deepClone = (typeof CoreUtils !== 'undefined' && CoreUtils.deepClone) ||
    (typeof window !== 'undefined' && window.CoreUtils && window.CoreUtils.deepClone) ||
    ((obj) => {
      if (obj === null || typeof obj !== 'object') return obj;
      return JSON.parse(JSON.stringify(obj));
    });

  // 120-Day Baseline Blueprint Definition
  // Primary authority is RoadmapCurriculumData (js/data/roadmap-120-curriculum.js)
  // Strict Unmixed Topic Ordering:
  // Stream A: Graphs (1-30) -> Binary Trees & BST (31-55) -> DP (56-85) -> Recursion (86-95) -> Greedy (96-105) -> Heap (106-113) -> Tries (114-120)
  // Stream B: Maths (1-10) -> Arrays (11-24) -> Strings (25-34) -> Window (35-44) -> Sorting (45-50) -> BS (51-60) -> LL (61-70) -> Stack (71-80) -> Bit (81-86) -> Recursion (87-94) -> Trees (95-104) -> Heap (105-109) -> Graphs (110-114) -> DP (115-118) -> Greedy (119-120)

  const getStreamABlueprint = (dayNum) => {
    const cData = getCurriculumData();
    if (cData && typeof cData.getStreamADay === 'function') {
      return cData.getStreamADay(dayNum);
    }
    let topic = 'Binary Trees & BST';
    let subtopic = 'Binary Tree & BST Traversals and Patterns';
    if (dayNum > 18 && dayNum <= 41) {
      topic = 'Graphs';
      subtopic = 'Graph Representation, BFS, DFS & Cycles';
    } else if (dayNum > 41 && dayNum <= 64) {
      topic = 'Dynamic Programming';
      subtopic = 'DP State Transitions, 1D/2D & Tabulation';
    } else if (dayNum > 64 && dayNum <= 76) {
      topic = 'Greedy & Intervals';
      subtopic = 'Greedy Choices & Interval Scheduling';
    } else if (dayNum > 76 && dayNum <= 90) {
      topic = 'Recursion & Backtracking';
      subtopic = 'Backtracking, Tries & Advanced Patterns';
    } else if (dayNum > 90) {
      topic = 'Final Revision & Mock Phase';
      subtopic = 'Comprehensive Review, Mock Interviews & Weak-Area Repair';
    }
    if (dayNum > 30 && dayNum <= 55) {
      topic = 'Binary Trees & BST';
      subtopic = 'Binary Tree & BST Traversals and Patterns';
    } else if (dayNum > 55 && dayNum <= 85) {
      topic = 'Dynamic Programming';
      subtopic = 'DP State Transitions & Tabulation';
    } else if (dayNum > 85 && dayNum <= 95) {
      topic = 'Recursion & Backtracking';
      subtopic = 'Recursive Decision Trees & Pruning';
    } else if (dayNum > 95 && dayNum <= 105) {
      topic = 'Greedy & Intervals';
      subtopic = 'Greedy Choices & Interval Scheduling';
    } else if (dayNum > 105 && dayNum <= 113) {
      topic = 'Heap / Priority Queue';
      subtopic = 'Priority Queue Operations & Top-K';
    } else if (dayNum > 113) {
      topic = 'Tries';
      subtopic = 'Trie Prefix Trees & Assessment';
    }
    return {
      dayNumber: dayNum,
      topic,
      subtopic,
      objectives: `Master core ${topic} concepts and interview patterns.`,
      suggestedProblemIds: [],
      targetCount: 3,
      estimatedMinutes: 60
    };
  };

  const getStreamBBlueprint = (dayNum) => {
    const cData = getCurriculumData();
    if (cData && typeof cData.getStreamBDay === 'function') {
      return cData.getStreamBDay(dayNum);
    }
    let topic = 'Basics & Math';
    if (dayNum > 10 && dayNum <= 24) topic = 'Arrays & Hashing';
    else if (dayNum > 24 && dayNum <= 34) topic = 'Strings';
    else if (dayNum > 34 && dayNum <= 44) topic = 'Sliding Window & Two Pointers';
    else if (dayNum > 44 && dayNum <= 50) topic = 'Sorting';
    else if (dayNum > 50 && dayNum <= 60) topic = 'Binary Search';
    else if (dayNum > 60 && dayNum <= 70) topic = 'Linked List';
    else if (dayNum > 70 && dayNum <= 80) topic = 'Stack & Queue';
    else if (dayNum > 80 && dayNum <= 86) topic = 'Bit Manipulation';
    else if (dayNum > 86 && dayNum <= 94) topic = 'Recursion & Backtracking';
    else if (dayNum > 94 && dayNum <= 104) topic = 'Binary Trees & BST';
    else if (dayNum > 104 && dayNum <= 109) topic = 'Heap / Priority Queue';
    else if (dayNum > 109 && dayNum <= 114) topic = 'Graphs';
    else if (dayNum > 114 && dayNum <= 118) topic = 'Dynamic Programming';
    else if (dayNum > 118) topic = 'Greedy & Intervals';

    return {
      dayNumber: dayNum,
      topic,
      subtopic: `Foundation revision: ${topic}`,
      objectives: `Consolidate key algorithmic insights for ${topic}.`,
      suggestedProblemIds: [],
      targetCount: 2,
      estimatedMinutes: 35
    };
  };

  const Roadmap120Engine = {
    SCHEMA_VERSION: 9,
    DUAL_STREAM_MODE: 'connected', // v9: Buffer days distributed every 7 learning days
    BUFFER_CALENDAR_DAYS: new Set([8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88]),
    DEFAULT_TOTAL_DAYS: 120,
    MAX_HISTORY_ENTRIES: 30,
    DEFAULT_STREAM_A_TOPICS: [
      'Binary Trees & BST',
      'Graphs',
      'Dynamic Programming',
      'Recursion & Backtracking',
      'Greedy & Intervals',
      'Heap / Priority Queue',
      'Tries'
    ],
    DEFAULT_STREAM_B_TOPICS: [
      'Arrays & Hashing',
      'Binary Search',
      'Linked List',
      'Stack & Queue',
      'Heap / Priority Queue',
      'Recursion & Backtracking',
      'Mixed Weak Topics',
      'Basics & Math',
      'Sorting',
      'Strings',
      'Sliding Window & Two Pointers',
      'Bit Manipulation',
      'Binary Trees & BST',
      'Graphs',
      'Dynamic Programming',
      'Greedy & Intervals',
      'Tries'
    ],

    /**
     * Normalize roadmap objects and days with standard getters and metadata aliases
     */
    normalizeRoadmap(roadmap) {
      if (!roadmap || !Array.isArray(roadmap.days)) return roadmap;

      if (!roadmap.metadata) {
        roadmap.metadata = {};
      }
      roadmap.metadata.totalDays = roadmap.days.length;
      roadmap.metadata.activeTrack = 'dsa_120';
      roadmap.metadata.createdAt = roadmap.createdAt || new Date().toISOString();

      roadmap.days.forEach(d => {
        if (!Object.getOwnPropertyDescriptor(d, 'dayNumber')?.get) {
          delete d.dayNumber;
          Object.defineProperty(d, 'dayNumber', {
            get() { return this.sequenceIndex; },
            set(v) { this.sequenceIndex = v; },
            configurable: true,
            enumerable: true
          });
        }
        if (!Object.getOwnPropertyDescriptor(d, 'isBufferDay')?.get) {
          delete d.isBufferDay;
          Object.defineProperty(d, 'isBufferDay', {
            get() { return this.dayType === 'buffer'; },
            set(v) { this.dayType = v ? 'buffer' : 'learning'; },
            configurable: true,
            enumerable: true
          });
        }
        if (!Object.getOwnPropertyDescriptor(d, 'isCompleted')?.get) {
          const initialCompleted = d.isCompleted;
          delete d.isCompleted;
          Object.defineProperty(d, 'isCompleted', {
            get() {
              if (this._isCompleted !== undefined) return this._isCompleted;
              return (this.tasks && this.tasks.length > 0) ? this.tasks.every(t => t.status === 'completed' || t.status === 'skipped') : false;
            },
            set(v) {
              this._isCompleted = !!v;
              if (Array.isArray(this.tasks)) {
                this.tasks.forEach(t => { t.status = v ? 'completed' : 'pending'; });
              }
            },
            configurable: true,
            enumerable: true
          });
          if (initialCompleted !== undefined) d._isCompleted = !!initialCompleted;
        }
        if (!Object.getOwnPropertyDescriptor(d, 'streams')?.get) {
          delete d.streams;
          Object.defineProperty(d, 'streams', {
            get() {
              const streamA = (this.tasks || []).find(t => t.stream === 'current_learning');
              const streamB = (this.tasks || []).find(t => t.stream === 'foundation_revision');
              return {
                current_learning: streamA ? {
                  get topic() { return streamA.topicId; },
                  set topic(v) { streamA.topicId = v; },
                  get subtopic() { return streamA.subtopicId; },
                  set subtopic(v) { streamA.subtopicId = v; },
                  get learningObjectives() { return streamA.objectives; },
                  set learningObjectives(v) { streamA.objectives = v; },
                  get targetCount() { return streamA.targetCount; },
                  set targetCount(v) { streamA.targetCount = v; },
                  get estimatedMinutes() { return streamA.estimatedMinutes; },
                  set estimatedMinutes(v) { streamA.estimatedMinutes = v; },
                  get status() { return streamA.status; },
                  set status(v) { streamA.status = v; },
                  get skipReason() { return streamA.skippedReason; },
                  set skipReason(v) { streamA.skippedReason = v; },
                  get problemIds() { return streamA.problemIds || []; },
                  set problemIds(v) { streamA.problemIds = v; }
                } : { topic: this.isBufferDay ? 'Buffer Day' : '', subtopic: this.isBufferDay ? 'Weekly Consolidation & Backlog Recovery' : '', learningObjectives: '', targetCount: 0, estimatedMinutes: 0, status: 'pending', problemIds: [] },
                foundation_revision: streamB ? {
                  get topic() { return streamB.topicId; },
                  set topic(v) { streamB.topicId = v; },
                  get subtopic() { return streamB.subtopicId; },
                  set subtopic(v) { streamB.subtopicId = v; },
                  get revisionObjectives() { return streamB.objectives; },
                  set revisionObjectives(v) { streamB.objectives = v; },
                  get targetCount() { return streamB.targetCount; },
                  set targetCount(v) { streamB.targetCount = v; },
                  get estimatedMinutes() { return streamB.estimatedMinutes; },
                  set estimatedMinutes(v) { streamB.estimatedMinutes = v; },
                  get status() { return streamB.status; },
                  set status(v) { streamB.status = v; },
                  get skipReason() { return streamB.skippedReason; },
                  set skipReason(v) { streamB.skippedReason = v; },
                  get problemIds() { return streamB.problemIds || []; },
                  set problemIds(v) { streamB.problemIds = v; }
                } : { topic: this.isBufferDay ? 'Buffer Day' : '', subtopic: this.isBufferDay ? 'Buffer Day — No Scheduled Revision' : '', revisionObjectives: '', targetCount: 0, estimatedMinutes: 0, status: 'pending', problemIds: [] },
                srs_due: {
                  targetCount: 2,
                  estimatedMinutes: 20
                }
              };
            },
            configurable: true,
            enumerable: true
          });
        }
      });

      return roadmap;
    },

    /**
     * Generate the complete 120-Day Baseline Roadmap Template
     * Stream A starts at Graphs and progresses through remaining curriculum
     * Stream B starts at foundational topics (Maths, Arrays, etc.) sequentially
     * Every 7-day block has 5 active study days, 1 review day, 1 assessment day
     */
    generateBaselineTemplate(userStates = {}, options = {}) {
      const startDate = (options.startDate instanceof Date) ? options.startDate : (options.startDate ? new Date(options.startDate) : new Date());
      const totalDays = Math.max(14, options.totalDays || this.DEFAULT_TOTAL_DAYS);
      const days = [];

      const currData = getCurriculumData();

      const isPedagogical = options.track === 'pedagogical' ||
        options.track === 'pedagogical_120' ||
        options.trackMode === 'pedagogical' ||
        options.mode === 'pedagogical' ||
        options.pedagogical === true;

      if (isPedagogical) {
        for (let dayNum = 1; dayNum <= totalDays; dayNum++) {
          const dayDate = new Date(startDate);
          dayDate.setDate(startDate.getDate() + (dayNum - 1));
          const dateStr = toLocalDateString(dayDate);

          const cycleDay = ((dayNum - 1) % 7) + 1;
          const weekNum = Math.floor((dayNum - 1) / 7) + 1;

          let dayType = 'learning';
          if (cycleDay === 6) dayType = 'review';
          else if (cycleDay === 7) dayType = 'assessment';

          const bp = currData ? currData.getPedagogicalDay(dayNum) : null;
          const planDayId = `day_${dayNum}`;
          const tasks = [];

          if (bp) {
            const allSolved = bp.suggestedProblemIds.length > 0 && bp.suggestedProblemIds.every(id => {
              const st = userStates[id];
              return st && (st.stage >= 2 || st.solved || st.status === 'completed');
            });

            tasks.push({
              taskId: `task_${dayNum}_learn`,
              stream: 'current_learning',
              topicId: bp.topic,
              subtopicId: bp.subtopic,
              objectives: bp.objectives,
              problemIds: [...(bp.suggestedProblemIds || [])],
              targetCount: bp.targetCount || bp.suggestedProblemIds.length,
              estimatedMinutes: bp.estimatedMinutes || 60,
              priority: 'high',
              required: true,
              prerequisites: [],
              status: allSolved ? 'completed' : 'pending',
              skippedReason: null,
              skippedAt: null,
              replacedFrom: null
            });

            tasks.push({
              taskId: `task_${dayNum}_revise`,
              stream: 'foundation_revision',
              topicId: bp.topic,
              subtopicId: 'Spaced Topic Recall',
              objectives: 'Review retention of previously solved problems and active patterns.',
              problemIds: [],
              targetCount: 0,
              estimatedMinutes: 20,
              priority: 'normal',
              required: false,
              prerequisites: [],
              status: 'pending',
              skippedReason: null,
              skippedAt: null,
              replacedFrom: null
            });

            days.push({
              planDayId,
              sequenceIndex: dayNum,
              scheduledDate: dateStr,
              dayType: dayType,
              phase: bp.phase,
              topic: bp.topic,
              subtopic: bp.subtopic,
              notes: '',
              bufferReason: '',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              tasks
            });
          }
        }

        const template = {
          roadmapId: 'roadmap_120_master',
          schemaVersion: 7,
          track: 'pedagogical_120',
          unmixed: true,
          title: 'AlgoRecall 120-Day Pedagogical DSA Roadmap',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          settings: {
            dailyMinutes: options.dailyMinutes || 120,
            weeklyStudyDays: options.weeklyStudyDays || 5,
            schedulingMode: 'roadmap_aligned',
            shiftMode: 'aligned',
            startDate: toLocalDateString(startDate),
            bufferFrequency: 7,
            maxDailyProblemTarget: 5
          },
          days,
          history: []
        };

        return this.normalizeRoadmap(template);
      }

      // Adaptive start offset: If user already mastered early tree problems in userStates, advance Stream A start
      let streamAOffset = 0;
      if (!options.disableAdaptiveOffset && userStates && Object.keys(userStates).length > 0) {
        const treeBasics = [
          'prob-196-invert-binary-tree',
          'prob-197-maximum-depth-of-binary-tree',
          'prob-198-diameter-of-binary-tree',
          'prob-199-balanced-binary-tree',
          'prob-200-same-tree',
          'prob-201-symmetric-tree'
        ];
        const masteredBasics = treeBasics.filter(id => {
          const st = userStates[id];
          return st && (st.stage >= 2 || st.solved || st.status === 'completed');
        }).length;

        if (masteredBasics >= 3) {
          streamAOffset = 2;
          while (streamAOffset < 16) {
            const bp = currData ? currData.getStreamADay(1 + streamAOffset) : null;
            if (bp && (bp.subtopic.includes('LCA') || bp.subtopic.includes('View') || bp.subtopic.includes('Path') || bp.subtopic.toLowerCase().includes('traversal'))) {
              break;
            }
            streamAOffset++;
          }
        }
      }

      for (let dayNum = 1; dayNum <= totalDays; dayNum++) {
        const dayDate = new Date(startDate);
        dayDate.setDate(startDate.getDate() + (dayNum - 1));
        const dateStr = toLocalDateString(dayDate);

        const BUFFER_SET = (currData && currData.BUFFER_CALENDAR_DAYS) || this.BUFFER_CALENDAR_DAYS || new Set([8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88]);
        const isBuffer = dayNum <= 90 && BUFFER_SET.has(dayNum);
        const isFinalPhase = dayNum >= 91;

        let dayType = isBuffer ? 'buffer' : (isFinalPhase ? 'final_revision' : 'learning');

        const planDayId = `day_${dayNum}`;
        const tasks = [];

        const effectiveDayA = (dayNum <= 30) ? (dayNum + streamAOffset) : dayNum;
        const learnBlueprint = currData ? currData.getStreamADay(effectiveDayA) : getStreamABlueprint(effectiveDayA);
        const revBlueprint = currData ? currData.getStreamBDay(dayNum) : getStreamBBlueprint(dayNum);

        if (isBuffer) {
          tasks.push({
            taskId: `task_${dayNum}_buffer`,
            stream: 'buffer',
            topicId: 'Buffer Day',
            subtopicId: 'Weekly Consolidation & Backlog Recovery',
            objectives: 'Consolidate week\'s learning, reattempt weak problems from SRS, or rest.',
            problemIds: [],
            targetCount: 0,
            estimatedMinutes: 0,
            priority: 'low',
            required: false,
            isBuffer: true,
            status: 'pending',
            skippedReason: null,
            skippedAt: null,
            replacedFrom: null
          });
        } else if (isFinalPhase) {
          const aProbs = (learnBlueprint && (learnBlueprint.suggestedProblemIds || learnBlueprint.problems)) || [];
          tasks.push({
            taskId: `task_${dayNum}_learn`,
            stream: 'current_learning',
            topicId: (learnBlueprint && learnBlueprint.topic) || 'Final Revision',
            subtopicId: (learnBlueprint && learnBlueprint.subtopic) || 'Phase Review',
            objectives: (learnBlueprint && (learnBlueprint.objectives || learnBlueprint.objective)) || 'Final preparation',
            problemIds: [...aProbs],
            targetCount: aProbs.length,
            estimatedMinutes: (learnBlueprint && learnBlueprint.estimatedMinutes) || 60,
            priority: 'high',
            required: true,
            phase: 'final_revision',
            status: 'pending',
            isMock: !!(learnBlueprint && learnBlueprint.isMock),
            isAssessment: !!(learnBlueprint && learnBlueprint.isAssessment),
            isDynamic: !!(learnBlueprint && learnBlueprint.isDynamic),
            skippedReason: null,
            skippedAt: null,
            replacedFrom: null
          });

          tasks.push({
            taskId: `task_${dayNum}_revise`,
            stream: 'foundation_revision',
            topicId: 'Final Phase',
            subtopicId: 'All revision handled in Stream A',
            objectives: 'Final Phase active: All revision and mock interviews are managed in Stream A.',
            problemIds: [],
            targetCount: 0,
            estimatedMinutes: 0,
            priority: 'low',
            required: false,
            status: 'pending',
            skippedReason: null,
            skippedAt: null,
            replacedFrom: null
          });
        } else if (dayType === 'learning') {
          // Stream A Task: Current Learning
          tasks.push({
            taskId: `task_${dayNum}_learn`,
            stream: 'current_learning',
            topicId: learnBlueprint.topic,
            subtopicId: learnBlueprint.subtopic,
            objectives: learnBlueprint.objectives,
            problemIds: [...(learnBlueprint.suggestedProblemIds || [])],
            targetCount: Math.min(3, Math.max(2, (learnBlueprint.suggestedProblemIds || []).length)),
            estimatedMinutes: learnBlueprint.estimatedMinutes || 60,
            priority: 'high',
            required: true,
            prerequisites: [],
            status: 'pending',
            skippedReason: null,
            skippedAt: null,
            replacedFrom: null
          });

          // Stream B Task: Foundation Revision
          tasks.push({
            taskId: `task_${dayNum}_revise`,
            stream: 'foundation_revision',
            topicId: revBlueprint.topic,
            subtopicId: revBlueprint.subtopic,
            objectives: revBlueprint.objectives,
            problemIds: [...(revBlueprint.suggestedProblemIds || [])],
            targetCount: Math.min(2, Math.max(1, (revBlueprint.suggestedProblemIds || []).length)),
            estimatedMinutes: revBlueprint.estimatedMinutes || 35,
            priority: 'normal',
            required: true,
            prerequisites: [],
            status: 'pending',
            skippedReason: null,
            skippedAt: null,
            replacedFrom: null
          });

        } else if (dayType === 'review') {
          // Day 6: Super Consolidation & Recall
          tasks.push({
            taskId: `task_${dayNum}_review_drill`,
            stream: 'current_learning',
            topicId: learnBlueprint.topic,
            subtopicId: learnBlueprint.subtopic || 'Active Recall & Pattern Consolidation',
            objectives: learnBlueprint.objectives || `Consolidate algorithmic insights, edge cases, and time/space tradeoffs for ${learnBlueprint.topic}.`,
            problemIds: [...(learnBlueprint.suggestedProblemIds || [])],
            targetCount: 2,
            estimatedMinutes: 45,
            priority: 'normal',
            required: true,
            prerequisites: [],
            status: 'pending',
            skippedReason: null,
            skippedAt: null,
            replacedFrom: null
          });

          tasks.push({
            taskId: `task_${dayNum}_foundation_speed`,
            stream: 'foundation_revision',
            topicId: revBlueprint.topic,
            subtopicId: revBlueprint.subtopic || 'Weekly Foundational Speed Quiz',
            objectives: revBlueprint.objectives || 'Rapid pattern recognition across foundational topics covered this week.',
            problemIds: [...(revBlueprint.suggestedProblemIds || [])],
            targetCount: 2,
            estimatedMinutes: 30,
            priority: 'normal',
            required: true,
            prerequisites: [],
            status: 'pending',
            skippedReason: null,
            skippedAt: null,
            replacedFrom: null
          });

        } else if (dayType === 'assessment') {
          // Day 7: Weekend Diagnostic Exam / Checkpoint
          tasks.push({
            taskId: `task_${dayNum}_exam`,
            stream: 'current_learning',
            topicId: learnBlueprint.topic,
            subtopicId: learnBlueprint.subtopic || `Cycle ${weekNum} Diagnostic Checkpoint`,
            objectives: learnBlueprint.objectives || `Evaluate recall under 30-45 minute timed conditions. Diagnostic assessment and error analysis.`,
            problemIds: [...(learnBlueprint.suggestedProblemIds || [])],
            targetCount: 3,
            estimatedMinutes: 60,
            priority: 'high',
            required: true,
            prerequisites: [],
            status: 'pending',
            skippedReason: null,
            skippedAt: null,
            replacedFrom: null
          });

          tasks.push({
            taskId: `task_${dayNum}_foundation_eval`,
            stream: 'foundation_revision',
            topicId: revBlueprint.topic,
            subtopicId: revBlueprint.subtopic || `Cycle ${weekNum} Foundation Checkpoint`,
            objectives: revBlueprint.objectives || `Diagnostic check for ${revBlueprint.topic}.`,
            problemIds: [...(revBlueprint.suggestedProblemIds || [])],
            targetCount: 2,
            estimatedMinutes: 30,
            priority: 'normal',
            required: true,
            prerequisites: [],
            status: 'pending',
            skippedReason: null,
            skippedAt: null,
            replacedFrom: null
          });
        }

        days.push({
          planDayId,
          sequenceIndex: dayNum,
          scheduledDate: dateStr,
          dayType,
          isBufferDay: isBuffer,
          notes: '',
          bufferReason: isBuffer ? 'Weekly consolidation & backlog recovery' : '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          tasks
        });
      }

      // Check userStates to adapt starting progress if learner has already completed graph problems
      if (userStates && typeof userStates === 'object') {
        this.adaptProgressFromUserStates(days, userStates);
      }

      const template = {
        roadmapId: 'roadmap_120_master',
        schemaVersion: this.SCHEMA_VERSION,
        curriculumOrderVersion: (currData && currData.CURRICULUM_ORDER_VERSION) || 2,
        streamAOffset: streamAOffset || 0,
        track: options.track || 'dual_stream_120',
        dualStreamMode: 'connected',
        unmixed: true,
        title: 'AlgoRecall 120-Day Dual-Stream DSA Roadmap',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        settings: {
          dailyMinutes: options.dailyMinutes || 120,
          weeklyStudyDays: options.weeklyStudyDays || 5,
          schedulingMode: 'roadmap_aligned', // 'roadmap_aligned' | 'adaptive' | 'manual'
          shiftMode: 'aligned', // 'aligned' | 'independent'
          startDate: toLocalDateString(startDate),
          bufferFrequency: 7,
          maxDailyProblemTarget: 5
        },
        days,
        history: []
      };

      return this.normalizeRoadmap(template);
    },

    /**
     * Inspect userStates to check already-solved problems and avoid forcing repeat of mastered fundamentals
     */
    adaptProgressFromUserStates(days, userStates) {
      if (!Array.isArray(days) || !userStates) return;

      days.forEach(day => {
        if (!Array.isArray(day.tasks)) return;
        day.tasks.forEach(task => {
          if (Array.isArray(task.problemIds) && task.problemIds.length > 0) {
            const allSolved = task.problemIds.every(id => {
              const st = userStates[id];
              return st && st.lastReviewed && st.lastRating !== 'failed';
            });
            if (allSolved) {
              task.status = 'completed';
            }
          }
        });
      });
    },

    /**
     * Get or initialize the 120-day roadmap inside RoadmapEngine.progress
     */
    get120DayRoadmap(progressRef, userStates = {}, options = {}) {
      if (!progressRef) return this.normalizeRoadmap(this.generateBaselineTemplate(userStates, options));

      const isExplicitPedagogical = (options.track === 'pedagogical' ||
        options.track === 'pedagogical_120' ||
        options.mode === 'pedagogical');

      const d1 = progressRef.dsa120Roadmap?.days?.[0];
      const isLegacyDay1 = d1 && (
        d1.topic === 'Basics & Math' ||
        d1.subtopic === 'Language Basics & Syntax' ||
        d1.streams?.current_learning?.topic === 'Basics & Math' ||
        d1.streams?.current_learning?.subtopic === 'Language Basics & Syntax' ||
        (Array.isArray(d1.tasks) && d1.tasks.some(t =>
          t.topicId === 'Basics & Math' ||
          t.subtopicId === 'Language Basics & Syntax' ||
          t.revisionReason === 'Migrated from v7 fixed schedule' ||
          (Array.isArray(t.problemIds) && t.problemIds.includes('prob-363-user-input-output-data-types'))
        ))
      );

      if (isExplicitPedagogical) {
        if (progressRef.activeTrack === 'pedagogical_120') {
          if (progressRef.dsa120Roadmap?.track !== 'pedagogical_120') {
            progressRef.dsa120Roadmap = this.generatePedagogicalBaseline(userStates, options);
          }
          if (progressRef.dsa120Roadmap.schemaVersion < 8) this.migrateToV8(progressRef, userStates);
          if (progressRef.dsa120Roadmap.schemaVersion < 9) this.migrateToV9(progressRef, userStates);
          return this.normalizeRoadmap(progressRef.dsa120Roadmap);
        }
        // Preserve active dual-stream roadmap when inspecting pedagogical track in catalog/viewer
        if (!progressRef.pedagogical120Roadmap || progressRef.pedagogical120Roadmap.track !== 'pedagogical_120') {
          progressRef.pedagogical120Roadmap = this.generatePedagogicalBaseline(userStates, options);
        }
        return this.normalizeRoadmap(progressRef.pedagogical120Roadmap);
      } else if (!progressRef.dsa120Roadmap || progressRef.dsa120Roadmap.track === 'pedagogical_120' || isLegacyDay1) {
        const hasSolved = Boolean(userStates && Object.values(userStates).some(s => s && (s.lastReviewed || s.solved) && s.lastRating !== 'failed'));
        const oldNotes = {};
        const oldCompleted = {};
        if (progressRef.dsa120Roadmap?.days) {
          progressRef.dsa120Roadmap.days.forEach(d => {
            if (d.notes) oldNotes[d.dayNumber] = d.notes;
            if (hasSolved && d.isCompleted) oldCompleted[d.dayNumber] = true;
          });
        }
        progressRef.dsa120Roadmap = this.generateBaselineTemplate(userStates, { ...options, track: 'dual_stream_120', disableAdaptiveOffset: !hasSolved });
        if (progressRef.dsa120Roadmap?.days) {
          progressRef.dsa120Roadmap.days.forEach(d => {
            if (oldNotes[d.dayNumber]) d.notes = oldNotes[d.dayNumber];
            if (oldCompleted[d.dayNumber]) d.isCompleted = true;
          });
        }
        const keepActiveTrack = progressRef.activeTrack === 'core_90_neetcode' ||
          progressRef.activeTrack === 'pedagogical_120' ||
          (progressRef.activeTrack === 'striver_hero' && progressRef.explicitlyChoseLegacyTrack) ||
          Boolean(progressRef.activeTrack && progressRef.customRoadmaps && progressRef.customRoadmaps[progressRef.activeTrack]);
        if (!keepActiveTrack) {
          progressRef.activeTrack = 'dual_stream_120';
          progressRef.explicitlyChosePedagogicalTrack = false;
        }
      } else if (!progressRef.dsa120Roadmap.unmixed) {
        progressRef.dsa120Roadmap = this.generateBaselineTemplate(userStates, options);
      }
      if (progressRef.dsa120Roadmap) {
        if (progressRef.dsa120Roadmap.schemaVersion < 8) this.migrateToV8(progressRef, userStates);
        if (progressRef.dsa120Roadmap.schemaVersion < 9) this.migrateToV9(progressRef, userStates);
        this.syncCurriculumQuestionOrder(progressRef);
      }
      return this.normalizeRoadmap(progressRef.dsa120Roadmap);
    },

    /**
     * Migrate roadmap to Schema v8 (Dual-Stream Connected Mode)
     * Safe, idempotent migration that preserves all existing history.
     */
    migrateToV8(progressRef, userStates = {}) {
      if (!progressRef) return { success: false, error: 'No progress reference provided' };
      const roadmap = progressRef.dsa120Roadmap;
      if (!roadmap) return { success: false, error: 'No roadmap found in progress' };

      if (roadmap.schemaVersion >= 8) {
        return { success: true, alreadyMigrated: true, schemaVersion: roadmap.schemaVersion };
      }

      const prevVersion = roadmap.schemaVersion || 7;

      roadmap.metadata = roadmap.metadata || {};
      roadmap.metadata.migrationHistory = roadmap.metadata.migrationHistory || [];
      roadmap.metadata.migrationHistory.push({
        migratedAt: new Date().toISOString(),
        fromSchema: prevVersion,
        toSchema: 8,
        preservedFields: ['days', 'history', 'settings', 'track', 'days[].tasks[].status', 'days[].tasks[].problemIds']
      });

      if (Array.isArray(roadmap.days)) {
        roadmap.days.forEach(day => {
          if (!Array.isArray(day.tasks)) return;
          day.tasks.forEach(task => {
            if (task.stream === 'foundation_revision') {
              if (task.eligibilityBased === undefined) task.eligibilityBased = false;
              if (task.revisionReason === undefined) task.revisionReason = 'Migrated from v7 fixed schedule';
            }
          });
        });
      }

      roadmap.schemaVersion = 8;
      roadmap.dualStreamMode = 'connected';
      roadmap.updatedAt = new Date().toISOString();
      progressRef.dsa120Roadmap = roadmap;

      return {
        success: true,
        migrated: true,
        fromSchema: prevVersion,
        schemaVersion: 8,
        dualStreamMode: 'connected',
        summary: 'Successfully migrated roadmap to Schema v8 (Dual-Stream Connected Mode).'
      };
    },

    /**
     * Migrate roadmap to Schema v9 (120-Day Dual-Stream with Buffer Days)
     * Safe, idempotent migration that preserves all user solve history and notes.
     */
    migrateToV9(progressRef, userStates = {}) {
      if (!progressRef) return { success: false, error: 'No progress reference provided' };
      const roadmap = progressRef.dsa120Roadmap;
      if (!roadmap) return { success: false, error: 'No roadmap found in progress' };

      if (roadmap.schemaVersion >= 9) {
        return { success: true, alreadyMigrated: true, schemaVersion: 9 };
      }

      const prevVersion = roadmap.schemaVersion || 8;
      const BUFFER_SET = this.BUFFER_CALENDAR_DAYS || new Set([8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88]);

      roadmap.metadata = roadmap.metadata || {};
      roadmap.metadata.migrationHistory = roadmap.metadata.migrationHistory || [];
      roadmap.metadata.migrationHistory.push({
        migratedAt: new Date().toISOString(),
        fromSchema: prevVersion,
        toSchema: 9,
        action: 'Inserted distributed buffer days every 7 learning days and structured final 30-day revision phase'
      });

      if (Array.isArray(roadmap.days)) {
        roadmap.days.forEach(day => {
          const dayNum = day.dayNumber || day.sequenceIndex;
          if (dayNum <= 90 && BUFFER_SET.has(dayNum)) {
            day.isBufferDay = true;
            day.dayType = 'buffer';
            if (!day.bufferReason) day.bufferReason = 'Weekly consolidation & backlog recovery';
          }
        });
      }

      roadmap.schemaVersion = 9;
      roadmap.dualStreamMode = 'connected';
      roadmap.updatedAt = new Date().toISOString();
      progressRef.dsa120Roadmap = roadmap;

      return {
        success: true,
        migrated: true,
        fromSchema: prevVersion,
        schemaVersion: 9,
        summary: 'Successfully migrated roadmap to Schema v9 with distributed weekly buffer days.'
      };
    },

    /**
     * Non-destructive one-time sync when built-in curriculum question ordering upgrades.
     * Preserves completed days, notes, manually edited tasks, carried-over problems, and userStates.
     */
    syncCurriculumQuestionOrder(progressRef) {
      const roadmap = progressRef && progressRef.dsa120Roadmap;
      if (!roadmap || roadmap.track === 'pedagogical_120' || !Array.isArray(roadmap.days)) return false;
      const currData = getCurriculumData();
      const targetOrderVer = (currData && currData.CURRICULUM_ORDER_VERSION) || 2;
      if ((roadmap.curriculumOrderVersion || 1) >= targetOrderVer) return false;

      const offsetA = roadmap.streamAOffset || 0;
      roadmap.days.forEach((day, idx) => {
        if (!day || day.isCompleted || day._isCompleted || day.isBufferDay || day.dayType === 'buffer') return;
        const dayNum = day.sequenceIndex || day.dayNumber || (idx + 1);
        const effectiveDayA = (dayNum <= 30 && offsetA) ? (dayNum + offsetA) : dayNum;
        const bpA = currData ? currData.getStreamADay(effectiveDayA) : null;
        const bpB = currData ? currData.getStreamBDay(dayNum) : null;

        (day.tasks || []).forEach(task => {
          if (!task || task._manuallyEdited || task.replacedFrom || task.status === 'completed') return;
          const bp = task.stream === 'current_learning' ? bpA : (task.stream === 'foundation_revision' ? bpB : null);
          if (!bp || !bp.topic || bp.isBuffer || task.topicId !== bp.topic) return;

          const baseIds = Array.isArray(bp.suggestedProblemIds) ? bp.suggestedProblemIds : [];
          const carried = Array.isArray(task.carriedOverIds) ? task.carriedOverIds : [];
          task.problemIds = carried.length > 0 ? Array.from(new Set([...carried, ...baseIds])) : [...baseIds];
          if (task.stream === 'current_learning' && (task.topicId === 'Binary Trees & BST' || dayNum >= 91)) {
            if (bp.subtopic) task.subtopicId = bp.subtopic;
            if (bp.objectives) task.objectives = bp.objectives;
          }
          if (day.streams && day.streams[task.stream]) {
            day.streams[task.stream].problemIds = [...task.problemIds];
            if (task.subtopicId) day.streams[task.stream].subtopic = task.subtopicId;
          }
        });
      });

      roadmap.curriculumOrderVersion = targetOrderVer;
      roadmap.updatedAt = new Date().toISOString();
      return true;
    },


    generatePedagogicalBaseline(userStates = {}, options = {}) {
      return this.generateBaselineTemplate(userStates, { ...options, track: 'pedagogical_120' });
    },

    getPedagogical120Roadmap(progressRef, userStates = {}, options = {}) {
      return this.get120DayRoadmap(progressRef, userStates, { ...options, track: 'pedagogical_120' });
    },

    /**
     * Resolve the currently active roadmap object generically (dual_stream_120,
     * core_90_neetcode, pedagogical_120, or any custom roadmap) so shared
     * operations work on whichever track the learner chooses.
     */
    getActiveRoadmapObj(progressRef, userStates = {}, options = {}) {
      const trackId = options.trackId || progressRef?.activeTrack || 'dual_stream_120';
      if (trackId === 'core_90_neetcode' && progressRef?.core90Roadmap) {
        return this.normalizeRoadmap(progressRef.core90Roadmap);
      }
      if (trackId === 'pedagogical_120') {
        if (progressRef?.activeTrack === 'pedagogical_120' && progressRef?.dsa120Roadmap?.track === 'pedagogical_120') {
          return this.normalizeRoadmap(progressRef.dsa120Roadmap);
        }
        return this.getPedagogical120Roadmap(progressRef, userStates, options);
      }
      if (progressRef?.customRoadmaps && progressRef.customRoadmaps[trackId]) {
        return this.normalizeRoadmap(progressRef.customRoadmaps[trackId]);
      }
      return this.get120DayRoadmap(progressRef, userStates, options);
    },

    computeSchedulePace(roadmap, userStates = {}, activeDay = null, asOfDate = null) {
      const days = (roadmap && Array.isArray(roadmap.days)) ? roadmap.days : [];
      const totalDays = days.length || 120;
      const nowLocal = parseLocalYMD(asOfDate instanceof Date ? asOfDate : new Date()) || new Date();
      nowLocal.setHours(0, 0, 0, 0);
      const todayStr = toLocalDateString(nowLocal);

      const resolvedActive = activeDay || days.find(d =>
        d.dayType !== 'buffer' && !d.isCompleted && !d._isCompleted &&
        (d.tasks || []).some(t => t.status !== 'completed' && t.status !== 'skipped')
      ) || days[days.length - 1];

      const isProbSolved = (id) => {
        const st = userStates && userStates[id];
        return Boolean(st && (st.lastReviewed || st.solved) && st.lastRating !== 'failed');
      };

      let genuinelyCompletedDays = 0;
      days.forEach(d => {
        const pIds = d.streams?.current_learning?.problemIds ||
          ((d.tasks || []).find(t => t.stream === 'current_learning')?.problemIds) || [];
        const allSolved = pIds.length > 0 && pIds.every(isProbSolved);
        const explicitlyDone = Boolean((d.isCompleted || d._isCompleted) && !d._rolledOverTo);
        if (allSolved || explicitlyDone) genuinelyCompletedDays++;
      });

      const allDone = days.length > 0 && genuinelyCompletedDays >= days.length;
      const currentDay = allDone
        ? totalDays
        : (resolvedActive ? (resolvedActive.sequenceIndex || resolvedActive.dayNumber || 1) : 1);

      const startLocal = parseLocalYMD(roadmap?.settings?.startDate) || parseLocalYMD(days[0]?.scheduledDate) || nowLocal;
      let elapsedCalendarDays = Math.round((nowLocal.getTime() - startLocal.getTime()) / 86400000);
      if (elapsedCalendarDays <= 0 && resolvedActive?.scheduledDate && resolvedActive.scheduledDate < todayStr) {
        const schedLocal = parseLocalYMD(resolvedActive.scheduledDate);
        if (schedLocal) {
          const pastDiff = Math.round((nowLocal.getTime() - schedLocal.getTime()) / 86400000);
          elapsedCalendarDays = Math.max(elapsedCalendarDays, pastDiff + Math.max(0, currentDay - 1));
        }
      }

      const expectedDay = elapsedCalendarDays < 0 ? 1 : Math.max(1, Math.min(totalDays, elapsedCalendarDays + 1));
      const expectedCompleted = elapsedCalendarDays <= 0 ? 0 : Math.min(totalDays, elapsedCalendarDays);
      const delta = expectedCompleted - genuinelyCompletedDays;
      const daysBehind = allDone ? 0 : Math.max(0, delta);
      const daysAhead = allDone ? 0 : Math.max(0, -delta);
      const status = daysBehind > 0 ? 'behind' : (daysAhead > 0 ? 'ahead' : 'on_track');

      const label = daysBehind > 0
        ? `${daysBehind} ${daysBehind === 1 ? 'day' : 'days'} behind`
        : (daysAhead > 0
          ? `${daysAhead} ${daysAhead === 1 ? 'day' : 'days'} ahead`
          : 'On track');

      return {
        currentDay,
        totalDays,
        expectedDay,
        completedDays: genuinelyCompletedDays,
        daysBehind,
        daysAhead,
        status,
        label,
        shortLabel: daysBehind > 0 ? `${daysBehind}d behind` : (daysAhead > 0 ? `${daysAhead}d ahead` : 'On track'),
        startDate: toLocalDateString(startLocal)
      };
    },

    getCurriculumProgress(progressRef, userStates = {}, options = {}) {
      const isPedagogical = progressRef?.activeTrack === 'pedagogical_120' || progressRef?.dsa120Roadmap?.track === 'pedagogical_120';
      const roadmap = isPedagogical
        ? (progressRef?.dsa120Roadmap && progressRef.dsa120Roadmap.track === 'pedagogical_120'
          ? this.normalizeRoadmap(progressRef.dsa120Roadmap)
          : this.generatePedagogicalBaseline(userStates))
        : this.getActiveRoadmapObj(progressRef, userStates);

      let currentCurriculumDay = 1;
      let foundIncomplete = false;
      let completedDaysCount = 0;
      const allAssignedIds = new Set();
      const solvedAssignedIds = new Set();

      roadmap.days.forEach(d => {
        const pIds = d.streams?.current_learning?.problemIds || [];
        pIds.forEach(id => allAssignedIds.add(id));

        const isDayDone = d.isCompleted || (pIds.length > 0 && pIds.every(id => {
          const st = userStates[id];
          return st && (st.stage >= 2 || st.solved || st.status === 'completed');
        }));

        if (isDayDone) {
          completedDaysCount++;
        } else if (!foundIncomplete) {
          currentCurriculumDay = d.dayNumber;
          foundIncomplete = true;
        }

        pIds.forEach(id => {
          const st = userStates[id];
          if (st && (st.stage >= 2 || st.solved || st.status === 'completed')) {
            solvedAssignedIds.add(id);
          }
        });
      });

      if (completedDaysCount === roadmap.days.length && roadmap.days.length > 0) {
        currentCurriculumDay = roadmap.days.length;
      }

      const activeDay = roadmap.days.find(d => d.dayNumber === currentCurriculumDay) || roadmap.days[0];
      const nextActionProbId = (activeDay.streams?.current_learning?.problemIds || []).find(id => {
        const st = userStates[id];
        return !st || (!st.solved && st.status !== 'completed' && (!st.stage || st.stage < 2));
      }) || activeDay.streams?.current_learning?.problemIds?.[0] || null;
      const schedulePace = this.computeSchedulePace(roadmap, userStates, activeDay, options.asOfDate);

      return {
        currentCurriculumDay,
        totalDays: roadmap.days.length,
        completedDaysCount,
        completionPercentage: roadmap.days.length > 0 ? Math.round((completedDaysCount / roadmap.days.length) * 100) : 0,
        totalProblems: allAssignedIds.size,
        solvedProblemsCount: solvedAssignedIds.size,
        remainingProblemsCount: Math.max(0, allAssignedIds.size - solvedAssignedIds.size),
        activeMilestoneTopic: activeDay.streams?.current_learning?.topic || activeDay.topic,
        activeMilestoneSubtopic: activeDay.streams?.current_learning?.subtopic || activeDay.subtopic,
        activeObjectives: activeDay.streams?.current_learning?.learningObjectives || activeDay.objectives,
        nextActionProblemId: nextActionProbId,
        activeDay,
        schedulePace
      };
    },

    resumeCurriculum(progressRef, userStates = {}) {
      const prog = this.getCurriculumProgress(progressRef, userStates);
      return {
        success: true,
        dayNumber: prog.currentCurriculumDay,
        topic: prog.activeMilestoneTopic,
        subtopic: prog.activeMilestoneSubtopic,
        problemIds: prog.activeDay?.streams?.current_learning?.problemIds || [],
        nextActionProblemId: prog.nextActionProblemId,
        message: `Resuming curriculum at Day ${prog.currentCurriculumDay}: ${prog.activeMilestoneTopic} — ${prog.activeMilestoneSubtopic}`
      };
    },

    migrateToPedagogicalCurriculum(progressRef, userStates = {}) {
      if (!progressRef) return { success: false, error: 'No progress reference provided' };
      const prevVersion = progressRef.dsa120Roadmap?.schemaVersion || 6;
      const prevTrack = progressRef.dsa120Roadmap?.track || 'striver_hero';
      const customNotes = {};
      if (progressRef.dsa120Roadmap?.days) {
        progressRef.dsa120Roadmap.days.forEach(d => {
          if (d.notes) customNotes[d.dayNumber] = d.notes;
        });
      }

      const newRoadmap = this.generatePedagogicalBaseline(userStates);
      newRoadmap.days.forEach(d => {
        if (customNotes[d.dayNumber]) d.notes = customNotes[d.dayNumber];
      });

      newRoadmap.metadata = newRoadmap.metadata || {};
      newRoadmap.metadata.migration = {
        migratedAt: new Date().toISOString(),
        fromSchema: prevVersion,
        toSchema: 7,
        fromTrack: prevTrack,
        toTrack: 'pedagogical_120',
        preserveSolveHistory: true
      };

      progressRef.dsa120Roadmap = newRoadmap;
      progressRef.activeTrack = 'pedagogical_120';
      progressRef.pedagogicalRoadmap = newRoadmap;
      progressRef.migratedToPedagogical_v7 = true;

      return {
        success: true,
        migrated: true,
        schemaVersion: 7,
        track: 'pedagogical_120',
        activeTrack: 'pedagogical_120',
        dsa120Roadmap: newRoadmap,
        roadmap: newRoadmap,
        userStates: progressRef.userStates || userStates || {},
        summary: 'Successfully migrated roadmap to the 120-Day Pedagogical DSA Curriculum.'
      };
    },

    /**
     * Record an undo history snapshot (bounded to MAX_HISTORY_ENTRIES)
     */
    pushUndoSnapshot(roadmap, actionType, description) {
      if (!roadmap) return;
      if (!Array.isArray(roadmap.history)) roadmap.history = [];

      const snapshot = {
        id: generateId('hist'),
        timestamp: Date.now(),
        actionType,
        description,
        daysSnapshot: deepClone(roadmap.days),
        settingsSnapshot: deepClone(roadmap.settings)
      };

      roadmap.history.push(snapshot);
      if (roadmap.history.length > this.MAX_HISTORY_ENTRIES) {
        roadmap.history.shift();
      }
      roadmap.updatedAt = new Date().toISOString();
    },

    /**
     * Undo the last roadmap edit operation
     */
    undoLastAction(progressRef) {
      const roadmap = progressRef?.dsa120Roadmap;
      if (!roadmap || !Array.isArray(roadmap.history) || roadmap.history.length === 0) {
        return { success: false, message: 'No actions to undo.' };
      }

      const lastOp = roadmap.history.pop();
      roadmap.days = deepClone(lastOp.daysSnapshot);
      roadmap.settings = deepClone(lastOp.settingsSnapshot);
      roadmap.updatedAt = new Date().toISOString();

      return {
        success: true,
        message: `Reverted: ${lastOp.description}`,
        undoneAction: lastOp
      };
    },

    /**
     * Get edit history list
     */
    getChangeHistory(progressRef) {
      const roadmap = progressRef?.dsa120Roadmap;
      if (!roadmap || !Array.isArray(roadmap.history)) return [];
      return [...roadmap.history].reverse();
    },

    /**
     * Insert a Blank Buffer Day before or after positionIndex
     * Shifts subsequent positions, preserves topic order & task identity
     */
    insertDay(progressRef, positionIndex = 1, options = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      const targetSeq = Math.max(1, parseInt(positionIndex, 10) || 1);
      const bufferReason = options.bufferReason || options.reason || 'Study buffer & rest day';

      this.pushUndoSnapshot(
        roadmap,
        'insert_day',
        `Inserted buffer day at position ${targetSeq} (${bufferReason})`
      );

      let insertIdx = targetSeq;
      if (options.insertBefore) {
        insertIdx = targetSeq - 1;
      }
      insertIdx = Math.max(0, Math.min(roadmap.days.length, insertIdx));

      const newDayId = generateId('day_buffer');
      const newDay = {
        planDayId: newDayId,
        sequenceIndex: insertIdx + 1,
        scheduledDate: options.scheduledDate || null,
        dayType: 'buffer',
        notes: options.notes || '',
        bufferReason: bufferReason,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        tasks: []
      };

      roadmap.days.splice(insertIdx, 0, newDay);

      // Renumber sequence indices
      roadmap.days.forEach((d, idx) => {
        d.sequenceIndex = idx + 1;
      });

      this.normalizeRoadmap(roadmap);

      return {
        success: true,
        newDay,
        totalDays: roadmap.days.length
      };
    },

    /**
     * Shift Mode (Default Rescheduling):
     * Shifts affected planned tasks forward from fromDayIndex by shiftCount days
     * Supports:
     * - stream: 'both' (aligned, default) | 'current_learning' | 'foundation_revision'
     * - Preserves completed tasks and their historical completion dates
     */
    shiftRoadmap(progressRef, fromDayIndex = 1, shiftCount = 1, options = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      const startDay = Math.max(1, parseInt(fromDayIndex, 10) || 1);
      const count = Math.max(1, parseInt(shiftCount, 10) || 1);
      const stream = options.stream || 'both'; // 'both' | 'current_learning' | 'foundation_revision'
      const bufferReason = options.reason || options.bufferReason || 'Roadmap schedule shift buffer';

      this.pushUndoSnapshot(
        roadmap,
        'shift',
        `Shifted roadmap forward by ${count} day(s) from Day ${startDay} [Stream: ${stream}]`
      );

      if (stream === 'both') {
        // Aligned shift: insert `count` buffer days starting at `startDay`
        for (let i = 0; i < count; i++) {
          const insertIdx = startDay - 1 + i;
          const bufferDay = {
            planDayId: generateId('day_shift_buffer'),
            sequenceIndex: insertIdx + 1,
            scheduledDate: null,
            dayType: 'buffer',
            notes: 'Shift buffer day',
            bufferReason: bufferReason,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            tasks: []
          };
          roadmap.days.splice(insertIdx, 0, bufferDay);
        }
      } else {
        // Independent stream shift: move only the selected stream's tasks forward
        const affectedTasks = [];
        for (let i = startDay - 1; i < roadmap.days.length; i++) {
          const d = roadmap.days[i];
          const keptTasks = [];
          (d.tasks || []).forEach(t => {
            if (t.stream === stream && t.status !== 'completed') {
              affectedTasks.push(t);
            } else {
              keptTasks.push(t);
            }
          });
          d.tasks = keptTasks;
        }

        // Place affected tasks forward by `count` days
        affectedTasks.forEach((t, idx) => {
          const targetDayIdx = (startDay - 1 + count) + Math.floor(idx / 2);
          while (roadmap.days.length <= targetDayIdx) {
            roadmap.days.push({
              planDayId: generateId('day_ext'),
              sequenceIndex: roadmap.days.length + 1,
              scheduledDate: null,
              dayType: 'learning',
              notes: '',
              bufferReason: '',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              tasks: []
            });
          }
          roadmap.days[targetDayIdx].tasks.push(t);
        });
      }

      // Re-index all days sequentially
      roadmap.days.forEach((d, idx) => {
        d.sequenceIndex = idx + 1;
      });

      this.normalizeRoadmap(roadmap);

      return {
        success: true,
        shiftedFrom: startDay,
        shiftCount: count,
        totalDays: roadmap.days.length
      };
    },

    /**
     * Condense Mode:
     * Recalculates remaining plan using available daily study time
     * Combines compatible tasks, reduces problem targets where necessary,
     * checks for unrealistic deadlines, and provides before/after preview
     */
    condenseRoadmap(progressRef, options = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      const fromDayIndex = Math.max(1, parseInt(options.fromDay ?? options.fromDayIndex, 10) || 1);
      const dailyMinutes = Math.max(30, parseInt(options.dailyMinutes, 10) || roadmap.settings.dailyMinutes || 120);
      const weeklyStudyDays = Math.max(1, Math.min(7, parseInt(options.weeklyDays ?? options.weeklyStudyDays, 10) || roadmap.settings.weeklyStudyDays || 5));
      const targetDate = (options.targetDate || options.targetCompletionDate) ? new Date(options.targetDate || options.targetCompletionDate) : null;
      const reduceTargets = options.reduceTargets ?? options.reduceProblemTargets ?? false;
      const isDryRun = options.dryRun === true;

      // Collect all incomplete tasks from fromDayIndex onward
      const remainingTasks = [];
      const completedDaysCount = fromDayIndex - 1;

      for (let i = fromDayIndex - 1; i < roadmap.days.length; i++) {
        const d = roadmap.days[i];
        (d.tasks || []).forEach(t => {
          if (t.status !== 'completed') {
            remainingTasks.push(deepClone(t));
          }
        });
      }

      const totalEstimatedMinutes = remainingTasks.reduce((sum, t) => sum + (t.estimatedMinutes || 45), 0);
      const dailyAvailableMins = dailyMinutes;

      // Realistic Deadline & Feasibility Check
      let isUnrealistic = false;
      let feasibilityMessage = 'Schedule is realistic and well-balanced.';
      let requiredMinutesPerDay = 0;
      let estimatedDaysNeeded = Math.ceil(totalEstimatedMinutes / dailyAvailableMins);

      if (targetDate && !isNaN(targetDate.getTime())) {
        const today = new Date();
        const availableCalendarDays = Math.max(1, Math.round((targetDate - today) / (1000 * 60 * 60 * 24)));
        const availableStudyDays = Math.max(1, Math.floor(availableCalendarDays * (weeklyStudyDays / 7)));
        requiredMinutesPerDay = Math.round(totalEstimatedMinutes / availableStudyDays);

        if (requiredMinutesPerDay > 240 || availableCalendarDays <= 7) {
          isUnrealistic = true;
          const feasibleDate = new Date();
          const calendarDaysNeeded = Math.ceil(estimatedDaysNeeded * (7 / weeklyStudyDays));
          feasibleDate.setDate(feasibleDate.getDate() + calendarDaysNeeded);

          feasibilityMessage = `Target date (${toLocalDateString(targetDate)}) requires ${requiredMinutesPerDay} mins/day (${(requiredMinutesPerDay / 60).toFixed(1)} hrs/day), exceeding a sustainable pace. Recommended realistic completion date at ${dailyMinutes}m/day is ${toLocalDateString(feasibleDate)}.`;
        }
      }

      // Group and condense compatible tasks into condensed days
      const condensedDays = [];
      let currentDayTasks = [];
      let currentDayMinutes = 0;

      remainingTasks.forEach(task => {
        if (reduceTargets && task.targetCount > 2) {
          task.targetCount = 2;
          task.estimatedMinutes = Math.round(task.estimatedMinutes * 0.7);
        }

        const taskEst = task.estimatedMinutes || 40;
        if (currentDayMinutes + taskEst <= dailyAvailableMins && currentDayTasks.length < 3) {
          currentDayTasks.push(task);
          currentDayMinutes += taskEst;
        } else {
          if (currentDayTasks.length > 0) {
            condensedDays.push({
              tasks: currentDayTasks,
              totalMinutes: currentDayMinutes
            });
          }
          currentDayTasks = [task];
          currentDayMinutes = taskEst;
        }
      });

      if (currentDayTasks.length > 0) {
        condensedDays.push({
          tasks: currentDayTasks,
          totalMinutes: currentDayMinutes
        });
      }

      const beforeDaysCount = roadmap.days.length - (fromDayIndex - 1);
      const afterDaysCount = condensedDays.length;
      const savedDays = Math.max(0, beforeDaysCount - afterDaysCount);

      const feasibility = {
        isFeasible: !isUnrealistic,
        status: isUnrealistic ? 'INFEASIBLE' : 'FEASIBLE',
        reason: feasibilityMessage,
        recommendation: feasibilityMessage
      };

      if (isDryRun) {
        return {
          success: !isUnrealistic,
          preview: true,
          feasibility,
          before: { totalDays: roadmap.days.length },
          after: { totalDays: (fromDayIndex - 1) + condensedDays.length },
          savedDays,
          dailyMinutes,
          requiredMinutesPerDay,
          totalEstimatedMinutes,
          condensedDaysCount: condensedDays.length
        };
      }

      // Apply condensing
      this.pushUndoSnapshot(
        roadmap,
        'condense',
        `Condensed ${beforeDaysCount} remaining days into ${afterDaysCount} days at ${dailyMinutes} mins/day (Saved ${savedDays} days)`
      );

      // Keep historical days before fromDayIndex
      const newDays = roadmap.days.slice(0, fromDayIndex - 1);

      condensedDays.forEach((cDay, idx) => {
        const seq = fromDayIndex + idx;
        newDays.push({
          planDayId: generateId('day_condensed'),
          sequenceIndex: seq,
          scheduledDate: null,
          dayType: 'learning',
          notes: 'Condensed study day',
          bufferReason: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          tasks: cDay.tasks
        });
      });

      roadmap.days = newDays;
      roadmap.days.forEach((d, idx) => { d.sequenceIndex = idx + 1; });
      this.normalizeRoadmap(roadmap);

      return {
        success: true,
        preview: false,
        feasibility,
        before: { totalDays: beforeDaysCount + (fromDayIndex - 1) },
        after: { totalDays: roadmap.days.length },
        savedDays,
        newTotalDays: roadmap.days.length
      };
    },

    /**
     * Move Day to a new position, checking for prerequisite conflicts
     */
    moveDay(progressRef, fromDayIndex, toDayIndex) {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      const fromIdx = Math.max(0, Math.min(roadmap.days.length - 1, fromDayIndex - 1));
      const toIdx = Math.max(0, Math.min(roadmap.days.length - 1, toDayIndex - 1));

      if (fromIdx === toIdx) return { success: true, warning: null };

      this.pushUndoSnapshot(
        roadmap,
        'move_day',
        `Moved Day ${fromDayIndex} to position ${toDayIndex}`
      );

      const [movedDay] = roadmap.days.splice(fromIdx, 1);
      roadmap.days.splice(toIdx, 0, movedDay);

      // Renumber sequence indices
      roadmap.days.forEach((d, idx) => { d.sequenceIndex = idx + 1; });

      // Prerequisite Advisory Check
      let advisory = null;
      const GraphEngineRef = getGraphEngine();
      if (GraphEngineRef && typeof GraphEngineRef.checkPrerequisites === 'function') {
        const movedTopics = (movedDay.tasks || []).map(t => t.topicId);
        // If moving earlier, check if any earlier topic was supposed to be a prereq
        if (toIdx < fromIdx) {
          advisory = `Advisory: Check that topics (${movedTopics.join(', ')}) fulfill required foundational prerequisites.`;
        }
      }

      return {
        success: true,
        advisory,
        newSequenceIndex: toIdx + 1
      };
    },

    /**
     * Move Task to another day
     */
    /**
     * Move Task to another day
     */
    moveTask(progressRef, arg1, arg2, arg3) {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      let targetDayIndex;
      let foundTask = null;
      let sourceDay = null;

      if (typeof arg1 === 'number' && typeof arg2 === 'string' && typeof arg3 === 'number') {
        const fromDayIndex = arg1;
        const streamType = arg2;
        targetDayIndex = arg3;
        sourceDay = roadmap.days[fromDayIndex - 1];
        if (sourceDay && Array.isArray(sourceDay.tasks)) {
          const tIdx = sourceDay.tasks.findIndex(t => t.stream === streamType);
          if (tIdx !== -1) {
            foundTask = sourceDay.tasks.splice(tIdx, 1)[0];
          }
        }
      } else {
        const taskId = arg1;
        targetDayIndex = arg2;
        for (const d of roadmap.days) {
          const tIdx = (d.tasks || []).findIndex(t => t.taskId === taskId);
          if (tIdx !== -1) {
            foundTask = d.tasks.splice(tIdx, 1)[0];
            sourceDay = d;
            break;
          }
        }
      }

      const targetDay = roadmap.days[targetDayIndex - 1];
      if (!targetDay) return { success: false, message: 'Target day not found.' };
      if (!foundTask) return { success: false, message: 'Task not found.' };

      this.pushUndoSnapshot(
        roadmap,
        'move_task',
        `Moved task "${foundTask.subtopicId || foundTask.topicId}" from Day ${sourceDay?.sequenceIndex} to Day ${targetDayIndex}`
      );

      if (!Array.isArray(targetDay.tasks)) targetDay.tasks = [];
      targetDay.tasks.push(foundTask);
      this.normalizeRoadmap(roadmap);

      return {
        success: true,
        taskId: foundTask.taskId,
        fromDay: sourceDay?.sequenceIndex,
        toDay: targetDayIndex
      };
    },

    /**
     * Reorder tasks within a day
     */
    reorderTasksWithinDay(progressRef, dayIndex, taskIdsOrder = []) {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      const day = roadmap.days[dayIndex - 1];
      if (!day || !Array.isArray(day.tasks)) return { success: false };

      this.pushUndoSnapshot(
        roadmap,
        'reorder_tasks',
        `Reordered tasks in Day ${dayIndex}`
      );

      const taskMap = {};
      day.tasks.forEach(t => { taskMap[t.taskId] = t; });

      const newTasks = [];
      taskIdsOrder.forEach(id => {
        if (taskMap[id]) {
          newTasks.push(taskMap[id]);
          delete taskMap[id];
        }
      });
      // Append any remaining
      Object.values(taskMap).forEach(t => newTasks.push(t));

      day.tasks = newTasks;
      this.normalizeRoadmap(roadmap);
      return { success: true };
    },

    /**
     * Get unique ordered topic list and statistics for a given stream
     */
    getTopicsList(progressRef, streamType = 'current_learning', explicitRoadmap = null) {
      const roadmap = explicitRoadmap || this.getActiveRoadmapObj(progressRef);
      if (!roadmap || !Array.isArray(roadmap.days)) return [];

      const topicMap = new Map();
      const topicOrder = [];

      roadmap.days.forEach(day => {
        if (day.isBufferDay || day.dayType === 'buffer') return;
        const task = (day.tasks || []).find(t => t.stream === streamType);
        const streamObj = day.streams?.[streamType];
        const topic = task?.topicId || task?.topic || streamObj?.topic || (streamType === 'current_learning' ? day.topic : '');
        if (!topic) return;

        const subtopic = task?.subtopicId || streamObj?.subtopic || '';
        const problemIds = task?.problemIds || streamObj?.problemIds || [];

        if (!topicMap.has(topic)) {
          topicMap.set(topic, {
            topic,
            days: [],
            subtopics: new Set(),
            problemIds: new Set(),
            completedDays: 0,
            tasks: []
          });
          topicOrder.push(topic);
        }
        const data = topicMap.get(topic);
        data.days.push(day.sequenceIndex || day.dayNumber || (data.days.length + 1));
        if (subtopic) data.subtopics.add(subtopic);
        problemIds.forEach(pid => data.problemIds.add(pid));
        if (task?.status === 'completed' || day.isCompleted) data.completedDays++;
        if (task) data.tasks.push(task);
      });

      return topicOrder.map((topic, index) => {
        const d = topicMap.get(topic);
        return {
          topic,
          index,
          order: index + 1,
          dayCount: d.days.length,
          startDay: d.days.length > 0 ? Math.min(...d.days) : 0,
          endDay: d.days.length > 0 ? Math.max(...d.days) : 0,
          completedCount: d.completedDays,
          problemCount: d.problemIds.size,
          problemIds: Array.from(d.problemIds),
          subtopics: Array.from(d.subtopics)
        };
      });
    },

    /**
     * Move an entire topic UP or DOWN (or to a target index) within a learning stream
     * Re-allocates contiguous daily task assignments while strictly preserving completed task history & problem identity
     */
    moveTopic(progressRef, streamType = 'current_learning', topicName, directionOrNewIndex) {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      if (!roadmap || !Array.isArray(roadmap.days)) {
        return { success: false, message: 'Invalid roadmap' };
      }

      const topicList = this.getTopicsList(progressRef, streamType);
      const topics = topicList.map(t => t.topic);
      const currentIndex = topics.indexOf(topicName);
      if (currentIndex === -1) {
        return { success: false, message: `Topic "${topicName}" not found in ${streamType}` };
      }

      let targetIndex;
      if (directionOrNewIndex === 'up') {
        targetIndex = Math.max(0, currentIndex - 1);
      } else if (directionOrNewIndex === 'down') {
        targetIndex = Math.min(topics.length - 1, currentIndex + 1);
      } else if (typeof directionOrNewIndex === 'number') {
        targetIndex = Math.max(0, Math.min(topics.length - 1, directionOrNewIndex));
      } else {
        return { success: false, message: `Invalid direction: ${directionOrNewIndex}` };
      }

      if (targetIndex === currentIndex) {
        return { success: true, message: 'Topic is already at requested position', unchanged: true, newIndex: targetIndex, topics };
      }

      const newTopicOrder = [...topics];
      const [removed] = newTopicOrder.splice(currentIndex, 1);
      newTopicOrder.splice(targetIndex, 0, removed);

      const streamLabel = streamType === 'current_learning' ? 'Current Learning' : 'Foundation Revision';
      const actionDesc = `Moved topic "${topicName}" ${directionOrNewIndex === 'up' || targetIndex < currentIndex ? 'up' : 'down'} to position ${targetIndex + 1} in ${streamLabel}`;

      return this.reorderTopics(progressRef, streamType, newTopicOrder, { actionDesc });
    },

    /**
     * Reorder topics in a stream according to a custom topic array
     */
    reorderTopics(progressRef, streamType = 'current_learning', newTopicOrder = [], options = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      if (!roadmap || !Array.isArray(roadmap.days)) {
        return { success: false, message: 'Invalid roadmap' };
      }
      if (!Array.isArray(newTopicOrder) || newTopicOrder.length === 0) {
        return { success: false, message: 'Empty or invalid newTopicOrder array' };
      }

      const streamLabel = streamType === 'current_learning' ? 'Current Learning' : 'Foundation Revision';
      const actionDesc = options.actionDesc || `Reordered topics in ${streamLabel}`;

      this.pushUndoSnapshot(
        roadmap,
        'reorder_topics',
        actionDesc
      );

      // Collect tasks grouped by topic for this stream across all non-buffer days
      const tasksByTopic = new Map();
      const learningDays = [];

      roadmap.days.forEach(day => {
        if (day.isBufferDay) return;
        const taskIdx = (day.tasks || []).findIndex(t => t.stream === streamType);
        if (taskIdx === -1) return;

        const task = day.tasks[taskIdx];
        const topic = task.topicId || 'Other';
        if (!tasksByTopic.has(topic)) {
          tasksByTopic.set(topic, []);
        }
        tasksByTopic.get(topic).push(task);
        learningDays.push({ day, taskIdx });
      });

      // Assemble reordered stream tasks pool
      const reorderedStreamTasks = [];
      newTopicOrder.forEach(topic => {
        if (tasksByTopic.has(topic)) {
          reorderedStreamTasks.push(...tasksByTopic.get(topic));
          tasksByTopic.delete(topic);
        }
      });
      // Append any unmentioned remaining topics if any
      for (const [, tasks] of tasksByTopic.entries()) {
        reorderedStreamTasks.push(...tasks);
      }

      // Reassign tasks back into learning days
      const totalToAssign = Math.min(learningDays.length, reorderedStreamTasks.length);
      for (let i = 0; i < totalToAssign; i++) {
        const { day, taskIdx } = learningDays[i];
        const newTask = deepClone(reorderedStreamTasks[i]);
        newTask.taskId = `task_${day.sequenceIndex}_${streamType === 'current_learning' ? 'learn' : 'revise'}`;
        day.tasks[taskIdx] = newTask;
      }

      // Prerequisite Advisory Check
      let advisory = null;
      const GraphEngineRef = getGraphEngine();
      if (GraphEngineRef && typeof GraphEngineRef.checkPrerequisites === 'function') {
        const firstTopic = newTopicOrder[0];
        if (firstTopic && (firstTopic.includes('DP') || firstTopic.includes('Dynamic Programming'))) {
          advisory = 'Advisory: Dynamic Programming relies on recursion tree state analysis and array foundations.';
        }
      }

      this.normalizeRoadmap(roadmap);

      return {
        success: true,
        stream: streamType,
        newTopicOrder,
        advisory,
        message: actionDesc
      };
    },

    /**
     * Reset topic sequence for a stream back to canonical curriculum blueprint
     */
    resetTopicOrder(progressRef, streamType = 'current_learning') {
      const defaultOrder = streamType === 'current_learning' ? this.DEFAULT_STREAM_A_TOPICS : this.DEFAULT_STREAM_B_TOPICS;
      return this.reorderTopics(progressRef, streamType, defaultOrder, {
        actionDesc: `Reset topic sequence to blueprint default for ${streamType === 'current_learning' ? 'Current Learning' : 'Foundation Revision'}`
      });
    },

    /**
     * Edit Day: Topic, Subtopic, Stream, Objectives, Problem Target, Notes, Priority, Status
     */
    editDay(progressRef, dayIndex, updates = {}, userStates = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef, userStates);
      const day = roadmap.days[dayIndex - 1];
      if (!day) return { success: false, message: 'Day not found.' };

      delete roadmap._skipAutoRepack;
      this.pushUndoSnapshot(
        roadmap,
        'edit_day',
        `Edited Day ${dayIndex}`
      );

      if (updates.dayType) day.dayType = updates.dayType;
      if (updates.notes !== undefined) day.notes = updates.notes;
      if (updates.bufferReason !== undefined) day.bufferReason = updates.bufferReason;
      if (updates.isBufferDay !== undefined) day.dayType = updates.isBufferDay ? 'buffer' : 'learning';
      if (updates.isCompleted !== undefined) {
        day._isCompleted = !!updates.isCompleted;
        if (Array.isArray(day.tasks)) {
          day.tasks.forEach(t => {
            t.status = updates.isCompleted ? 'completed' : 'pending';
          });
        }
      }

      // Handle streams updates
      if (updates.streams && typeof updates.streams === 'object') {
        if (updates.streams.current_learning) {
          const upA = updates.streams.current_learning;
          let taskA = (day.tasks || []).find(t => t.stream === 'current_learning');
          if (!taskA) {
            taskA = {
              taskId: generateId('task_learn'),
              stream: 'current_learning',
              topicId: upA.topic || 'Graphs',
              subtopicId: upA.subtopic || '',
              objectives: upA.objectives || '',
              problemIds: Array.isArray(upA.problemIds) ? [...upA.problemIds] : [],
              targetCount: upA.targetCount || 3,
              estimatedMinutes: upA.estimatedMinutes || 60,
              priority: 'high',
              required: true,
              status: 'pending'
            };
            if (!day.tasks) day.tasks = [];
            day.tasks.unshift(taskA);
          } else {
            if (upA.topic !== undefined) taskA.topicId = upA.topic;
            if (upA.subtopic !== undefined) taskA.subtopicId = upA.subtopic;
            if (upA.objectives !== undefined) taskA.objectives = upA.objectives;
            if (upA.targetCount !== undefined) taskA.targetCount = upA.targetCount;
            if (upA.estimatedMinutes !== undefined) taskA.estimatedMinutes = upA.estimatedMinutes;
            if (upA.problemIds !== undefined) taskA.problemIds = Array.isArray(upA.problemIds) ? [...upA.problemIds] : [];
            if (upA.status !== undefined) taskA.status = upA.status;
          }
        }
        if (updates.streams.foundation_revision) {
          const upB = updates.streams.foundation_revision;
          let taskB = (day.tasks || []).find(t => t.stream === 'foundation_revision');
          if (!taskB) {
            taskB = {
              taskId: generateId('task_revise'),
              stream: 'foundation_revision',
              topicId: upB.topic || 'Basics & Math',
              subtopicId: upB.subtopic || '',
              objectives: upB.objectives || '',
              problemIds: Array.isArray(upB.problemIds) ? [...upB.problemIds] : [],
              targetCount: upB.targetCount || 2,
              estimatedMinutes: upB.estimatedMinutes || 35,
              priority: 'normal',
              required: true,
              status: 'pending'
            };
            if (!day.tasks) day.tasks = [];
            day.tasks.push(taskB);
          } else {
            if (upB.topic !== undefined) taskB.topicId = upB.topic;
            if (upB.subtopic !== undefined) taskB.subtopicId = upB.subtopic;
            if (upB.objectives !== undefined) taskB.objectives = upB.objectives;
            if (upB.targetCount !== undefined) taskB.targetCount = upB.targetCount;
            if (upB.estimatedMinutes !== undefined) taskB.estimatedMinutes = upB.estimatedMinutes;
            if (upB.problemIds !== undefined) taskB.problemIds = Array.isArray(upB.problemIds) ? [...upB.problemIds] : [];
            if (upB.status !== undefined) taskB.status = upB.status;
          }
        }
      }

      // Edit or add tasks directly
      if (updates.tasks && Array.isArray(updates.tasks)) {
        day.tasks = updates.tasks;
      } else if (updates.taskUpdates) {
        const { taskId, stream, ...taskFields } = updates.taskUpdates;
        const targetTask = (day.tasks || []).find(t => (taskId && t.taskId === taskId) || (stream && t.stream === stream));
        if (targetTask) {
          Object.assign(targetTask, taskFields);
        } else if (taskFields.topicId) {
          day.tasks.push({
            taskId: generateId('task_custom'),
            stream: stream || 'current_learning',
            ...taskFields,
            status: taskFields.status || 'pending'
          });
        }
      }

      day.updatedAt = new Date().toISOString();
      roadmap.updatedAt = day.updatedAt;
      if (updates.isCompleted !== undefined && !day.isBufferDay && day.dayType !== 'buffer') {
        this.compactCompletedDaysForward(roadmap, userStates);
      }
      this.normalizeRoadmap(roadmap);
      return { success: true, day: roadmap.days[dayIndex - 1] || day };
    },

    /**
     * Split Day workload across 2 days
     */
    splitDay(progressRef, dayIndex, options = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      const day = roadmap.days[dayIndex - 1];
      if (!day) return { success: false, message: 'Day not found.' };

      this.pushUndoSnapshot(
        roadmap,
        'split_day',
        `Split workload of Day ${dayIndex} across two days`
      );

      const newDayTasks = [];

      (day.tasks || []).forEach(t => {
        if (Array.isArray(t.problemIds) && t.problemIds.length > 1) {
          const mid = Math.ceil(t.problemIds.length / 2);
          const firstHalf = t.problemIds.slice(0, mid);
          const secondHalf = t.problemIds.slice(mid);

          const newTask = deepClone(t);
          newTask.taskId = generateId('task_split');
          newTask.problemIds = secondHalf;
          newTask.targetCount = Math.max(1, Math.ceil((t.targetCount || secondHalf.length) / 2));
          newTask.estimatedMinutes = Math.max(20, Math.round((t.estimatedMinutes || 60) / 2));

          t.problemIds = firstHalf;
          t.targetCount = Math.max(1, Math.floor((t.targetCount || firstHalf.length) / 2));
          t.estimatedMinutes = Math.max(20, Math.round((t.estimatedMinutes || 60) / 2));

          newDayTasks.push(newTask);
        } else {
          const newTask = deepClone(t);
          newTask.taskId = generateId('task_split');
          newDayTasks.push(newTask);
        }
      });

      const newDay = {
        planDayId: generateId('day_split'),
        sequenceIndex: dayIndex + 1,
        scheduledDate: null,
        dayType: day.dayType || 'learning',
        notes: `Workload split from Day ${dayIndex}`,
        bufferReason: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        tasks: newDayTasks
      };

      roadmap.days.splice(dayIndex, 0, newDay);
      roadmap.days.forEach((d, idx) => { d.sequenceIndex = idx + 1; });
      this.normalizeRoadmap(roadmap);

      return {
        success: true,
        day1TasksCount: day.tasks.length,
        day2TasksCount: newDay.tasks.length,
        totalDays: roadmap.days.length
      };
    },

    /**
     * Merge compatible days
     */
    mergeDays(progressRef, firstDayIndex, secondDayIndex) {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      const d1 = roadmap.days[firstDayIndex - 1];
      const d2 = roadmap.days[secondDayIndex - 1];
      if (!d1 || !d2) return { success: false, message: 'Days to merge not found.' };

      this.pushUndoSnapshot(
        roadmap,
        'merge_days',
        `Merged Day ${secondDayIndex} into Day ${firstDayIndex}`
      );

      if (!Array.isArray(d1.tasks)) d1.tasks = [];
      if (Array.isArray(d2.tasks)) {
        d2.tasks.forEach(t2 => {
          const matchT1 = d1.tasks.find(t1 => t1.stream === t2.stream);
          if (matchT1) {
            const pIds = [...(matchT1.problemIds || [])];
            (t2.problemIds || []).forEach(pid => {
              if (!pIds.includes(pid)) pIds.push(pid);
            });
            matchT1.problemIds = pIds;
            matchT1.targetCount = (matchT1.targetCount || 0) + (t2.targetCount || 0);
            matchT1.estimatedMinutes = (matchT1.estimatedMinutes || 0) + (t2.estimatedMinutes || 0);
          } else {
            d1.tasks.push(deepClone(t2));
          }
        });
      }
      d1.notes = [d1.notes, d2.notes].filter(Boolean).join(' | ');

      // Remove second day
      const removeIdx = secondDayIndex - 1;
      roadmap.days.splice(removeIdx, 1);
      roadmap.days.forEach((d, idx) => { d.sequenceIndex = idx + 1; });
      this.normalizeRoadmap(roadmap);

      return {
        success: true,
        mergedDayTasksCount: d1.tasks.length,
        totalDays: roadmap.days.length
      };
    },

    /**
     * Skip Task with audit reason (Never marks problem as mastered in SRS)
     */
    skipTask(progressRef, arg1, arg2, arg3, arg4) {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      let foundTask = null;
      let reason = '';

      if (typeof arg1 === 'number') {
        const dayIndex = arg1;
        const streamType = arg2;
        reason = arg3 || '';
        const day = roadmap.days[dayIndex - 1];
        if (day && Array.isArray(day.tasks)) {
          foundTask = day.tasks.find(t => t.stream === streamType);
        }
      } else {
        const taskId = arg1;
        reason = arg2 || '';
        for (const d of roadmap.days) {
          foundTask = (d.tasks || []).find(t => t.taskId === taskId);
          if (foundTask) break;
        }
      }

      if (!foundTask) return { success: false, message: 'Task not found.' };

      this.pushUndoSnapshot(
        roadmap,
        'skip_task',
        `Skipped task "${foundTask.subtopicId || foundTask.topicId}" (${reason || 'Learner skipped'})`
      );

      foundTask.status = 'skipped';
      foundTask.skippedReason = reason || 'Skipped by learner';
      foundTask.skippedAt = new Date().toISOString();
      this.normalizeRoadmap(roadmap);

      return { success: true, task: foundTask };
    },

    /**
     * Replace Task while preserving audit trail
     */
    replaceTask(progressRef, taskId, newTaskData = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      let foundTask = null;

      for (const d of roadmap.days) {
        foundTask = (d.tasks || []).find(t => t.taskId === taskId);
        if (foundTask) break;
      }

      if (!foundTask) return { success: false, message: 'Task not found.' };

      this.pushUndoSnapshot(
        roadmap,
        'replace_task',
        `Replaced task "${foundTask.subtopicId}" with "${newTaskData.subtopicId || newTaskData.topicId}"`
      );

      const oldId = foundTask.taskId;
      Object.assign(foundTask, newTaskData);
      foundTask.replacedFrom = oldId;
      foundTask.status = 'pending';
      this.normalizeRoadmap(roadmap);

      return { success: true, task: foundTask };
    },

    /**
     * Defer Task
     */
    deferTask(progressRef, arg1, arg2, arg3) {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      let foundTask = null;
      let reason = '';

      if (typeof arg1 === 'number') {
        const dayIndex = arg1;
        const streamType = arg2;
        reason = arg3 || '';
        const day = roadmap.days[dayIndex - 1];
        if (day && Array.isArray(day.tasks)) {
          foundTask = day.tasks.find(t => t.stream === streamType);
        }
      } else {
        const taskId = arg1;
        reason = arg2 || '';
        for (const d of roadmap.days) {
          foundTask = (d.tasks || []).find(t => t.taskId === taskId);
          if (foundTask) break;
        }
      }

      if (!foundTask) return { success: false, message: 'Task not found.' };

      this.pushUndoSnapshot(
        roadmap,
        'defer_task',
        `Deferred task "${foundTask.subtopicId || foundTask.topicId}" (${reason || 'Learner deferred'})`
      );

      foundTask.status = 'deferred';
      foundTask.deferredReason = reason || 'Intentionally deferred';
      this.normalizeRoadmap(roadmap);

      return { success: true, task: foundTask };
    },

    /**
     * Extend Roadmap Beyond 120 Days
     * Adds Day 121+ with revision cycles, mock interviews, or weak-topic repair
     * Does NOT destroy or overwrite existing roadmap!
     */
    extendRoadmap(progressRef, numDays = 7, blockType = 'revision_cycle') {
      const roadmap = this.getActiveRoadmapObj(progressRef);
      const count = Math.max(1, parseInt(numDays, 10) || 7);
      const currentTotal = roadmap.days.length;

      this.pushUndoSnapshot(
        roadmap,
        'extend_roadmap',
        `Extended roadmap by ${count} days (${blockType}) from Day ${currentTotal + 1}`
      );

      for (let i = 1; i <= count; i++) {
        const seq = currentTotal + i;
        const newDayId = `day_${seq}`;
        const cycleDay = ((seq - 1) % 7) + 1;
        let dayType = 'learning';
        if (cycleDay === 6) dayType = 'review';
        else if (cycleDay === 7) dayType = 'assessment';

        const tasks = [];
        if (blockType === 'mock_interview_block') {
          tasks.push({
            taskId: `task_${seq}_mock`,
            stream: 'current_learning',
            topicId: 'Mock Interviews',
            subtopicId: `FAANG Full-Round Simulation ${i}`,
            objectives: 'Solve 2 Medium and 1 Hard problem under 45-min interview time constraints.',
            problemIds: ['prob-27-2sum-problem', 'prob-227-number-of-islands'],
            targetCount: 3,
            estimatedMinutes: 60,
            priority: 'high',
            required: true,
            status: 'pending'
          });
        } else if (blockType === 'weak_topic_repair') {
          tasks.push({
            taskId: `task_${seq}_repair`,
            stream: 'current_learning',
            topicId: 'Weak-Topic Repair',
            subtopicId: `Targeted Repair Drill ${i}`,
            objectives: 'Intensive pattern reinforcement for low-confidence areas.',
            problemIds: [],
            targetCount: 2,
            estimatedMinutes: 50,
            priority: 'high',
            required: true,
            status: 'pending'
          });
        } else {
          // Additional revision cycle
          const milestone = getStreamBBlueprint(seq);
          tasks.push({
            taskId: `task_${seq}_rev_cycle`,
            stream: 'current_learning',
            topicId: milestone.topic,
            subtopicId: `${milestone.subtopic} (Cycle 2)`,
            objectives: milestone.objectives,
            problemIds: [...milestone.suggestedProblemIds],
            targetCount: 2,
            estimatedMinutes: 50,
            priority: 'normal',
            required: true,
            status: 'pending'
          });
        }

        roadmap.days.push({
          planDayId: newDayId,
          sequenceIndex: seq,
          scheduledDate: null,
          dayType,
          notes: `Extended block (${blockType})`,
          bufferReason: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          tasks
        });
      }

      this.normalizeRoadmap(roadmap);

      return {
        success: true,
        addedDays: count,
        newTotalDays: roadmap.days.length
      };
    },

    /**
     * Restore Original Default 120-Day Template (preserving userStates solve history)
     */
    restoreDefaultRoadmap(progressRef, userStates = {}, options = {}) {
      const requestedTrack = options.track || (progressRef && progressRef.activeTrack === 'pedagogical_120' ? 'pedagogical_120' : 'dual_stream_120');
      const roadmap = requestedTrack === 'pedagogical_120'
        ? this.getPedagogical120Roadmap(progressRef, userStates)
        : this.get120DayRoadmap(progressRef, userStates);
      this.pushUndoSnapshot(
        roadmap,
        'restore_template',
        `Restored original 120-day plan (${requestedTrack})`
      );

      const pristine = this.generateBaselineTemplate(userStates, {
        track: requestedTrack,
        disableAdaptiveOffset: true
      });
      roadmap.days = pristine.days;
      roadmap.settings = pristine.settings;
      roadmap.problemListCompletedIds = [];
      roadmap.laterProblemIds = [];
      roadmap.laterProblemTopics = {};
      if (progressRef) {
        progressRef.completedDays = {};
        progressRef.deferredRollovers = {};
      }
      delete roadmap.streamAOffset;
      roadmap._skipAutoRepack = true;
      roadmap.updatedAt = new Date().toISOString();
      this.normalizeRoadmap(roadmap);

      return { success: true, track: requestedTrack, totalDays: roadmap.days.length };
    },

    /**
     * Authoritative Daily Resolver:
     * Reads today's scheduled roadmap tasks, actual topic/problem progress,
     * genuinely due SRS reviews, and produces authoritative plan with adaptive difference detection.
     */
    /**
     * Advance from dayNumber to the next non-buffer day while carrying forward any unsolved
     * Stream A & Stream B tasks/revisions so the next day displays both days' combined workload.
     */
    advanceDayWithRollover(progressRef, dayNumber, allProblems = [], userStates = {}, options = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef, userStates);
      if (!roadmap || !Array.isArray(roadmap.days) || roadmap.days.length === 0) {
        return { success: false, rolledOver: false, message: 'Active roadmap not found.' };
      }

      const targetNum = dayNumber || 1;
      const dayIdx = roadmap.days.findIndex(d => (d.sequenceIndex || d.dayNumber) === targetNum);
      if (dayIdx === -1) {
        return { success: false, rolledOver: false, message: `Day ${targetNum} not found in roadmap.` };
      }

      const activeDay = roadmap.days[dayIdx];
      const nextIdx = roadmap.days.findIndex((d, idx) => idx > dayIdx && d.dayType !== 'buffer');
      const nextDay = nextIdx !== -1 ? roadmap.days[nextIdx] : null;
      const nextDayNum = nextDay ? (nextDay.sequenceIndex || nextDay.dayNumber) : null;

      const probList = Array.isArray(allProblems) && allProblems.length > 0
        ? allProblems
        : (typeof DEFAULT_DSA_SHEETS !== 'undefined' ? DEFAULT_DSA_SHEETS : []);
      const deferredMap = (progressRef && progressRef.deferredRollovers) || {};
      const isProbSolved = (id) => {
        const st = userStates && userStates[id];
        return Boolean(st && (st.lastReviewed || st.solved));
      };

      const srcStreamATask = (activeDay.tasks || []).find(t => t.stream === 'current_learning') || null;
      let srcStreamBTask = (activeDay.tasks || []).find(t => t.stream === 'foundation_revision') || null;

      const REEngine = getRevisionEligibilityEngine();
      if (REEngine && typeof REEngine.computeStreamBTask === 'function' && (!srcStreamBTask || !srcStreamBTask._manuallyEdited)) {
        try {
          const dueSRSIds = typeof REEngine.getDueSRSIds === 'function' ? REEngine.getDueSRSIds(userStates, probList) : new Set();
          const currData = getCurriculumData();
          const streamBBlueprint = currData ? currData.getStreamBDay(targetNum) : null;
          const liveB = REEngine.computeStreamBTask(targetNum, userStates, probList, dueSRSIds, streamBBlueprint, new Set(srcStreamATask?.problemIds || []));
          const streamATopicCanon = (srcStreamATask && (srcStreamATask.topicId || srcStreamATask.topic) || '').trim().toLowerCase();
          const liveBTopicCanon = (!liveB || liveB.empty) ? '' : (liveB.topicId || liveB.topic || '').trim().toLowerCase();
          if (liveB && !liveB.empty && !(liveBTopicCanon && streamATopicCanon && liveBTopicCanon === streamATopicCanon)) {
            srcStreamBTask = liveB;
          }
        } catch (_) { }
      }

      const savedSrcBTask = (activeDay.tasks || []).find(t => t.stream === 'foundation_revision') || null;
      const srcAIds = Array.isArray(srcStreamATask?.problemIds) ? srcStreamATask.problemIds : [];
      const srcBIds = Array.from(new Set([
        ...(Array.isArray(savedSrcBTask?.carriedOverIds) ? savedSrcBTask.carriedOverIds : []),
        ...(Array.isArray(srcStreamBTask?.problemIds) ? srcStreamBTask.problemIds : [])
      ]));

      const unsolvedA = srcAIds.filter(id => id && !isProbSolved(id) && !deferredMap[id]);
      const unsolvedB = srcBIds.filter(id => id && !isProbSolved(id) && !deferredMap[id]);

      // Mark completed/rolled-over on source day so today advances cleanly to nextDay
      activeDay._isCompleted = true;
      if (nextDayNum) activeDay._rolledOverTo = nextDayNum;
      if (Array.isArray(activeDay.tasks)) {
        activeDay.tasks.forEach(t => {
          if (t.status !== 'skipped') t.status = 'completed';
        });
      }

      let carriedCount = 0;
      if (nextDay) {
        const srcMap = activeDay.carriedOverMap || {};
        nextDay.carriedOverMap = { ...(nextDay.carriedOverMap || {}) };
        [...unsolvedA, ...unsolvedB].forEach(id => {
          if (!nextDay.carriedOverMap[id]) {
            nextDay.carriedOverMap[id] = srcMap[id] || targetNum;
          }
        });

        if (!Array.isArray(nextDay.tasks)) nextDay.tasks = [];

        if (unsolvedA.length > 0) {
          let targetATask = nextDay.tasks.find(t => t.stream === 'current_learning');
          if (!targetATask) {
            targetATask = {
              taskId: `task_${nextDayNum}_learn`,
              stream: 'current_learning',
              topicId: srcStreamATask?.topicId || 'Binary Trees & BST',
              subtopicId: srcStreamATask?.subtopicId || 'Carried Forward Practice',
              objectives: srcStreamATask?.objectives || '',
              problemIds: [],
              targetCount: 0,
              estimatedMinutes: 60,
              priority: 'high',
              required: true,
              prerequisites: [],
              status: 'pending'
            };
            nextDay.tasks.unshift(targetATask);
          }
          const existingA = Array.isArray(targetATask.problemIds) ? targetATask.problemIds : [];
          targetATask.carriedOverIds = Array.from(new Set([...(targetATask.carriedOverIds || []), ...unsolvedA]));
          targetATask.problemIds = Array.from(new Set([...unsolvedA, ...existingA]));
          targetATask.targetCount = targetATask.problemIds.length;
          targetATask.status = 'pending';
          carriedCount += unsolvedA.length;
        }

        if (unsolvedB.length > 0) {
          let targetBTask = nextDay.tasks.find(t => t.stream === 'foundation_revision');
          if (!targetBTask) {
            targetBTask = {
              taskId: `task_${nextDayNum}_revise`,
              stream: 'foundation_revision',
              topicId: srcStreamBTask?.topicId || 'Arrays & Hashing',
              subtopicId: srcStreamBTask?.subtopicId || 'Carried Revision',
              objectives: srcStreamBTask?.objectives || '',
              problemIds: [],
              targetCount: 0,
              estimatedMinutes: 35,
              priority: 'normal',
              required: false,
              prerequisites: [],
              status: 'pending'
            };
            nextDay.tasks.push(targetBTask);
          }
          const existingB = Array.isArray(targetBTask.problemIds) ? targetBTask.problemIds : [];
          targetBTask.carriedOverIds = Array.from(new Set([...(targetBTask.carriedOverIds || []), ...unsolvedB]));
          targetBTask.problemIds = Array.from(new Set([...unsolvedB, ...existingB]));
          targetBTask.targetCount = Math.max(targetBTask.targetCount || 0, targetBTask.problemIds.length);
          targetBTask.status = 'pending';
          carriedCount += unsolvedB.length;
        }

        // Rebase scheduled dates from nextIdx onward so calendar tracking starts fresh from todayDate
        const baseDate = (options.todayDate instanceof Date) ? new Date(options.todayDate) : new Date();
        for (let i = nextIdx; i < roadmap.days.length; i++) {
          const dDate = new Date(baseDate);
          dDate.setDate(baseDate.getDate() + (i - nextIdx));
          roadmap.days[i].scheduledDate = toLocalDateString(dDate);
        }
      }

      return {
        success: true,
        rolledOver: true,
        fromDay: targetNum,
        completedDay: targetNum,
        nextDayNumber: nextDayNum,
        nextTopic: nextDay?.tasks?.find(t => t.stream === 'current_learning')?.topicId || '',
        carriedStreamA: unsolvedA.length,
        carriedStreamB: unsolvedB.length,
        carriedCount
      };
    },

    /**
     * Automatically detects if the current uncompleted day's scheduledDate is in the past (< todayStr)
     * and carries its unsolved tasks/revisions forward into the next day so both days' tasks combine.
     */
    rolloverMissedDays(progressRef, allProblems = [], userStates = {}, options = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef, userStates);
      if (!roadmap || !Array.isArray(roadmap.days) || roadmap.days.length === 0) {
        return { rolledOver: false };
      }

      const now = (options.asOfDate instanceof Date) ? options.asOfDate : new Date();
      const todayStr = toLocalDateString(now);

      const activeDay = roadmap.days.find(d =>
        d.dayType !== 'buffer' && !d.isCompleted && !d._isCompleted &&
        (d.tasks || []).some(t => t.status !== 'completed' && t.status !== 'skipped')
      );

      if (!activeDay || !activeDay.scheduledDate || activeDay.scheduledDate >= todayStr) {
        return {
          rolledOver: false,
          dayNumber: activeDay ? (activeDay.sequenceIndex || activeDay.dayNumber) : 1
        };
      }

      const sourceDayNum = activeDay.sequenceIndex || activeDay.dayNumber || 1;
      const nextExists = roadmap.days.some(d => (d.sequenceIndex || d.dayNumber) > sourceDayNum && d.dayType !== 'buffer');
      if (!nextExists) {
        return { rolledOver: false, dayNumber: sourceDayNum };
      }

      return this.advanceDayWithRollover(progressRef, sourceDayNum, allProblems, userStates, {
        ...options,
        todayDate: now
      });
    },

    /**
     * Keep completed non-buffer days contiguous at the front of each phase so completing
     * future work (e.g. Day 15 while on Day 10) completes the frontier slot (Day 10) and
     * shifts earlier pending days cleanly forward without leaving completed gaps in the middle.
     */
    compactCompletedDaysForward(roadmap, userStates = {}) {
      if (!roadmap || !Array.isArray(roadmap.days) || roadmap.days.length === 0) {
        return { changed: false, movedCount: 0 };
      }

      const isProbSolved = (id) => {
        const st = userStates && userStates[id];
        return Boolean(st && (st.lastReviewed || st.solved) && st.lastRating !== 'failed');
      };

      const isDoneForCompaction = (d) => {
        if (!d || d.isBufferDay || d.dayType === 'buffer') return false;
        if (d.isCompleted || d._isCompleted) return true;
        const taskA = (d.tasks || []).find(t => t.stream === 'current_learning');
        const streamAIds = taskA?.problemIds || [];
        if (taskA && (taskA._repackedEmpty || (taskA.status === 'completed' && streamAIds.length === 0))) {
          return true;
        }
        const allASolved = streamAIds.length > 0 && streamAIds.every(isProbSolved);
        if (!allASolved) return false;
        if (roadmap.track === 'pedagogical_120') return true;
        const taskB = (d.tasks || []).find(t => t.stream === 'foundation_revision');
        const bIds = taskB?.problemIds || [];
        return !taskB || taskB.empty || taskB.status === 'completed' ||
          taskB.status === 'skipped' || bIds.length === 0 || bIds.every(isProbSolved);
      };

      const isDualStream120 = roadmap.track === 'dual_stream_120' && roadmap.roadmapId === 'roadmap_120_master' && roadmap.days.length >= 110;
      const maxLearningDay = isDualStream120 ? 90 : roadmap.days.length;
      const zones = [
        roadmap.days.filter((d, i) => d && (d.sequenceIndex || d.dayNumber || (i + 1)) <= maxLearningDay && !d.isBufferDay && d.dayType !== 'buffer'),
        isDualStream120
          ? roadmap.days.filter((d, i) => d && (d.sequenceIndex || d.dayNumber || (i + 1)) > maxLearningDay && !d.isBufferDay && d.dayType !== 'buffer')
          : []
      ];

      let totalMoved = 0;
      const nowISO = new Date().toISOString();

      zones.forEach(zoneDays => {
        if (zoneDays.length < 2) return;
        const doneFlags = zoneDays.map(isDoneForCompaction);
        let sawPending = false;
        let hasGap = false;
        for (let i = 0; i < doneFlags.length; i++) {
          if (!doneFlags[i]) sawPending = true;
          else if (sawPending) { hasGap = true; break; }
        }
        if (!hasGap) return;

        const completedPayloads = [];
        const pendingPayloads = [];
        zoneDays.forEach((d, idx) => {
          const payload = {
            tasks: d.tasks,
            notes: d.notes || '',
            topic: d.topic,
            subtopic: d.subtopic,
            objectives: d.objectives,
            _isCompleted: doneFlags[idx] ? true : d._isCompleted,
            _repackedEmpty: d._repackedEmpty,
            _laterEmpty: d._laterEmpty,
            _compactedSolvedIds: d._compactedSolvedIds,
            _rolledOverTo: d._rolledOverTo,
            carriedOverMap: d.carriedOverMap
          };
          if (doneFlags[idx]) {
            completedPayloads.push(payload);
          } else {
            pendingPayloads.push(payload);
          }
        });

        const reordered = [...completedPayloads, ...pendingPayloads];
        zoneDays.forEach((slotDay, idx) => {
          const src = reordered[idx];
          if (slotDay.tasks !== src.tasks) totalMoved++;
          slotDay.tasks = src.tasks;
          slotDay.notes = src.notes || '';
          if (src.topic !== undefined) slotDay.topic = src.topic; else delete slotDay.topic;
          if (src.subtopic !== undefined) slotDay.subtopic = src.subtopic; else delete slotDay.subtopic;
          if (src.objectives !== undefined) slotDay.objectives = src.objectives; else delete slotDay.objectives;
          if (src._isCompleted !== undefined) slotDay._isCompleted = src._isCompleted; else delete slotDay._isCompleted;
          if (src._repackedEmpty) slotDay._repackedEmpty = true; else delete slotDay._repackedEmpty;
          if (src._laterEmpty) slotDay._laterEmpty = true; else delete slotDay._laterEmpty;
          if (Array.isArray(src._compactedSolvedIds) && src._compactedSolvedIds.length > 0) {
            slotDay._compactedSolvedIds = src._compactedSolvedIds;
          } else {
            delete slotDay._compactedSolvedIds;
          }
          if (src._rolledOverTo !== undefined) slotDay._rolledOverTo = src._rolledOverTo; else delete slotDay._rolledOverTo;
          if (src.carriedOverMap !== undefined) slotDay.carriedOverMap = src.carriedOverMap; else delete slotDay.carriedOverMap;
          slotDay.updatedAt = nowISO;
        });
      });

      if (totalMoved > 0) {
        roadmap.updatedAt = nowISO;
        this.normalizeRoadmap(roadmap);
      }
      return { changed: totalMoved > 0, movedCount: totalMoved };
    },

    /**
     * Remove problems solved directly from the Problem List (or already solved on future days)
     * out of pending daily plan slots into `roadmap.problemListCompletedIds`, and shift remaining
     * unsolved problems forward across pending days within each topic block.
     */
    repackSolvedFromPlan(progressRef, userStates = {}, options = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef, userStates);
      if (!roadmap || !Array.isArray(roadmap.days) || roadmap.days.length === 0) {
        return { changed: false, movedIds: [] };
      }

      if (options.solvedIds || options.forceRepack || options.syncAllPending) {
        delete roadmap._skipAutoRepack;
      } else if (options.passiveSync && roadmap._skipAutoRepack) {
        return { changed: false, movedIds: [] };
      }

      const isProbSolved = (id) => {
        const st = userStates && userStates[id];
        return Boolean(st && (st.lastReviewed || st.solved) && st.lastRating !== 'failed');
      };

      roadmap.problemListCompletedIds = Array.isArray(roadmap.problemListCompletedIds)
        ? roadmap.problemListCompletedIds.filter(id => id && isProbSolved(id))
        : [];
      roadmap.laterProblemIds = Array.isArray(roadmap.laterProblemIds)
        ? Array.from(new Set(roadmap.laterProblemIds.filter(id => id && !isProbSolved(id))))
        : [];
      if (roadmap.laterProblemTopics && typeof roadmap.laterProblemTopics === 'object') {
        const keepLater = new Set(roadmap.laterProblemIds);
        Object.keys(roadmap.laterProblemTopics).forEach(k => {
          if (!keepLater.has(k)) delete roadmap.laterProblemTopics[k];
        });
      }
      const shiftedSet = new Set(roadmap.problemListCompletedIds);
      const laterSet = new Set(roadmap.laterProblemIds);
      const newlyAdded = [];

      const addMovedId = (id) => {
        if (!id || !isProbSolved(id)) return;
        if (!shiftedSet.has(id)) {
          shiftedSet.add(id);
          roadmap.problemListCompletedIds.push(id);
          newlyAdded.push(id);
        }
      };

      if (Array.isArray(options.solvedIds)) {
        options.solvedIds.forEach(addMovedId);
      } else if (typeof options.solvedIds === 'string') {
        addMovedId(options.solvedIds);
      }

      const activeDayObj = roadmap.days.find(d =>
        d.dayType !== 'buffer' && !d.isCompleted && !d._isCompleted &&
        (d.tasks || []).some(t => t.status !== 'completed' && t.status !== 'skipped')
      );
      const todayNum = activeDayObj ? (activeDayObj.sequenceIndex || activeDayObj.dayNumber || 1) : 1;
      const isDualStream120 = roadmap.track === 'dual_stream_120' && roadmap.roadmapId === 'roadmap_120_master' && roadmap.days.length >= 110;
      const maxLearningDay = isDualStream120 ? 90 : roadmap.days.length;

      // Protect today's active Dashboard problems from being yanked out by Phase 6 revision repeats
      const todayActiveIds = new Set();
      roadmap.days.forEach((day, idx) => {
        if (!day || day.isCompleted || day._isCompleted || day.dayType === 'buffer') return;
        const dayNum = day.sequenceIndex || day.dayNumber || (idx + 1);
        if (dayNum > todayNum) return;
        const taskA = (day.tasks || []).find(t => t.stream === 'current_learning');
        if (taskA && Array.isArray(taskA.problemIds)) {
          taskA.problemIds.forEach(pid => { if (pid) todayActiveIds.add(pid); });
        }
      });

      // Collect solves from future pending new-learning days (never from today's active items unless explicit)
      roadmap.days.forEach((day, idx) => {
        if (!day || day.isCompleted || day._isCompleted || day.dayType === 'buffer') return;
        const dayNum = day.sequenceIndex || day.dayNumber || (idx + 1);
        if (dayNum > maxLearningDay) return;
        if (!options.syncAllPending && dayNum <= todayNum) return;
        const taskA = (day.tasks || []).find(t => t.stream === 'current_learning');
        if (!taskA || taskA._manuallyEdited) return;
        (taskA.problemIds || []).forEach(pid => {
          if (!options.syncAllPending && todayActiveIds.has(pid)) return;
          addMovedId(pid);
        });
      });

      // Strip Marked-for-Later problems from all pending Stream B drills regardless of day
      if (laterSet.size > 0) {
        roadmap.days.forEach(day => {
          if (!day || day.isCompleted || day._isCompleted || day.dayType === 'buffer') return;
          const taskB = (day.tasks || []).find(t => t.stream === 'foundation_revision');
          if (!taskB || taskB._manuallyEdited) return;
          if (Array.isArray(taskB.problemIds)) {
            const nextB = taskB.problemIds.filter(id => id && !laterSet.has(id));
            if (nextB.length !== taskB.problemIds.length) {
              taskB.problemIds = nextB;
              taskB.targetCount = nextB.length;
              if (nextB.length === 0) {
                taskB.empty = true;
                taskB.status = 'skipped';
              }
            }
          }
          if (Array.isArray(taskB.carriedOverIds)) {
            taskB.carriedOverIds = taskB.carriedOverIds.filter(id => id && !laterSet.has(id));
          }
        });
      }

      if (shiftedSet.size === 0 && laterSet.size === 0 && !options.forceRepack) {
        const compRes = this.compactCompletedDaysForward(roadmap, userStates);
        return { changed: compRes.changed, movedIds: [] };
      }

      // Group pending non-buffer learning days into contiguous topic blocks so topic order stays fixed
      const topicBlocks = [];
      let currentBlock = null;

      roadmap.days.forEach((day, idx) => {
        const dayNum = day.sequenceIndex || day.dayNumber || (idx + 1);
        const taskA = (day.tasks || []).find(t => t.stream === 'current_learning');
        const eligible = day && dayNum <= maxLearningDay && day.dayType !== 'buffer' &&
          !day.isCompleted && !day._isCompleted && taskA && !taskA._manuallyEdited &&
          taskA.topicId && taskA.status !== 'skipped';

        if (!eligible) {
          if (currentBlock) {
            topicBlocks.push(currentBlock);
            currentBlock = null;
          }
          return;
        }
        if (!currentBlock || currentBlock.topic !== taskA.topicId) {
          if (currentBlock) topicBlocks.push(currentBlock);
          currentBlock = { topic: taskA.topicId, entries: [] };
        }
        currentBlock.entries.push({ day, task: taskA });
      });
      if (currentBlock) topicBlocks.push(currentBlock);

      let changed = newlyAdded.length > 0;
      const movedIds = [...newlyAdded];

      topicBlocks.forEach(block => {
        // Initialize stable per-day slot capacities before compacting
        block.entries.forEach(({ task }) => {
          if (!task._slotCapacity) {
            task._slotCapacity = Math.max((task.problemIds || []).length, task.targetCount || 0, 1);
          }
        });

        const uniqueRemaining = [];
        const solvedInBlock = [];
        const seen = new Set();
        let hadRemovedInBlock = false;

        block.entries.forEach(({ day, task }) => {
          (task.problemIds || []).forEach(pid => {
            if (!pid) return;
            if (shiftedSet.has(pid) || laterSet.has(pid)) {
              hadRemovedInBlock = true;
              if (shiftedSet.has(pid)) solvedInBlock.push(pid);
              if (day.carriedOverMap && day.carriedOverMap[pid]) delete day.carriedOverMap[pid];
              return;
            }
            if (!seen.has(pid)) {
              seen.add(pid);
              uniqueRemaining.push(pid);
            }
          });
        });

        if (!hadRemovedInBlock && !options.forceRepack) return;

        let offset = 0;
        let solvedCursor = 0;
        const firstPendingEntry = uniqueRemaining.length > 0 ? block.entries[0] : null;
        block.entries.forEach(({ day, task }) => {
          const cap = task._slotCapacity || 3;
          const nextIds = uniqueRemaining.slice(offset, offset + cap);
          offset += nextIds.length;

          const prevIds = Array.isArray(task.problemIds) ? task.problemIds : [];
          if (prevIds.length !== nextIds.length || prevIds.some((id, k) => id !== nextIds[k])) {
            changed = true;
          }

          task.problemIds = nextIds;
          if (Array.isArray(task.carriedOverIds)) {
            task.carriedOverIds = task.carriedOverIds.filter(id => nextIds.includes(id));
          }
          task.targetCount = nextIds.length;

          if (nextIds.length === 0) {
            const hasSolvedPreview = solvedCursor < solvedInBlock.length;
            if (hasSolvedPreview) {
              task.status = 'completed';
              task._repackedEmpty = true;
              day._repackedEmpty = true;
              delete task._laterEmpty;
              delete day._laterEmpty;
              const previewSlice = solvedInBlock.slice(solvedCursor, solvedCursor + cap);
              if (previewSlice.length > 0) {
                day._compactedSolvedIds = previewSlice;
                solvedCursor += cap;
              }
              // Preserve unsolved Stream B drills onto the active pending entry before closing this compacted day
              const taskB = (day.tasks || []).find(t => t.stream === 'foundation_revision');
              if (taskB && Array.isArray(taskB.problemIds) && taskB.problemIds.length > 0) {
                const unsolvedB = taskB.problemIds.filter(bid => bid && !isProbSolved(bid) && !laterSet.has(bid));
                if (unsolvedB.length > 0 && firstPendingEntry && firstPendingEntry.day !== day) {
                  const targetTaskB = (firstPendingEntry.day.tasks || []).find(t => t.stream === 'foundation_revision');
                  if (targetTaskB) {
                    targetTaskB.problemIds = Array.from(new Set([...(targetTaskB.problemIds || []), ...unsolvedB]));
                    targetTaskB.targetCount = targetTaskB.problemIds.length;
                    targetTaskB.status = 'pending';
                    delete targetTaskB.empty;
                  }
                }
                taskB.problemIds = taskB.problemIds.filter(bid => bid && isProbSolved(bid));
                taskB.targetCount = taskB.problemIds.length;
                if (taskB.status !== 'skipped') taskB.status = 'completed';
              }
              day._isCompleted = true;
            } else {
              task.status = 'skipped';
              task._laterEmpty = true;
              day._laterEmpty = true;
              delete task._repackedEmpty;
              delete day._repackedEmpty;
              delete day._compactedSolvedIds;
              delete day._isCompleted;
            }
          } else {
            task.status = 'pending';
            delete task._repackedEmpty;
            delete day._repackedEmpty;
            delete task._laterEmpty;
            delete day._laterEmpty;
            delete day._compactedSolvedIds;
            if (day._isCompleted && !day.isCompleted) delete day._isCompleted;
          }
        });
      });

      // Also remove shifted solved IDs from Final Phase (91..117) pending Stream A tasks
      roadmap.days.forEach((day, idx) => {
        const dayNum = day.sequenceIndex || day.dayNumber || (idx + 1);
        if (dayNum <= 90 || day.dayType === 'buffer' || day.isCompleted || day._isCompleted) return;
        const taskA = (day.tasks || []).find(t => t.stream === 'current_learning');
        if (!taskA || taskA._manuallyEdited || !Array.isArray(taskA.problemIds) || taskA.problemIds.length === 0) return;
        const filtered = taskA.problemIds.filter(pid => !shiftedSet.has(pid) && !laterSet.has(pid));
        if (filtered.length !== taskA.problemIds.length) {
          const allLaterOnly = filtered.length === 0 && taskA.problemIds.every(pid => laterSet.has(pid));
          taskA.problemIds = filtered;
          taskA.targetCount = filtered.length;
          if (filtered.length === 0) {
            if (allLaterOnly) {
              taskA.status = 'skipped';
              taskA._laterEmpty = true;
              day._laterEmpty = true;
            } else {
              taskA.status = 'completed';
              taskA._repackedEmpty = true;
              day._repackedEmpty = true;
              day._isCompleted = true;
            }
          }
          changed = true;
        }
      });

      const compRes = this.compactCompletedDaysForward(roadmap, userStates);
      if (compRes.changed) changed = true;

      if (changed) {
        roadmap.updatedAt = new Date().toISOString();
        this.normalizeRoadmap(roadmap);
      }

      return { changed, movedIds, completedList: roadmap.problemListCompletedIds };
    },

    /**
     * Reinsert a restored problem (from Unsolved or Marked-for-Later) into its matching topic's
     * earliest pending day (or Stream B fallback if topic only lives in Stream B).
     */
    reinsertProblemToPendingPlan(roadmap, probId, topicHint = null) {
      const alreadyAssigned = roadmap.days.some(d =>
        (d.tasks || []).some(t => (t.stream === 'current_learning' || t.stream === 'foundation_revision') && (t.problemIds || []).includes(probId))
      );
      if (alreadyAssigned) return false;

      const findDayForStream = (streamName) => roadmap.days.find(d => {
        const task = (d.tasks || []).find(t => t.stream === streamName);
        return d.dayType !== 'buffer' && task && (!topicHint || task.topicId === topicHint) &&
          (!d.isCompleted || d._repackedEmpty || d._laterEmpty);
      }) || roadmap.days.find(d => {
        const task = (d.tasks || []).find(t => t.stream === streamName);
        return d.dayType !== 'buffer' && task && (!topicHint || task.topicId === topicHint);
      });

      let streamUsed = 'current_learning';
      let targetDay = findDayForStream('current_learning');
      if (!targetDay) {
        const streamBMatch = findDayForStream('foundation_revision');
        if (streamBMatch) {
          targetDay = streamBMatch;
          streamUsed = 'foundation_revision';
        } else {
          targetDay = roadmap.days.find(d => d.dayType !== 'buffer' && (d.tasks || []).some(t => t.stream === 'current_learning') && (!d.isCompleted || d._repackedEmpty || d._laterEmpty));
        }
      }

      if (!targetDay) return false;
      delete targetDay._isCompleted;
      delete targetDay._repackedEmpty;
      delete targetDay._laterEmpty;
      delete targetDay._compactedSolvedIds;
      const targetTask = (targetDay.tasks || []).find(t => t.stream === streamUsed);
      if (!targetTask) return false;
      targetTask.status = 'pending';
      delete targetTask._repackedEmpty;
      delete targetTask._laterEmpty;
      delete targetTask.empty;
      targetTask.problemIds = [probId, ...(targetTask.problemIds || [])];
      targetTask.targetCount = Math.max(targetTask.targetCount || 0, targetTask.problemIds.length);
      return true;
    },

    /**
     * Restore a problem back into its topic's first pending day if it is marked unsolved later.
     */
    restoreUnsolvedToPlan(progressRef, probId, userStates = {}, topicHint = null) {
      const roadmap = this.getActiveRoadmapObj(progressRef, userStates);
      if (!roadmap || !probId || !Array.isArray(roadmap.problemListCompletedIds)) {
        return { restored: false };
      }
      const idxInList = roadmap.problemListCompletedIds.indexOf(probId);
      if (idxInList === -1) return { restored: false };
      roadmap.problemListCompletedIds.splice(idxInList, 1);

      this.reinsertProblemToPendingPlan(roadmap, probId, topicHint);
      this.repackSolvedFromPlan(progressRef, userStates, { forceRepack: true });
      return { restored: true };
    },

    /**
     * Mark a problem "For Later": remove it from pending Day-wise plan (without marking solved)
     * and store it in `roadmap.laterProblemIds` + `laterProblemTopics` for topic-wise listing.
     */
    markProblemForLater(progressRef, probId, userStates = {}, options = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef, userStates);
      if (!roadmap || !probId) return { marked: false };
      delete roadmap._skipAutoRepack;

      roadmap.laterProblemIds = Array.isArray(roadmap.laterProblemIds) ? roadmap.laterProblemIds : [];
      roadmap.laterProblemTopics = (roadmap.laterProblemTopics && typeof roadmap.laterProblemTopics === 'object')
        ? roadmap.laterProblemTopics
        : {};

      let detectedTopic = options.topic || roadmap.laterProblemTopics[probId] || '';
      if (!detectedTopic) {
        for (const day of (roadmap.days || [])) {
          for (const task of (day.tasks || [])) {
            if ((task.problemIds || []).includes(probId) && task.topicId) {
              detectedTopic = task.topicId;
              break;
            }
          }
          if (detectedTopic) break;
        }
      }

      if (!roadmap.laterProblemIds.includes(probId)) {
        roadmap.laterProblemIds.push(probId);
      }
      if (detectedTopic) roadmap.laterProblemTopics[probId] = detectedTopic;

      this.repackSolvedFromPlan(progressRef, userStates, { forceRepack: true });
      return {
        marked: true,
        topic: detectedTopic || 'General',
        laterProblemIds: roadmap.laterProblemIds
      };
    },

    /**
     * Move a problem back from "Saved for Later" into its topic's active Day-wise pending plan.
     */
    restoreLaterProblemToPlan(progressRef, probId, userStates = {}, options = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef, userStates);
      if (!roadmap || !probId || !Array.isArray(roadmap.laterProblemIds)) {
        return { restored: false };
      }
      const idx = roadmap.laterProblemIds.indexOf(probId);
      if (idx === -1) return { restored: false };

      const storedTopic = options.topic || (roadmap.laterProblemTopics && roadmap.laterProblemTopics[probId]) || null;
      roadmap.laterProblemIds.splice(idx, 1);
      if (roadmap.laterProblemTopics) delete roadmap.laterProblemTopics[probId];
      delete roadmap._skipAutoRepack;

      this.reinsertProblemToPendingPlan(roadmap, probId, storedTopic);
      this.repackSolvedFromPlan(progressRef, userStates, { forceRepack: true });
      return {
        restored: true,
        topic: storedTopic || 'General',
        laterProblemIds: roadmap.laterProblemIds
      };
    },

    /**
     * Bulk-restore all "Saved for Later" problems for a topic in a single atomic repack.
     */
    restoreLaterTopicToPlan(progressRef, topicName, userStates = {}, options = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef, userStates);
      if (!roadmap || !topicName || !Array.isArray(roadmap.laterProblemIds) || roadmap.laterProblemIds.length === 0) {
        return { restored: false, restoredIds: [] };
      }
      const lookupMap = new Map(
        (typeof DEFAULT_DSA_SHEETS !== 'undefined' && Array.isArray(DEFAULT_DSA_SHEETS) ? DEFAULT_DSA_SHEETS : [])
          .map(p => [p.id, p.topic || 'General'])
      );
      const targetNorm = String(topicName).trim().toLowerCase();
      const restoredIds = [];
      const keptIds = [];
      roadmap.laterProblemIds.forEach(pid => {
        const storedTopic = (roadmap.laterProblemTopics && roadmap.laterProblemTopics[pid]) || lookupMap.get(pid) || 'General';
        if (String(storedTopic).trim().toLowerCase() === targetNorm) {
          restoredIds.push({ pid, topic: storedTopic });
        } else {
          keptIds.push(pid);
        }
      });
      if (restoredIds.length === 0) return { restored: false, restoredIds: [] };

      roadmap.laterProblemIds = keptIds;
      if (roadmap.laterProblemTopics) {
        restoredIds.forEach(({ pid }) => delete roadmap.laterProblemTopics[pid]);
      }
      delete roadmap._skipAutoRepack;
      // Iterate in reverse so reinserting at the head preserves relative order.
      for (let i = restoredIds.length - 1; i >= 0; i--) {
        this.reinsertProblemToPendingPlan(roadmap, restoredIds[i].pid, restoredIds[i].topic);
      }
      this.repackSolvedFromPlan(progressRef, userStates, { forceRepack: true });
      return {
        restored: true,
        topic: topicName,
        restoredCount: restoredIds.length,
        restoredIds: restoredIds.map(x => x.pid),
        laterProblemIds: roadmap.laterProblemIds
      };
    },

    getTodayAuthoritativePlan(progressRef, allProblems = [], userStates = {}, options = {}) {
      const roadmap = this.getActiveRoadmapObj(progressRef, userStates);
      const SRSEngineRef = getSRSEngine();
      const RecommendationEngineRef = getRecommendationEngine();
      const mode = options.schedulingPreference || roadmap.settings.schedulingMode || 'roadmap_aligned';

      // 1. Identify today's active roadmap day:
      // If dayIndex is explicitly provided in options, use it;
      // else find the first incomplete planned day
      let activeDay = null;
      if (options.dayIndex) {
        activeDay = roadmap.days[options.dayIndex - 1];
      }
      if (!activeDay) {
        activeDay = roadmap.days.find(d => {
          if (d.dayType === 'buffer' || d.isCompleted || d._isCompleted) return false;
          return (d.tasks || []).some(t => t.status !== 'completed' && t.status !== 'skipped');
        }) || roadmap.days[0];
      }

      // 2. Extract Stream A (Current Learning) and Stream B (Foundation Revision) tasks
      const streamATask = (activeDay.tasks || []).find(t => t.stream === 'current_learning') || null;
      const savedStreamBTask = (activeDay.tasks || []).find(t => t.stream === 'foundation_revision') || null;
      let streamBTask = savedStreamBTask;

      // Hoist probList so it's available to both REEngine and SRS loops below
      const probList = Array.isArray(allProblems) && allProblems.length > 0 ? allProblems : (typeof DEFAULT_DSA_SHEETS !== 'undefined' ? DEFAULT_DSA_SHEETS : []);

      // v8/v9: Live-compute Stream B using RevisionEligibilityEngine so it adapts to actual learner history
      const REEngine = getRevisionEligibilityEngine();
      if (REEngine && typeof REEngine.computeStreamBTask === 'function') {
        try {
          const dueSRSIds = typeof REEngine.getDueSRSIds === 'function'
            ? REEngine.getDueSRSIds(userStates, probList)
            : new Set();
          const currData = getCurriculumData();
          const dayNum = activeDay.sequenceIndex || activeDay.dayNumber || 1;
          const streamBBlueprint = currData ? currData.getStreamBDay(dayNum) : null;
          const streamATopicCanon = (streamATask && (streamATask.topicId || streamATask.topic) || '').trim().toLowerCase();
          const laterSet = new Set(Array.isArray(roadmap.laterProblemIds) ? roadmap.laterProblemIds : []);
          const liveStreamBTask = REEngine.computeStreamBTask(dayNum, userStates, probList, dueSRSIds, streamBBlueprint, new Set([...(streamATask?.problemIds || []), ...laterSet]));
          if (!savedStreamBTask || !savedStreamBTask._manuallyEdited) {
            const liveBTopicCanon = (!liveStreamBTask || liveStreamBTask.empty) ? '' : (liveStreamBTask.topicId || liveStreamBTask.topic || '').trim().toLowerCase();
            const isStreamADuplicate = liveBTopicCanon && streamATopicCanon && liveBTopicCanon === streamATopicCanon;
            if (liveStreamBTask && !liveStreamBTask.empty && !isStreamADuplicate) {
              streamBTask = liveStreamBTask;
            }
            // If liveStreamBTask is empty or duplicates Stream A, keep existing streamBTask (planned foundation_revision)
          }
        } catch (e) {
          console.warn('[Roadmap120Engine] RevisionEligibilityEngine error:', e);
        }
      }

      // Combine any carried-over Stream B problems from missed prior day(s) with today's Stream B list
      const deferredMap = (progressRef && progressRef.deferredRollovers) || {};
      const carriedBIds = (Array.isArray(savedStreamBTask?.carriedOverIds) ? savedStreamBTask.carriedOverIds : [])
        .filter(id => id && !deferredMap[id]);
      if (carriedBIds.length > 0) {
        const baseBIds = Array.isArray(streamBTask?.problemIds) ? streamBTask.problemIds : [];
        const combinedBIds = Array.from(new Set([...carriedBIds, ...baseBIds]));
        const fallbackTopic = savedStreamBTask?.topicId || streamBTask?.topicId || 'Foundation Revision';
        streamBTask = Object.assign({}, savedStreamBTask || {}, streamBTask || {}, {
          topicId: (streamBTask && !streamBTask.empty && streamBTask.topicId) ? streamBTask.topicId : fallbackTopic,
          subtopicId: (streamBTask && !streamBTask.empty && streamBTask.subtopicId) ? streamBTask.subtopicId : (savedStreamBTask?.subtopicId || `Carried Revision (${fallbackTopic})`),
          problemIds: combinedBIds,
          targetCount: combinedBIds.length,
          empty: false
        });
      }

      // 3. Extract Stream C: Genuine live due SRS reviews directly from SRSEngine
      const now = (options.asOfDate instanceof Date) ? options.asOfDate : new Date();
      const todayStr = toLocalDateString(now);

      const dueSRSProblems = [];
      let totalOverdue = 0;

      probList.forEach(p => {
        if (!p || !p.id) return;
        const st = userStates[p.id];
        if (!st || st.isMastered) return;

        const nextDateStr = st.nextReviewDate || st.nextReview;
        if (!nextDateStr) return;

        if (nextDateStr <= todayStr) {
          dueSRSProblems.push({
            problem: p,
            nextReviewDate: nextDateStr,
            isOverdue: nextDateStr < todayStr
          });
          if (nextDateStr < todayStr) totalOverdue++;
        }
      });

      // 4. Query Adaptive Recommendation Engine for comparison / conflict detection
      let adaptiveSuggestion = null;
      let hasConflict = false;
      let adaptiveExplanation = '';

      if (RecommendationEngineRef && typeof RecommendationEngineRef.getConfidenceStats === 'function') {
        try {
          const stats = RecommendationEngineRef.getConfidenceStats(probList, userStates);
          // Check for repeated low-confidence patterns
          if (stats.repeatedLowConfidenceProblems && stats.repeatedLowConfidenceProblems.length > 0) {
            const weakProb = stats.repeatedLowConfidenceProblems[0].problem;
            const weakTopic = weakProb.topic;
            if (streamATask && weakTopic && weakTopic !== streamATask.topicId) {
              hasConflict = true;
              adaptiveSuggestion = {
                recommendedTopic: weakTopic,
                reason: `Repeated low confidence on pattern "${weakProb.pattern || 'General'}" in ${weakTopic}`,
                problem: weakProb,
                action: 'repair_drill'
              };
              adaptiveExplanation = `Adaptive engine detected reinforcement need in "${weakTopic}", differing from planned "${streamATask.topicId}".`;
            }
          }
        } catch (_) { }
      }

      // 5. Build authoritative day resolution
      const carriedOverMap = { ...(activeDay.carriedOverMap || {}) };
      const allDayIds = [
        ...(streamATask?.problemIds || []),
        ...(streamBTask?.problemIds || [])
      ];
      const carriedOverCount = allDayIds.filter(id => Boolean(carriedOverMap[id])).length;
      const schedulePace = this.computeSchedulePace(roadmap, userStates, activeDay, now);

      return {
        schedulingMode: mode,
        dayNumber: activeDay.sequenceIndex || activeDay.dayNumber || 1,
        activeDayNumber: activeDay.sequenceIndex || activeDay.dayNumber || 1,
        planDayId: activeDay.planDayId,
        dayType: activeDay.dayType,
        notes: activeDay.notes,
        scheduledDate: activeDay.scheduledDate || todayStr,
        carriedOverMap,
        carriedOverCount,
        schedulePace,

        // Stream A: Current Learning
        streamA: streamATask ? {
          topic: streamATask.topicId || streamATask.topic || '',
          subtopic: streamATask.subtopicId || streamATask.subtopic || '',
          objectives: streamATask.objectives || '',
          problemIds: streamATask.problemIds || [],
          targetCount: streamATask.targetCount || 3,
          estimatedMinutes: streamATask.estimatedMinutes || 60,
          status: streamATask.status,
          taskId: streamATask.taskId
        } : { topic: '', subtopic: '', problemIds: [], targetCount: 0, estimatedMinutes: 0 },
        currentLearning: streamATask ? {
          topic: streamATask.topicId || streamATask.topic || '',
          subtopic: streamATask.subtopicId || streamATask.subtopic || '',
          objectives: streamATask.objectives || '',
          problemIds: streamATask.problemIds || [],
          targetCount: streamATask.targetCount || 3,
          estimatedMinutes: streamATask.estimatedMinutes || 60,
          status: streamATask.status,
          taskId: streamATask.taskId
        } : null,

        // Stream B: Foundation Revision
        streamB: streamBTask ? {
          topic: streamBTask.topicId || streamBTask.topic || '',
          subtopic: streamBTask.subtopicId || streamBTask.subtopic || '',
          objectives: streamBTask.objectives || '',
          problemIds: streamBTask.problemIds || [],
          targetCount: streamBTask.targetCount || 2,
          estimatedMinutes: streamBTask.estimatedMinutes || 35,
          status: streamBTask.status,
          taskId: streamBTask.taskId
        } : { topic: '', subtopic: '', problemIds: [], targetCount: 0, estimatedMinutes: 0 },
        foundationRevision: streamBTask ? {
          topic: streamBTask.topicId || streamBTask.topic || '',
          subtopic: streamBTask.subtopicId || streamBTask.subtopic || '',
          objectives: streamBTask.objectives || '',
          problemIds: streamBTask.problemIds || [],
          targetCount: streamBTask.targetCount || 2,
          estimatedMinutes: streamBTask.estimatedMinutes || 35,
          status: streamBTask.status,
          taskId: streamBTask.taskId
        } : null,

        // Stream C: Spaced Repetition (Guaranteed Authentic SRS state)
        streamC: {
          dueCount: dueSRSProblems.length,
          dueTotal: dueSRSProblems.length,
          overdueTotal: totalOverdue,
          dueProblems: dueSRSProblems.map(item => item.problem),
          allDueCount: dueSRSProblems.length
        },
        spacedRepetition: {
          dueCount: dueSRSProblems.length,
          dueTotal: dueSRSProblems.length,
          overdueTotal: totalOverdue,
          dueProblems: dueSRSProblems.map(item => item.problem),
          allDueCount: dueSRSProblems.length
        },

        // Conflict & Adaptive Suggestion details
        adaptiveAdjustment: {
          hasConflict,
          suggestion: adaptiveSuggestion,
          explanation: adaptiveExplanation,
          canAccept: Boolean(adaptiveSuggestion)
        },

        totalEstimatedMinutes: (streamATask?.estimatedMinutes || 0) + (streamBTask?.estimatedMinutes || 0) + Math.min(30, dueSRSProblems.length * 15)
      };
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Roadmap120Engine;
  }
  if (typeof window !== 'undefined') {
    window.Roadmap120Engine = Roadmap120Engine;
  }
})();

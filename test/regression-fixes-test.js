/**
 * AlgoRecall 2.0 — Bug Fix & Feature Regression Suite
 * Covers Bug #7-#13 fixes: Gamification quests/badges, StorageEngine backup/sync,
 * SolutionAnalysisEngine graph/heap/space checks, Config base64url padding,
 * CloudSyncEngine Box-1 failure non-inflation, EmbeddedStore OCC, and Server auth/body limits.
 */

const assert = require('assert');
const os = require('os');
const fs = require('fs');
const path = require('path');
const { EventEmitter } = require('events');

const tmpDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'algorecall-reg-'));
process.env.DATA_DIR = tmpDataDir;

// Mock localStorage before loading browser-first engines
const memStore = new Map();
global.localStorage = {
  getItem: (k) => (memStore.has(k) ? memStore.get(k) : null),
  setItem: (k, v) => memStore.set(k, String(v)),
  removeItem: (k) => memStore.delete(k),
  clear: () => memStore.clear()
};

const GamificationEngine = require('../js/gamification-engine');
const StorageEngine = require('../js/storage-engine');
const SolutionAnalysisEngine = require('../js/solution-analysis');
const AlgoRecallConfig = require('../js/config');
const CloudSyncEngine = require('../js/cloud-sync-engine');
const EmbeddedStore = require('../embedded-store');
const server = require('../server');

let passed = 0;
let total = 0;

function test(name, fn) {
  total++;
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${name}\n    ${err.stack || err.message}`);
    process.exitCode = 1;
  }
}

async function asyncTest(name, fn) {
  total++;
  try {
    await fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${name}\n    ${err.stack || err.message}`);
    process.exitCode = 1;
  }
}

function invokeServer(method, urlPath, headers = {}, rawBody = null, remoteAddress = '127.0.0.1') {
  return new Promise((resolve) => {
    const req = new EventEmitter();
    req.method = method;
    req.url = urlPath;
    req.headers = { host: '127.0.0.1', ...headers };
    req.socket = { remoteAddress };
    req.destroy = () => {};

    const resHeaders = {};
    let bodyText = '';
    const res = {
      statusCode: 200,
      headersSent: false,
      writableEnded: false,
      setHeader: (k, v) => { resHeaders[String(k).toLowerCase()] = v; },
      writeHead: (code, hdrs = {}) => {
        res.statusCode = code;
        res.headersSent = true;
        Object.entries(hdrs).forEach(([k, v]) => { resHeaders[k.toLowerCase()] = v; });
      },
      end: (chunk) => {
        if (chunk) bodyText += Buffer.isBuffer(chunk) ? chunk.toString('utf8') : String(chunk);
        res.writableEnded = true;
        resolve({ status: res.statusCode, headers: resHeaders, body: bodyText });
      },
      destroy: () => {
        res.writableEnded = true;
        resolve({ status: res.statusCode, headers: resHeaders, body: bodyText });
      }
    };

    server.emit('request', req, res);
    setImmediate(() => {
      if (rawBody !== null) {
        req.emit('data', Buffer.isBuffer(rawBody) ? rawBody : Buffer.from(String(rawBody)));
      }
      req.emit('end');
    });
  });
}

(async function run() {
  console.log('\n========================================');
  console.log('AlgoRecall 2.0 — Bug Fix Regression Suite');
  console.log('========================================');

  test('1. GamificationEngine unlocks streak/pattern/zero-hint badges & advances weekly quests', () => {
    memStore.clear();
    for (let i = 0; i < 3; i++) GamificationEngine.awardXP('independent_solve');
    for (let i = 0; i < 5; i++) GamificationEngine.awardXP('delayed_recall');
    const prog = GamificationEngine.getProgress();
    const q1 = prog.weeklyQuests.find(q => q.id === 'quest_1');
    const q2 = prog.weeklyQuests.find(q => q.id === 'quest_2');
    assert.strictEqual(q1.current, 3);
    assert.strictEqual(q1.completed, true);
    assert.strictEqual(q2.current, 5);
    assert.strictEqual(q2.completed, true);

    const problems = [
      { id: 'bp1', pattern: 'Two Pointers', topic: 'Arrays' },
      { id: 'bp2', pattern: 'Sliding Window', topic: 'Strings' },
      { id: 'bp3', pattern: 'Binary Search', topic: 'Searching' }
    ];
    const states = {
      bp1: { lastReviewed: '2026-11-01T10:00:00Z', isMastered: true, stage: 3, hintsUsed: false, confidence: 5, history: [{ date: '2026-11-01', hintsUsed: false }, { date: '2026-11-02', hintsUsed: false }] },
      bp2: { lastReviewed: '2026-11-03T10:00:00Z', isMastered: true, stage: 3, hintsUsed: false, confidence: 5, history: [{ date: '2026-11-03', hintsUsed: false }, { date: '2026-11-04', hintsUsed: false }] },
      bp3: { lastReviewed: '2026-11-05T10:00:00Z', isMastered: true, stage: 3, hintsUsed: false, confidence: 5, history: [{ date: '2026-11-05', hintsUsed: false }, { date: '2026-11-06', hintsUsed: false }, { date: '2026-11-07', hintsUsed: false }] }
    };
    const evalRes = GamificationEngine.evaluateBadges(problems, states, [{ overallPercentage: 80 }]);
    assert.ok(evalRes.newlyUnlocked.includes('streak_3'));
    assert.ok(evalRes.newlyUnlocked.includes('streak_7'));
    assert.ok(evalRes.newlyUnlocked.includes('pattern_pioneer'));
    assert.ok(evalRes.newlyUnlocked.includes('zero_hint_streak'));
    assert.ok(evalRes.newlyUnlocked.includes('mock_victor'));
  });

  test('2. StorageEngine applyImportBundle preserves problems/settings & local API key and extended sync hash', () => {
    memStore.clear();
    StorageEngine.saveSettings({ aiApiKey: 'local_secret_key', theme: 'dark' });
    const bundle = {
      app: 'AlgoRecall',
      version: StorageEngine.SCHEMA_VERSION,
      data: {
        problems: [{ id: 'custom-1', title: 'Custom Prob', topic: 'Arrays', difficulty: 'Easy' }],
        settings: { theme: 'light', aiProvider: 'gemini', aiApiKey: '' },
        userStates: {
          'custom-1': {
            solved: true,
            stage: 2,
            intervalDays: 14,
            lastReviewed: '2026-12-01',
            nextReviewDate: '2026-12-15',
            stability: 9,
            difficultyEst: 4,
            lastConfidence: 5,
            hintsUsed: false
          }
        }
      }
    };
    const importRes = StorageEngine.applyImportBundle(bundle, 'replace');
    assert.strictEqual(importRes.success, true);
    const savedSettings = StorageEngine.getSettings();
    assert.strictEqual(savedSettings.theme, 'light');
    assert.strictEqual(savedSettings.aiApiKey, 'local_secret_key');
    const savedProblems = JSON.parse(memStore.get('algorecall_problems_v2') || '[]');
    assert.strictEqual(savedProblems.length, 1);

    const parsed = StorageEngine.parseSafeSyncHash(StorageEngine.generateSafeSyncHash());
    assert.strictEqual(parsed.valid, true);
    assert.strictEqual(parsed.states['custom-1'].intervalDays, 14);
    assert.strictEqual(parsed.states['custom-1'].lastReviewed, '2026-12-01');
    assert.strictEqual(parsed.states['custom-1'].lastConfidence, 5);
  });

  test('2b. StorageEngine applyImportBundle smart-merges roadmap completions, study seconds, and Later lists', () => {
    memStore.clear();
    memStore.set('algorecall_user_states_v2', JSON.stringify({
      'p-solved-remote': { solved: true, lastReviewed: '2026-12-10T10:00:00Z' }
    }));
    memStore.set('algorecall_roadmap_progress_v1', JSON.stringify({
      dailyStudySeconds: { '2026-12-10': 1200, '2026-12-11': 900 },
      dsa120Roadmap: {
        updatedAt: '2026-12-10T10:00:00Z',
        problemListCompletedIds: ['p-local-done'],
        laterProblemIds: ['p-later-a', 'p-solved-remote'],
        laterProblemTopics: { 'p-later-a': 'Arrays & Hashing', 'p-solved-remote': 'Graphs' },
        days: [
          { dayNumber: 1, isCompleted: true, notes: 'Local note 1' },
          { dayNumber: 2, isCompleted: false, notes: '' }
        ]
      }
    }));

    const mergeRes = StorageEngine.applyImportBundle({
      app: 'AlgoRecall',
      version: StorageEngine.SCHEMA_VERSION,
      data: {
        roadmapProgress: {
          dailyStudySeconds: { '2026-12-10': 600, '2026-12-12': 1500 },
          dsa120Roadmap: {
            updatedAt: '2026-12-12T10:00:00Z',
            problemListCompletedIds: ['p-remote-done'],
            laterProblemIds: ['p-later-b'],
            laterProblemTopics: { 'p-later-b': 'Graphs' },
            days: [
              { dayNumber: 1, isCompleted: false, notes: '' },
              { dayNumber: 2, isCompleted: true, notes: 'Backup note 2' }
            ]
          }
        }
      }
    }, 'merge');

    assert.strictEqual(mergeRes.success, true);
    const mergedRm = JSON.parse(memStore.get('algorecall_roadmap_progress_v1'));
    assert.strictEqual(mergedRm.dailyStudySeconds['2026-12-10'], 1200, 'Should preserve higher daily study seconds');
    assert.strictEqual(mergedRm.dailyStudySeconds['2026-12-12'], 1500, 'Should add incoming date study seconds');
    assert.strictEqual(mergedRm.dsa120Roadmap.days[0].isCompleted, true, 'Day 1 local completion preserved');
    assert.strictEqual(mergedRm.dsa120Roadmap.days[1].isCompleted, true, 'Day 2 backup completion merged');
    assert.strictEqual(mergedRm.dsa120Roadmap.days[0].notes, 'Local note 1', 'Non-empty local note preserved');
    assert.deepStrictEqual(mergedRm.dsa120Roadmap.problemListCompletedIds, ['p-local-done', 'p-remote-done']);
    assert.deepStrictEqual(mergedRm.dsa120Roadmap.laterProblemIds, ['p-later-a', 'p-later-b'], 'Should union Later IDs and prune already-solved IDs');
    assert.strictEqual(mergedRm.dsa120Roadmap.laterProblemTopics['p-solved-remote'], undefined);
  });

  test('3. SolutionAnalysisEngine supports graph/heap complexities, case folding, and space overoptimistic checks', () => {
    const graphProb = { id: 'p-bfs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V)' };
    const caseMatch = SolutionAnalysisEngine.analyzeSubmission(graphProb, { timeComplexity: 'o(v + e)', spaceComplexity: 'O(1)' });
    assert.strictEqual(caseMatch.evaluation.time.status, 'correct');
    assert.strictEqual(caseMatch.evaluation.space.status, 'overoptimistic');
    assert.strictEqual(caseMatch.isOptimal, false);
    assert.strictEqual(SolutionAnalysisEngine.getComplexityRank('O(N log K)'), 5);
  });

  test('4. AlgoRecallConfig detects service_role keys encoded with unpadded base64url', () => {
    const unpaddedKey = 'hdr.' + Buffer.from(JSON.stringify({ role: 'service_role' })).toString('base64url') + '.sig';
    const check = AlgoRecallConfig.validate({
      SUPABASE_URL: 'https://xyz.supabase.co',
      SUPABASE_ANON_KEY: unpaddedKey
    });
    assert.strictEqual(check.valid, false);
    assert.ok(check.errors.some(e => e.includes('SECURITY ALERT')));
  });

  test('5. CloudSyncEngine.reconcileBundles prevents failed Box-1 XP inflation and handles reviewCount/current/testId/sessionId', () => {
    const local = {
      userStates: {
        'fail-prob': { stage: 1, lastRating: 'failed', status: 'unsolved', reviewCount: 1, history: [{ date: '2026-12-01', rating: 'failed' }] }
      },
      gamification: { xp: 0, weeklyQuests: [{ id: 'quest_1', current: 2, progress: 2 }] },
      examHistory: [{ testId: 'tx_1', score: 80 }],
      mockHistory: [{ sessionId: 'ms_1', score: 75 }]
    };
    const cloud = {
      userStates: {},
      gamification: { xp: 0, weeklyQuests: [{ id: 'quest_1', current: 3, progress: 3 }] },
      examHistory: [{ testId: 'tx_1', score: 80 }],
      mockHistory: [{ sessionId: 'ms_1', score: 75 }]
    };
    const rec = CloudSyncEngine.reconcileBundles(local, cloud);
    assert.strictEqual(rec.bundle.gamification.xp, 0);
    assert.strictEqual(rec.bundle.gamification.weeklyQuests[0].current, 3);
    assert.strictEqual(rec.bundle.userStates['fail-prob'].reviewCount, 1);
    assert.strictEqual(rec.bundle.examHistory.length, 1);
    assert.strictEqual(rec.bundle.mockHistory.length, 1);
  });

  test('6. EmbeddedStore enforces expectedVersion OCC and supports deleteSnapshot', () => {
    const reg = EmbeddedStore.register('occ_user', 'secret123', 'OCC User');
    assert.strictEqual(reg.success, true);
    const uid = reg.user.id;

    const s1 = EmbeddedStore.saveSnapshot(uid, { userStates: { p1: { stage: 1 } } }, { expectedVersion: 0 });
    assert.strictEqual(s1.success, true);
    assert.strictEqual(s1.version, 1);

    const conflict = EmbeddedStore.saveSnapshot(uid, { userStates: { p1: { stage: 2 } } }, { expectedVersion: 0 });
    assert.strictEqual(conflict.success, false);
    assert.strictEqual(conflict.code, 'VERSION_CONFLICT');
    assert.strictEqual(conflict.currentVersion, 1);

    const del = EmbeddedStore.deleteSnapshot(uid);
    assert.strictEqual(del.success, true);
    const after = EmbeddedStore.getSnapshot(uid);
    assert.strictEqual(after.exists, false);
  });

  await asyncTest('7. Server secures /api/auth/users & /api/team/leaderboard (401), caps /api/ai-hint body (413), and supports DELETE /api/sync/snapshot', async () => {
    const uRes = await invokeServer('GET', '/api/auth/users');
    assert.strictEqual(uRes.status, 401);

    const lRes = await invokeServer('GET', '/api/team/leaderboard');
    assert.strictEqual(lRes.status, 401);

    const hintRes = await invokeServer('POST', '/api/ai-hint', { 'content-type': 'application/json' }, JSON.stringify({ pad: 'x'.repeat(70 * 1024) }));
    assert.strictEqual(hintRes.status, 413);

    const loginRes = EmbeddedStore.login('occ_user', 'secret123');
    assert.strictEqual(loginRes.success, true);
    const delRes = await invokeServer('DELETE', '/api/sync/snapshot', { authorization: `Bearer ${loginRes.token}` });
    assert.strictEqual(delRes.status, 200);
  });

  test('9. SRSEngine and RevisionSessionController agree on due counts for YYYY-MM-DD, ISO timestamps, and legacy nextReview', () => {
    const SRSEngine = require('../js/srs-engine');
    const RSC = require('../js/revision-session-controller');
    const asOf = new Date(2026, 11, 24, 12, 0, 0); // 2026-12-24 local
    const probs = [
      { id: 'r1', title: 'R1', topic: 'Arrays', difficulty: 'Easy' },
      { id: 'r2', title: 'R2', topic: 'Arrays', difficulty: 'Medium' },
      { id: 'r3', title: 'R3', topic: 'Graphs', difficulty: 'Hard' },
      { id: 'r4', title: 'R4', topic: 'Trees', difficulty: 'Easy' },
      { id: 'r5', title: 'R5', topic: 'DP', difficulty: 'Hard' }
    ];
    const states = {
      r1: { nextReviewDate: '2026-12-20', lastReviewed: '2026-12-19T10:00:00Z' },
      r2: { nextReviewDate: '2026-12-24T18:30:00.000Z', lastReviewed: '2026-12-21T10:00:00Z' },
      r3: { nextReview: '2026-12-22T09:00:00Z', lastReviewed: '2026-12-20T10:00:00Z' },
      r4: { nextReviewDate: '2026-12-26', lastReviewed: '2026-12-23T10:00:00Z' },
      r5: { nextReviewDate: '2026-12-20', isMastered: true, lastReviewed: '2026-12-18T10:00:00Z' }
    };
    const srsDueCount = probs.filter(p => SRSEngine.isDue(states[p.id], asOf)).length;
    const srsOverdueCount = probs.filter(p => SRSEngine.isOverdue(states[p.id], asOf)).length;
    const metrics = RSC.getRevisionMetrics(probs, states, asOf);
    const queue = RSC.getFilteredQueue(probs, states, { filter: 'due', asOfDate: asOf });

    assert.strictEqual(srsDueCount, 3, 'r1, r2 (ISO today), r3 (legacy nextReview) should be due');
    assert.strictEqual(srsOverdueCount, 2, 'r1 and r3 should be overdue');
    assert.strictEqual(metrics.dueNowCount, srsDueCount, 'Revision metrics dueNowCount must match SRSEngine.isDue');
    assert.strictEqual(metrics.overdueCount, srsOverdueCount, 'Revision metrics overdueCount must match SRSEngine.isOverdue');
    assert.strictEqual(queue.length, srsDueCount, 'Filtered due queue length must match SRSEngine.isDue');
  });

  test('10. StorageEngine.createExportBundle never leaks GitHub Gist token from localStorage', () => {
    memStore.clear();
    memStore.set('algorecall_github_gist_cfg_v1', JSON.stringify({ token: 'ghp_super_secret_test_token', gistId: '0123456789abcdef', autoSync: true }));
    StorageEngine.saveSettings({ aiApiKey: 'local_ai_key' });
    const exported = JSON.stringify(StorageEngine.createExportBundle());
    assert.ok(!exported.includes('ghp_super_secret_test_token'), 'GitHub token must never appear in exported bundle');
    assert.ok(!exported.includes('local_ai_key'), 'AI API key must never appear in exported bundle');
  });

  test('11. RoadmapEngine provides 90-Day Core Roadmap (NeetCode 150) without altering 120-day roadmaps', () => {
    memStore.clear();
    const RoadmapEngine = require('../js/roadmap-engine');
    const DEFAULT_DSA_SHEETS = require('../js/data/default-sheets');
    global.DEFAULT_DSA_SHEETS = DEFAULT_DSA_SHEETS;
    RoadmapEngine.initProgress();
    const core = RoadmapEngine.getCore90Roadmap(DEFAULT_DSA_SHEETS, {});
    const expectedNcCount = DEFAULT_DSA_SHEETS.filter(p => (p.sheets || []).includes('NeetCode 150')).length;
    const assignedIds = core.days.flatMap(d => d.streams.current_learning.problemIds);
    assert.strictEqual(core.days.length, 90, 'Core roadmap must span exactly 90 days');
    assert.strictEqual(assignedIds.length, expectedNcCount, 'Core roadmap must include every NeetCode 150 problem');
    assert.strictEqual(core.days[0].streams.current_learning.topicId, 'Basics & Math');
    const catalog = RoadmapEngine.getRoadmapCatalog(DEFAULT_DSA_SHEETS, {});
    assert.ok(catalog.some(c => c.id === 'core_90_neetcode'), 'core_90_neetcode must appear in Roadmap Library');
    assert.ok(catalog.some(c => c.id === 'dual_stream_120'), 'dual_stream_120 must remain preserved');

    // Verify solved -> completed AND unsolve -> back to pending + reset preserves active track
    const day1Ids = core.days[0].streams.current_learning.problemIds;
    const solvedStates = {};
    day1Ids.forEach(id => { solvedStates[id] = { solved: true, lastReviewed: '2026-12-25T10:00:00Z' }; });
    const afterSolve = RoadmapEngine.getCore90Roadmap(DEFAULT_DSA_SHEETS, solvedStates);
    assert.strictEqual(afterSolve.days[0].isCompleted, true, 'Day 1 should mark completed when all problems solved');
    const afterUnsolve = RoadmapEngine.getCore90Roadmap(DEFAULT_DSA_SHEETS, {});
    assert.strictEqual(afterUnsolve.days[0].isCompleted, false, 'Day 1 must return to pending when unsolved');
    assert.strictEqual(afterUnsolve.days[0].tasks[0].status, 'pending');
    const resetRes = RoadmapEngine.restoreDefaultRoadmap({}, 'core_90_neetcode');
    assert.strictEqual(resetRes.success, true);
    assert.strictEqual(RoadmapEngine.getActiveRoadmapId(), 'core_90_neetcode', 'Reset must keep core_90_neetcode active');

    // Verify sequential Day 1 -> Day 2 progression (never skips incomplete Day 1 even if Day 5 is solved)
    const day5Ids = afterUnsolve.days[4].streams.current_learning.problemIds;
    const onlyDay5States = {};
    day5Ids.forEach(id => { onlyDay5States[id] = { solved: true, lastReviewed: '2026-12-25T10:00:00Z' }; });
    const planWithOnlyDay5 = RoadmapEngine.getTodayAuthoritativePlan(DEFAULT_DSA_SHEETS, onlyDay5States);
    assert.strictEqual(planWithOnlyDay5.dayNumber, 1, 'Dashboard must start on Day 1 while Day 1 is incomplete');
    const planAfterDay1 = RoadmapEngine.getTodayAuthoritativePlan(DEFAULT_DSA_SHEETS, solvedStates);
    assert.strictEqual(planAfterDay1.dayNumber, 2, 'Dashboard must advance to Day 2 once Day 1 is done');

    // Verify Set as Active persists across catalog render, get120DayRoadmap(), and initProgress() reload
    const setRes = RoadmapEngine.setActiveRoadmap('core_90_neetcode', {});
    assert.strictEqual(setRes.success, true);
    const catalogAfterSet = RoadmapEngine.getRoadmapCatalog(DEFAULT_DSA_SHEETS, {});
    assert.strictEqual(RoadmapEngine.getActiveRoadmapId(), 'core_90_neetcode', 'getRoadmapCatalog must not reset core_90_neetcode');
    assert.strictEqual(catalogAfterSet.find(c => c.id === 'core_90_neetcode').isActive, true);
    assert.strictEqual(catalogAfterSet.find(c => c.id === 'dual_stream_120').isActive, false);
    RoadmapEngine.get120DayRoadmap({});
    assert.strictEqual(RoadmapEngine.getActiveRoadmapId(), 'core_90_neetcode', 'get120DayRoadmap must not reset core_90_neetcode');
    RoadmapEngine.initProgress();
    assert.strictEqual(RoadmapEngine.getActiveRoadmapId(), 'core_90_neetcode', 'initProgress reload must preserve core_90_neetcode');

    // Verify saveRoadmap for active core_90_neetcode writes to core90Roadmap (not dsa120Roadmap)
    const dsDaysBefore = RoadmapEngine.get120DayRoadmap({}).days.length;
    const coreCopy = JSON.parse(JSON.stringify(RoadmapEngine.getCore90Roadmap(DEFAULT_DSA_SHEETS, {})));
    coreCopy.days[0].notes = 'core-note-check';
    RoadmapEngine.saveRoadmap('core_90_neetcode', coreCopy);
    assert.strictEqual(RoadmapEngine.getCore90Roadmap(DEFAULT_DSA_SHEETS, {}).days[0].notes, 'core-note-check');
    assert.strictEqual(RoadmapEngine.get120DayRoadmap({}).days.length, dsDaysBefore);

    // Verify switching back to dual_stream_120 still works
    RoadmapEngine.setActiveRoadmap('dual_stream_120', {});
    assert.strictEqual(RoadmapEngine.getActiveRoadmapId(), 'dual_stream_120');
  });

  test('12. StorageEngine merge preserves newer same-count revision timestamp and history', () => {
    memStore.clear();
    StorageEngine.saveUserStates({
      'two-sum': {
        solved: true,
        stage: 1,
        lastReviewed: '2026-12-20T10:00:00Z',
        nextReviewDate: '2026-12-25',
        lastRating: 'medium',
        history: [{ date: '2026-12-20T10:00:00Z', rating: 'medium' }]
      }
    });
    const mergeRes = StorageEngine.applyImportBundle({
      app: 'AlgoRecall',
      version: StorageEngine.SCHEMA_VERSION,
      compactCatalog: true,
      data: {
        problems: [],
        userStates: {
          'two-sum': {
            solved: true,
            stage: 2,
            lastReviewed: '2026-12-24T15:00:00Z',
            nextReviewDate: '2027-01-05',
            lastRating: 'simple',
            history: [
              { date: '2026-12-20T10:00:00Z', rating: 'medium' },
              { date: '2026-12-24T15:00:00Z', rating: 'simple' }
            ]
          }
        }
      }
    }, 'merge');
    assert.strictEqual(mergeRes.success, true);
    const merged = StorageEngine.getUserStates()['two-sum'];
    assert.strictEqual(merged.stage, 2);
    assert.strictEqual(merged.lastReviewed, '2026-12-24T15:00:00Z');
    assert.strictEqual(merged.nextReviewDate, '2027-01-05');
    assert.strictEqual(merged.history.length, 2);
  });

  test('13. Reset and zero-solved zombie state return roadmap to Day 1, On track (0d ahead)', () => {
    memStore.clear();
    const RoadmapEngine = require('../js/roadmap-engine');
    const DEFAULT_DSA_SHEETS = require('../js/data/default-sheets');
    global.DEFAULT_DSA_SHEETS = DEFAULT_DSA_SHEETS;
    RoadmapEngine.initProgress();

    // Simulate stale zombie state: 0 solved problems, yet Days 1-14 marked completed + problemListCompletedIds + old startDate
    const rm = RoadmapEngine.get120DayRoadmap({});
    const twoDaysAgo = new Date();
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
    const oldStart = `${twoDaysAgo.getFullYear()}-${String(twoDaysAgo.getMonth() + 1).padStart(2, '0')}-${String(twoDaysAgo.getDate()).padStart(2, '0')}`;
    rm.settings.startDate = oldStart;
    rm.problemListCompletedIds = ['prob-196-invert-binary-tree'];
    for (let i = 0; i < 14; i++) {
      rm.days[i]._isCompleted = true;
      rm.days[i]._repackedEmpty = true;
      (rm.days[i].tasks || []).forEach(t => { t.status = 'completed'; });
    }
    RoadmapEngine.progress.completedDays = { legacy_d1: true };
    RoadmapEngine.progress.deferredRollovers = { p1: true };
    RoadmapEngine.saveProgress();

    // Confirm reload auto-heals zombie state to Day 1 On track
    RoadmapEngine.initProgress();
    const healedPlan = RoadmapEngine.getTodayAuthoritativePlan(DEFAULT_DSA_SHEETS, {});
    assert.strictEqual(healedPlan.dayNumber, 1, 'Zombie 0-solved state must heal back to Day 1');
    assert.strictEqual(healedPlan.schedulePace.daysAhead, 0, 'Must not show days ahead with 0 solved');
    assert.strictEqual(healedPlan.schedulePace.status, 'on_track');

    // Confirm explicit restoreDefaultRoadmap clears completedDays, deferredRollovers, and resets startDate for dual_stream_120
    const ds = RoadmapEngine.get120DayRoadmap({});
    ds.settings.startDate = oldStart;
    ds.days[0]._isCompleted = true;
    RoadmapEngine.progress.completedDays = { x: true };
    RoadmapEngine.progress.deferredRollovers = { y: true };
    RoadmapEngine.restoreDefaultRoadmap({}, 'dual_stream_120');
    assert.deepStrictEqual(RoadmapEngine.progress.completedDays, {});
    assert.deepStrictEqual(RoadmapEngine.progress.deferredRollovers, {});
    const dsPlan = RoadmapEngine.getTodayAuthoritativePlan(DEFAULT_DSA_SHEETS, {});
    assert.strictEqual(dsPlan.dayNumber, 1);
    assert.strictEqual(dsPlan.schedulePace.daysAhead, 0);
    assert.strictEqual(dsPlan.schedulePace.status, 'on_track');

    // Confirm restoreDefaultRoadmap resets core_90_neetcode to Day 1 On track with today's startDate
    RoadmapEngine.setActiveRoadmap('core_90_neetcode', {});
    RoadmapEngine.restoreDefaultRoadmap({}, 'core_90_neetcode');
    const c90Plan = RoadmapEngine.getTodayAuthoritativePlan(DEFAULT_DSA_SHEETS, {});
    assert.strictEqual(c90Plan.dayNumber, 1);
    assert.strictEqual(c90Plan.schedulePace.daysAhead, 0);
    assert.strictEqual(c90Plan.schedulePace.status, 'on_track');
  });

  test('14. Shared roadmap operations (Later, Compaction, Advance) work generically on core_90_neetcode and custom roadmaps', () => {
    memStore.clear();
    const RoadmapEngine = require('../js/roadmap-engine');
    const DEFAULT_DSA_SHEETS = require('../js/data/default-sheets');
    global.DEFAULT_DSA_SHEETS = DEFAULT_DSA_SHEETS;
    RoadmapEngine.initProgress();

    // Test on core_90_neetcode without polluting dual_stream_120
    RoadmapEngine.setActiveRoadmap('core_90_neetcode', {});
    const dsBeforeLater = (RoadmapEngine.get120DayRoadmap({}).laterProblemIds || []).length;
    const c90Before = RoadmapEngine.getCore90Roadmap(DEFAULT_DSA_SHEETS, {});
    const firstProb = c90Before.days[0].streams.current_learning.problemIds[0];
    const markRes = RoadmapEngine.markProblemForLater(firstProb, {});
    assert.strictEqual(markRes.marked, true, 'markProblemForLater must work on core_90_neetcode');
    assert.ok((RoadmapEngine.getCore90Roadmap(DEFAULT_DSA_SHEETS, {}).laterProblemIds || []).includes(firstProb));
    assert.strictEqual((RoadmapEngine.get120DayRoadmap({}).laterProblemIds || []).length, dsBeforeLater, 'Must not leak Later problem into dual_stream_120');
    assert.strictEqual(RoadmapEngine.getTodayAuthoritativePlan(DEFAULT_DSA_SHEETS, {}).streamA.problemIds.includes(firstProb), false, 'Today plan must exclude Later problem on core_90_neetcode');

    const restoreRes = RoadmapEngine.restoreLaterProblemToPlan(firstProb, {});
    assert.strictEqual(restoreRes.restored, true, 'restoreLaterProblemToPlan must work on core_90_neetcode');
    assert.strictEqual((RoadmapEngine.getCore90Roadmap(DEFAULT_DSA_SHEETS, {}).laterProblemIds || []).includes(firstProb), false);

    // Advance Day 1 -> Day 2 on core_90_neetcode
    const advRes = RoadmapEngine.completeDayAndAdvance(1, {}, DEFAULT_DSA_SHEETS);
    assert.strictEqual(advRes.success, true, 'completeDayAndAdvance must work on core_90_neetcode');
    assert.strictEqual(RoadmapEngine.getTodayAuthoritativePlan(DEFAULT_DSA_SHEETS, {}).dayNumber, 2);

    // Test generic Later operation on a custom roadmap too
    const createRes = RoadmapEngine.createCustomRoadmap({ title: 'My 30D Custom', totalDays: 30 }, {});
    const customId = createRes.id || createRes.roadmapId || createRes.trackId || Object.keys(RoadmapEngine.progress.customRoadmaps || {})[0];
    assert.ok(customId, 'Custom roadmap created');
    RoadmapEngine.setActiveRoadmap(customId, {});
    const customRm = RoadmapEngine.getRoadmap(customId, {});
    const customProb = (customRm.days.find(d => (d.tasks || [])[0]?.problemIds?.length > 0)?.tasks[0].problemIds || [])[0];
    if (customProb) {
      const cMark = RoadmapEngine.markProblemForLater(customProb, {});
      assert.strictEqual(cMark.marked, true, 'markProblemForLater must work on custom roadmap');
      assert.ok((RoadmapEngine.getRoadmap(customId, {}).laterProblemIds || []).includes(customProb));
    }
  });

  test('15. StorageEngine smart-merge preserves core90Roadmap, object-map customRoadmaps, and completedDays', () => {
    memStore.clear();
    memStore.set('algorecall_roadmap_progress_v1', JSON.stringify({
      activeTrack: 'core_90_neetcode',
      completedDays: { d1: true },
      core90Roadmap: {
        id: 'core_90_neetcode',
        updatedAt: '2026-12-25T10:00:00Z',
        laterProblemIds: ['p-c90-local'],
        problemListCompletedIds: ['p-c90-done-local'],
        days: [
          { dayNumber: 1, isCompleted: true, notes: 'Local c90 note' },
          { dayNumber: 2, isCompleted: false, notes: '' }
        ]
      },
      customRoadmaps: {
        custom_1: {
          id: 'custom_1',
          updatedAt: '2026-12-25T10:00:00Z',
          laterProblemIds: ['p-cust-local'],
          days: [
            { dayNumber: 1, isCompleted: true, notes: 'Local custom note' },
            { dayNumber: 2, isCompleted: false, notes: '' }
          ]
        }
      }
    }));

    const mergeRes = StorageEngine.applyImportBundle({
      app: 'AlgoRecall',
      version: StorageEngine.SCHEMA_VERSION,
      data: {
        problems: [],
        userStates: {
          'p-c90-done-local': { solved: true, lastReviewed: '2026-12-24T10:00:00Z' },
          'p-c90-done-remote': { solved: true, lastReviewed: '2026-12-25T10:00:00Z' }
        },
        roadmapProgress: {
          completedDays: { d2: true },
          core90Roadmap: {
            id: 'core_90_neetcode',
            updatedAt: '2026-12-24T10:00:00Z',
            laterProblemIds: ['p-c90-remote'],
            problemListCompletedIds: ['p-c90-done-remote'],
            days: [
              { dayNumber: 1, isCompleted: false, notes: 'Remote c90 note' },
              { dayNumber: 2, isCompleted: true, notes: 'Remote d2 note' }
            ]
          },
          customRoadmaps: {
            custom_1: {
              id: 'custom_1',
              updatedAt: '2026-12-24T10:00:00Z',
              laterProblemIds: ['p-cust-remote'],
              days: [
                { dayNumber: 1, isCompleted: false, notes: '' },
                { dayNumber: 2, isCompleted: true, notes: 'Remote custom d2' }
              ]
            },
            custom_2: {
              id: 'custom_2',
              days: [{ dayNumber: 1, isCompleted: true, notes: 'Incoming only' }]
            }
          }
        }
      }
    }, 'merge');

    assert.strictEqual(mergeRes.success, true);
    const rm = JSON.parse(memStore.get('algorecall_roadmap_progress_v1'));
    assert.deepStrictEqual(rm.completedDays, { d1: true, d2: true });
    assert.strictEqual(rm.core90Roadmap.days[0].isCompleted, true);
    assert.strictEqual(rm.core90Roadmap.days[0].notes, 'Local c90 note');
    assert.strictEqual(rm.core90Roadmap.days[1].isCompleted, true);
    assert.deepStrictEqual(rm.core90Roadmap.problemListCompletedIds, ['p-c90-done-local', 'p-c90-done-remote']);
    assert.deepStrictEqual(rm.core90Roadmap.laterProblemIds, ['p-c90-local', 'p-c90-remote']);
    assert.strictEqual(Array.isArray(rm.customRoadmaps), false, 'Object-map customRoadmaps must stay an object map');
    assert.strictEqual(rm.customRoadmaps.custom_1.days[0].isCompleted, true);
    assert.strictEqual(rm.customRoadmaps.custom_1.days[1].isCompleted, true);
    assert.strictEqual(rm.customRoadmaps.custom_1.days[0].notes, 'Local custom note');
    assert.deepStrictEqual(rm.customRoadmaps.custom_1.laterProblemIds, ['p-cust-local', 'p-cust-remote']);
    assert.strictEqual(rm.customRoadmaps.custom_2.days[0].notes, 'Incoming only');
  });

  test('16. refreshTodayDualStreams removes solved problem and pulls next unsolved from active roadmap without duplicates', () => {
    memStore.clear();
    const RoadmapEngine = require('../js/roadmap-engine');
    const DEFAULT_DSA_SHEETS = require('../js/data/default-sheets');
    global.DEFAULT_DSA_SHEETS = DEFAULT_DSA_SHEETS;
    RoadmapEngine.initProgress();

    // Activate 90-Day Core Roadmap (NeetCode 150)
    RoadmapEngine.setActiveRoadmap('core_90_neetcode', {});
    const dsBefore = JSON.stringify(RoadmapEngine.get120DayRoadmap({}).days[0].streams.current_learning.problemIds);
    const beforePlan = RoadmapEngine.getTodayAuthoritativePlan(DEFAULT_DSA_SHEETS, {});
    const day1Ids = [...beforePlan.streamA.problemIds];
    const solvedId = day1Ids[0];
    const c90Before = RoadmapEngine.getCore90Roadmap(DEFAULT_DSA_SHEETS, {});
    const nextDayFirstId = c90Before.days[1].streams.current_learning.problemIds[0];
    const states = { [solvedId]: { solved: true, lastReviewed: '2026-12-25T12:00:00Z', lastRating: 'simple' } };

    const res = RoadmapEngine.refreshTodayDualStreams(DEFAULT_DSA_SHEETS, states);
    assert.strictEqual(res.success, true);
    assert.strictEqual(res.removedStreamA, 1);
    assert.strictEqual(res.addedStreamA, 1);

    const afterPlan = RoadmapEngine.getTodayAuthoritativePlan(DEFAULT_DSA_SHEETS, states);
    assert.strictEqual(afterPlan.streamA.problemIds.includes(solvedId), false, 'Solved problem must be removed from active roadmap Day 1');
    assert.strictEqual(afterPlan.streamA.problemIds.includes(nextDayFirstId), true, 'Next unsolved problem from Day 2 of active roadmap must move forward');

    const c90After = RoadmapEngine.getCore90Roadmap(DEFAULT_DSA_SHEETS, states);
    assert.strictEqual(c90After.days[1].streams.current_learning.problemIds.includes(nextDayFirstId), false, 'Pulled problem must not remain duplicated on Day 2');
    assert.ok((c90After.problemListCompletedIds || []).includes(solvedId), 'Removed solved problem must be recorded in Completed list');
    assert.strictEqual(JSON.stringify(RoadmapEngine.get120DayRoadmap({}).days[0].streams.current_learning.problemIds), dsBefore, 'Must not modify inactive dual_stream_120');
  });

  test('17. Per-roadmap isolated progress + overall_general union mode + backup merge', () => {
    memStore.clear();
    const RoadmapEngine = require('../js/roadmap-engine');
    const DEFAULT_DSA_SHEETS = require('../js/data/default-sheets');
    global.DEFAULT_DSA_SHEETS = DEFAULT_DSA_SHEETS;
    RoadmapEngine.initProgress();

    // Seed legacy solved problem on active roadmap ONLY (core_90_neetcode)
    RoadmapEngine.setActiveRoadmap('core_90_neetcode', {});
    const legacySolved = { 'prob-a': { solved: true, lastReviewed: '2026-12-25T10:00:00Z', lastRating: 'simple', stage: 2 } };
    RoadmapEngine.ensureTrackUserStates(legacySolved);

    // Switch to dual_stream_120 -> must start clean (prob-a NOT visible)
    const toDs = RoadmapEngine.setActiveRoadmap('dual_stream_120', RoadmapEngine.getTrackUserStates('core_90_neetcode'));
    assert.strictEqual(toDs.success, true);
    assert.strictEqual(toDs.userStates['prob-a'], undefined, 'core_90 solved problem must NOT leak into dual_stream_120');

    // Solve prob-b inside dual_stream_120
    const dsStates = { 'prob-b': { solved: true, lastReviewed: '2026-12-26T10:00:00Z', lastRating: 'medium', stage: 1 } };
    RoadmapEngine.saveTrackUserStates('dual_stream_120', dsStates);

    // Switch back to core_90_neetcode -> sees prob-a ONLY, NOT prob-b
    const backCore = RoadmapEngine.setActiveRoadmap('core_90_neetcode', dsStates);
    assert.ok(backCore.userStates['prob-a']?.solved, 'core_90 must keep prob-a');
    assert.strictEqual(backCore.userStates['prob-b'], undefined, 'dual_stream_120 prob-b must NOT leak into core_90');

    // Switch to overall_general -> UNION of all roadmaps (both prob-a and prob-b!)
    const toOverall = RoadmapEngine.setActiveRoadmap('overall_general', backCore.userStates);
    assert.strictEqual(toOverall.success, true);
    assert.ok(toOverall.userStates['prob-a']?.solved, 'overall_general must include prob-a from core_90');
    assert.ok(toOverall.userStates['prob-b']?.solved, 'overall_general must include prob-b from dual_stream_120');

    const catalog = RoadmapEngine.getRoadmapCatalog(DEFAULT_DSA_SHEETS, toOverall.userStates);
    const overallCard = catalog.find(c => c.id === 'overall_general');
    assert.ok(overallCard, 'overall_general must appear in Roadmap Library');
    assert.strictEqual(overallCard.completedDays, 2, 'overall_general card must show exact union count (2)');
    assert.strictEqual(overallCard.totalDays, DEFAULT_DSA_SHEETS.length);

    // Verify StorageEngine smart-merge preserves isolated trackUserStates
    StorageEngine.applyImportBundle({
      app: 'AlgoRecall',
      version: StorageEngine.SCHEMA_VERSION,
      data: {
        problems: [],
        userStates: {},
        roadmapProgress: {
          trackUserStates: {
            core_90_neetcode: { 'prob-c': { solved: true, lastReviewed: '2026-12-26T12:00:00Z' } }
          }
        }
      }
    }, 'merge');
    const mergedRm = JSON.parse(memStore.get('algorecall_roadmap_progress_v1'));
    assert.ok(mergedRm.trackUserStates.core_90_neetcode['prob-a']?.solved);
    assert.ok(mergedRm.trackUserStates.core_90_neetcode['prob-c']?.solved);
    assert.strictEqual(mergedRm.trackUserStates.dual_stream_120['prob-c'], undefined, 'Merged core_90 solve must NOT leak into dual_stream_120');
  });

  test('18. SRSEngine skip_revision saves problem as Solved without entering Revision Queue', () => {
    const SRSEngine = require('../js/srs-engine');
    const RSC = require('../js/revision-session-controller');
    const asOf = new Date(2026, 11, 27, 12, 0, 0);
    const probs = [{ id: 'p-skip', title: 'Skip Prob', topic: 'Arrays', difficulty: 'Easy' }];

    // Mark as Solved Only (Skip Revision)
    const skipped = SRSEngine.processReview({}, 'skip_revision', 10, 'Too trivial', 5, { asOfDate: asOf });
    assert.strictEqual(skipped.solved, true);
    assert.strictEqual(skipped.skipRevision, true);
    assert.strictEqual(skipped.nextReviewDate, null);
    assert.strictEqual(SRSEngine.isDue(skipped, asOf), false);
    assert.strictEqual(SRSEngine.isOverdue(skipped, asOf), false);
    assert.strictEqual(SRSEngine.getDueStatus(skipped).label, 'Solved');
    assert.strictEqual(SRSEngine.getDueStatus(skipped).code, 'solved');

    const states = { 'p-skip': skipped };
    const metrics = RSC.getRevisionMetrics(probs, states, asOf);
    assert.strictEqual(metrics.dueNowCount, 0);
    assert.strictEqual(metrics.overdueCount, 0);
    assert.strictEqual(metrics.upcomingCount, 0);
    assert.strictEqual(metrics.weakCount, 0);
    assert.strictEqual(RSC.getFilteredQueue(probs, states, { filter: 'due', asOfDate: asOf }).length, 0);
    assert.strictEqual(RSC.getFilteredQueue(probs, states, { filter: 'all', asOfDate: asOf }).length, 0);

    // Re-rating normally later re-enables SRS scheduling
    const scheduled = SRSEngine.processReview(skipped, 'medium', 12, '', 4, { asOfDate: asOf });
    assert.strictEqual(scheduled.skipRevision, false);
    assert.ok(Boolean(scheduled.nextReviewDate), 'Normal rating must schedule nextReviewDate');
  });

  test('19. GamificationEngine uses topic-neutral ranks and deterministic un-inflatable recomputeXP', () => {
    memStore.clear();
    const GamificationEngine = require('../js/gamification-engine');
    const titles = GamificationEngine.LEVELS.map(l => l.title);
    assert.ok(!titles.includes('Recursion Wizard'), 'Must not show misleading topic title Recursion Wizard');
    assert.ok(!titles.includes('Graph Navigator'), 'Must not show misleading topic title Graph Navigator');
    assert.ok(!titles.includes('Dynamic Thinker'), 'Must not show misleading topic title Dynamic Thinker');

    // 0 solved -> 0 XP (Level 1)
    const empty = GamificationEngine.recomputeXP([], {}, []);
    assert.strictEqual(empty.xp, 0);
    assert.strictEqual(empty.level, 1);

    // 10 mixed solves (5 Easy, 5 Medium, independent) -> 5*(15) + 5*(25) = 200 XP -> Level 2 (Warm-Up)
    const probs = [];
    const states = {};
    for (let i = 0; i < 10; i++) {
      const id = 'p' + i;
      probs.push({ id, difficulty: i < 5 ? 'Easy' : 'Medium' });
      states[id] = { solved: true, lastReviewed: '2026-12-26T10:00:00Z', lastRating: 'simple', confidence: 4, hintsUsed: false, history: [{ date: '2026-12-26T10:00:00Z', rating: 'simple', hintsUsed: false }] };
    }
    const after10 = GamificationEngine.recomputeXP(probs, states, []);
    assert.strictEqual(after10.xp, 200);
    assert.strictEqual(after10.level, 2);

    // Spamming 10 extra reviews on p0 caps delayed review bonus at 3 (+30 XP max)
    for (let r = 0; r < 10; r++) {
      states.p0.history.push({ date: '2026-12-27T10:00:00Z', rating: 'simple', hintsUsed: false });
    }
    const afterSpam = GamificationEngine.recomputeXP(probs, states, []);
    assert.strictEqual(afterSpam.xp, 230, 'Review farming must be capped at 3 reviews per problem');

    // Removing all solves drops XP straight back to 0
    const afterClear = GamificationEngine.recomputeXP(probs, {}, []);
    assert.strictEqual(afterClear.xp, 0);
    assert.strictEqual(afterClear.level, 1);
  });

  test('20. Heatmap, streak, and tree include legacy global solves, skip_revision lastReviewed, alt timestamps, and mocks', () => {
    memStore.clear();
    const RoadmapEngine = require('../js/roadmap-engine');
    RoadmapEngine.initProgress();
    RoadmapEngine.progress.trackUserStates = { core_90_neetcode: {} };

    const ymd = (daysAgo) => {
      const d = new Date();
      d.setDate(d.getDate() - daysAgo);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    };

    const legacyStates = {
      'old-1': { solved: true, lastReviewed: ymd(0), history: [{ date: ymd(3) }] }, // skip_revision updated lastReviewed today after older history!
      'old-2': { solved: true, history: [{ timestamp: `${ymd(1)}T10:00:00` }] },   // alt history.timestamp
      'old-3': { solved: true, solvedDate: ymd(2) }                                 // solvedDate only
    };
    const union = RoadmapEngine.getOverallUserStates(legacyStates);
    assert.ok(union['old-1'] && union['old-2'] && union['old-3'], 'getOverallUserStates must include legacy fallbackGlobal entries');

    // Minimal DOM stub to execute AnalyticsView.renderActivityHeatmap directly
    const makeEl = (id) => ({
      id, textContent: '', _ih: '', title: '', dataset: {},
      style: {}, children: [],
      get innerHTML() { return this._ih; },
      set innerHTML(v) { this._ih = v; if (v === '') this.children = []; },
      appendChild(node) { this.children.push(...(node.children || [node])); },
      closest() { return null; }
    });
    const els = {
      'dash-visible-heatmap-grid': makeEl('dash-visible-heatmap-grid'),
      'dash-streak-pill': makeEl('dash-streak-pill'),
      'dash-max-streak-pill': makeEl('dash-max-streak-pill'),
      'dash-active-days-pill': makeEl('dash-active-days-pill'),
      'header-streak-count': makeEl('header-streak-count'),
      'header-streak-pill': makeEl('header-streak-pill'),
      'dash-streak-tree-card': makeEl('dash-streak-tree-card'),
      'dash-streak-tree-svg': makeEl('dash-streak-tree-svg'),
      'dash-tree-stage-label': makeEl('dash-tree-stage-label'),
      'dash-tree-caption': makeEl('dash-tree-caption'),
      'dash-tree-progress': makeEl('dash-tree-progress'),
      'dash-forest-count': makeEl('dash-forest-count'),
      'dash-forest-icons': makeEl('dash-forest-icons'),
      'dash-forest-bar-fill': makeEl('dash-forest-bar-fill'),
      'dash-forest-sub': makeEl('dash-forest-sub'),
      'dash-heatmap-year-filter': { ...makeEl('dash-heatmap-year-filter'), value: 'rolling', listeners: {}, addEventListener(ev, fn) { this.listeners[ev] = fn; } },
      'dash-heatmap-summary': makeEl('dash-heatmap-summary')
    };
    const prevDoc = global.document;
    const prevWin = global.window;
    global.document = {
      getElementById: (id) => els[id] || null,
      createDocumentFragment: () => ({ children: [], appendChild(c) { this.children.push(c); }, cloneNode() { return { children: [...this.children] }; } }),
      createElement: () => ({ className: '', textContent: '', title: '', children: [], appendChild(c) { this.children.push(c); } })
    };
    global.window = {
      RoadmapEngine,
      LearnerRepository: {
        getUserStates: () => legacyStates,
        getMockHistory: () => [{ completedAt: ymd(4) }]
      },
      __AlgoRecallCtx: {
        userStates: {},
        monthlyTestHistory: []
      }
    };
    try {
      delete require.cache[require.resolve('../js/views/analytics-view.js')];
      require('../js/views/analytics-view.js');
      assert.strictEqual(global.window.AnalyticsView.toLocalDateKey('2026-12-26'), '2026-12-26');
      global.window.AnalyticsView.renderActivityHeatmap();
      assert.strictEqual(els['dash-streak-pill'].textContent, '5d streak', '5 consecutive days (today..4d ago including history, lastReviewed, timestamp, solvedDate, mock)');
      assert.strictEqual(els['header-streak-count'].textContent, '5d');
      assert.strictEqual(els['dash-tree-stage-label'].textContent, 'Sprout', 'Slow 90-day curve: 5d must stay Sprout (not Sapling yet)');
      assert.strictEqual(els['dash-active-days-pill'].textContent, '5 active days');
      assert.strictEqual(els['dash-visible-heatmap-grid'].children.length, 12, 'Must render 12 monthly blocks separated by space');
      assert.ok(els['dash-visible-heatmap-grid'].children.every(b => b.className === 'heatmap-month-block'));
      assert.strictEqual(els['dash-forest-count'].textContent, '0 trees');
      assert.strictEqual(els['dash-forest-sub'].textContent, '3 / 50 solved to Tree #1');

      // Verify permanent forest grows at 50 solved / tree
      for (let i = 0; i < 120; i++) {
        legacyStates['bulk-' + i] = { solved: true, lastReviewed: ymd(10) };
      }
      global.window.AnalyticsView.renderActivityHeatmap();
      assert.strictEqual(els['dash-forest-count'].textContent, '2 trees', '123 solved -> 2 permanent trees');
      assert.strictEqual(els['dash-forest-sub'].textContent, '23 / 50 solved to Tree #3');

      // Unsolving a problem must immediately reduce heatmap active days & streak even if old history lingers
      legacyStates['old-1'] = { solved: false, lastReviewed: null, history: [{ date: ymd(3) }] };
      global.window.AnalyticsView.renderActivityHeatmap();
      assert.strictEqual(els['dash-streak-pill'].textContent, '2d streak', 'Unsolving today drops 5d streak to 2d (yesterday + 2d ago)');
      assert.strictEqual(els['header-streak-count'].textContent, '2d');
      assert.strictEqual(els['dash-active-days-pill'].textContent, '4 active days', 'Active days drop from 6 to 4 (removed today and 3d ago)');

      // Year-wise filter: add a 2025 solve, verify dropdown lists 2025, switching keeps live streak intact
      const prevYear = new Date().getFullYear() - 1;
      legacyStates['prev-yr'] = { solved: true, lastReviewed: `${prevYear}-05-10` };
      global.window.AnalyticsView.renderActivityHeatmap();
      assert.ok(els['dash-heatmap-year-filter'].innerHTML.includes(`<option value="${prevYear}">${prevYear}</option>`), 'Year filter must list historical year with activity');
      els['dash-heatmap-year-filter'].listeners.change({ target: { value: String(prevYear) } });
      assert.strictEqual(els['dash-heatmap-summary'].textContent, `Calendar year ${prevYear} (Jan – Dec)`);
      assert.strictEqual(els['dash-visible-heatmap-grid'].children.length, 12, 'Selected calendar year must show 12 month blocks');
      assert.strictEqual(els['dash-active-days-pill'].textContent, '1 active day', 'Selected year active days reflects only that year');
      assert.strictEqual(els['dash-streak-pill'].textContent, '2d streak', 'Switching year filter must NEVER reset live streak');
    } finally {
      global.document = prevDoc;
      global.window = prevWin;
    }
  });

  test('21. RevisionSessionController.submitRecallRating syncs trackUserStates, clears Due today, and records today for heatmap/streak', () => {
    memStore.clear();
    const SRSEngine = require('../js/srs-engine');
    const RoadmapEngine = require('../js/roadmap-engine');
    const RSC = require('../js/revision-session-controller');

    const now = new Date();
    const yest = new Date(now); yest.setDate(now.getDate() - 1);
    const todayStr = SRSEngine.getLocalDateString(now);
    const yestStr = SRSEngine.getLocalDateString(yest);

    RoadmapEngine.initProgress();
    RoadmapEngine.setActiveRoadmap('core_90_neetcode', {});
    const initialStates = {
      'wiggle-sort-ii': {
        id: 'wiggle-sort-ii',
        solved: true,
        stage: 1,
        intervalDays: 1,
        lastReviewed: `${yestStr}T10:00:00`,
        nextReviewDate: todayStr,
        history: [{ date: `${yestStr}T10:00:00`, rating: 'medium', stage: 1 }]
      }
    };
    RoadmapEngine.progress.trackUserStates = { core_90_neetcode: JSON.parse(JSON.stringify(initialStates)) };
    RoadmapEngine.saveProgress();

    assert.strictEqual(SRSEngine.isDue(initialStates['wiggle-sort-ii'], now), true, 'Fixture must start Due today');

    let savedGlobal = null;
    const prevWin = global.window;
    global.window = {
      RoadmapEngine,
      SRSEngine,
      LearnerRepository: {
        getUserStates: () => initialStates,
        saveUserStates: (st) => { savedGlobal = JSON.parse(JSON.stringify(st)); },
        saveRoadmapProgress: () => {},
        getActiveRevisionSession: () => null,
        saveActiveRevisionSession: () => {},
        discardActiveRevisionSession: () => {}
      }
    };
    try {
      const res = RSC.submitRecallRating('wiggle-sort-ii', 'good', 12, 'Reviewed', {
        userStatesRef: initialStates,
        asOfDate: now
      });
      assert.strictEqual(res.success, true);

      const fromTrack = RoadmapEngine.getTrackUserStates('core_90_neetcode')['wiggle-sort-ii'];
      assert.ok(fromTrack, 'Updated review must exist in trackUserStates[activeTrack]');
      assert.strictEqual(SRSEngine.isDue(fromTrack, now), false, 'Reviewed problem must leave Due today queue immediately');
      assert.ok(fromTrack.nextReviewDate > todayStr, 'nextReviewDate must advance past today');
      assert.strictEqual(SRSEngine.isDue(savedGlobal['wiggle-sort-ii'], now), false, 'Global LearnerRepository must also hold updated review');
      assert.ok(fromTrack.history.some(h => SRSEngine.getLocalDateString(new Date(h.date)) === todayStr), 'Today must be recorded in history for streak & heatmap');
    } finally {
      global.window = prevWin;
    }
  });

  test('22. Sync with Roadmap(s) copies only overlapping solved problems, records synced meta, and survives backup merge', () => {
    memStore.clear();
    const RoadmapEngine = require('../js/roadmap-engine');
    const DEFAULT_DSA_SHEETS = require('../js/data/default-sheets');
    global.DEFAULT_DSA_SHEETS = DEFAULT_DSA_SHEETS;
    RoadmapEngine.initProgress();

    const coreIds = [...RoadmapEngine.getRoadmapProblemIds('core_90_neetcode')];
    const dualIds = RoadmapEngine.getRoadmapProblemIds('dual_stream_120');
    const pedIds = [...RoadmapEngine.getRoadmapProblemIds('pedagogical_120')];

    const overlapCoreDual = coreIds.find(id => dualIds.has(id));
    const overlapPedDual = pedIds.find(id => dualIds.has(id) && id !== overlapCoreDual);
    assert.ok(overlapCoreDual && overlapPedDual, 'Expected overlapping problems between roadmaps');

    RoadmapEngine.saveTrackUserStates('core_90_neetcode', {
      [overlapCoreDual]: { solved: true, lastReviewed: '2026-12-27T10:00:00Z', lastRating: 'simple', stage: 2 },
      'non-overlapping-xyz': { solved: true, lastReviewed: '2026-12-27T10:00:00Z', lastRating: 'simple', stage: 1 }
    });
    RoadmapEngine.saveTrackUserStates('pedagogical_120', {
      [overlapPedDual]: { solved: true, lastReviewed: '2026-12-28T10:00:00Z', lastRating: 'medium', stage: 1 }
    });
    RoadmapEngine.saveTrackUserStates('dual_stream_120', {});

    const sources = RoadmapEngine.getSyncableSources('dual_stream_120', {});
    const coreSrc = sources.find(s => s.id === 'core_90_neetcode');
    assert.ok(coreSrc, 'core_90_neetcode must appear in syncable sources');
    assert.strictEqual(coreSrc.sourceSolvedCount, 2);
    assert.strictEqual(coreSrc.matchingSolvedCount, 1);
    assert.strictEqual(coreSrc.newToTargetCount, 1);

    const res = RoadmapEngine.syncRoadmapsProgress('dual_stream_120', ['core_90_neetcode', 'pedagogical_120'], {});
    assert.strictEqual(res.success, true);
    assert.strictEqual(res.syncedCount, 2);
    assert.strictEqual(res.totalMatched, 2);

    const dualAfter = RoadmapEngine.getTrackUserStates('dual_stream_120');
    assert.ok(dualAfter[overlapCoreDual]?.solved, 'Overlapping core_90 solve must sync to dual_stream_120');
    assert.ok(dualAfter[overlapPedDual]?.solved, 'Overlapping pedagogical solve must sync to dual_stream_120');
    assert.strictEqual(dualAfter['non-overlapping-xyz'], undefined, 'Non-overlapping problem must NOT sync');

    const meta = RoadmapEngine.getSyncedMeta('dual_stream_120');
    assert.strictEqual(meta.sources.length, 2);
    assert.strictEqual(meta.problemIds.length, 2);
    assert.strictEqual(meta.problemMap[overlapCoreDual].sourceId, 'core_90_neetcode');
    assert.strictEqual(meta.problemMap[overlapPedDual].sourceId, 'pedagogical_120');

    // Verify StorageEngine smart-merge keeps syncedFromByTrack
    StorageEngine.applyImportBundle({
      app: 'AlgoRecall',
      version: StorageEngine.SCHEMA_VERSION,
      data: {
        problems: [],
        userStates: {},
        roadmapProgress: {
          syncedFromByTrack: {
            core_90_neetcode: {
              sources: [{ sourceId: 'dual_stream_120', sourceTitle: '120D', count: 1, syncedAt: '2026-12-29T10:00:00Z' }],
              problemMap: { 'p-imported': { sourceId: 'dual_stream_120', sourceTitle: '120D', syncedAt: '2026-12-29T10:00:00Z' } }
            }
          }
        }
      }
    }, 'merge');
    const mergedRm = JSON.parse(memStore.get('algorecall_roadmap_progress_v1'));
    assert.ok(mergedRm.syncedFromByTrack.dual_stream_120.problemMap[overlapCoreDual], 'Existing syncedFromByTrack must survive merge');
    assert.ok(mergedRm.syncedFromByTrack.core_90_neetcode.problemMap['p-imported'], 'Incoming syncedFromByTrack must merge cleanly');
  });

  try {
    fs.rmSync(tmpDataDir, { recursive: true, force: true });
  } catch (_) {}

  console.log(`\nResults: ${passed} / ${total} passed.\n`);
  if (passed !== total) process.exit(1);
})();

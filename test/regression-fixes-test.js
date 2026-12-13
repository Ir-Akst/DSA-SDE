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

function invokeServer(method, urlPath, headers = {}, rawBody = null) {
  return new Promise((resolve) => {
    const req = new EventEmitter();
    req.method = method;
    req.url = urlPath;
    req.headers = { host: '127.0.0.1', ...headers };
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

  try {
    fs.rmSync(tmpDataDir, { recursive: true, force: true });
  } catch (_) {}

  console.log(`\nResults: ${passed} / ${total} passed.\n`);
  if (passed !== total) process.exit(1);
})();

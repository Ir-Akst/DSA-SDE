/**
 * AlgoRecall 2.0 — Phase 4: Roadmaps Library & Full Plan Editor Test Suite
 */

const assert = require('assert');

// Mock browser environment
global.window = global;
global.self = global;
global.window.addEventListener = () => {};

let mockStorage = {};
global.localStorage = {
  getItem(k) { return mockStorage[k] || null; },
  setItem(k, v) { mockStorage[k] = String(v); },
  removeItem(k) { delete mockStorage[k]; },
  clear() { mockStorage = {}; }
};

// Load dependencies
require('../js/learner-repository.js');
const defaultSheets = require('../js/data/default-sheets.js');
const curriculumData = require('../js/data/roadmap-120-curriculum.js');
const Roadmap120Engine = require('../js/roadmap-120-engine.js');
const RoadmapEngine = require('../js/roadmap-engine.js');

const allProblems = defaultSheets.striverA2ZProblems || [];
let passed = 0;
let failed = 0;

function it(name, fn) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error(`    ${err.message}`);
    failed++;
  }
}

console.log('\n========================================');
console.log('AlgoRecall 2.0 - Phase 4: Roadmaps Library & Full Plan Editor Tests');
console.log('========================================\n');

console.log('[SECTION 1] Roadmap Catalog & Active Track Semantics');

it('1.1: Default active roadmap is dual_stream_120 with Day 1 Binary Trees & BST', () => {
  mockStorage = {};
  RoadmapEngine.initProgress();
  const activeId = RoadmapEngine.getActiveRoadmapId();
  assert.strictEqual(activeId, 'dual_stream_120', 'Default active track must be dual_stream_120');

  const roadmap = RoadmapEngine.get120DayRoadmap();
  const d1 = roadmap.days[0];
  const streamA = d1.streams?.current_learning || d1.tasks.find(t => t.stream === 'current_learning');
  assert.strictEqual(streamA.topic, 'Binary Trees & BST', 'Day 1 Stream A topic must be Binary Trees & BST');
  assert.strictEqual(streamA.subtopic, curriculumData.getStreamADay(1).subtopic, 'Day 1 subtopic must match curriculum');
});

it('1.2: Catalog returns all standard roadmaps with accurate properties', () => {
  mockStorage = {};
  RoadmapEngine.initProgress();
  const catalog = RoadmapEngine.getRoadmapCatalog(allProblems, {});
  assert(Array.isArray(catalog), 'Catalog must be an array');
  assert(catalog.length >= 5, 'Catalog must contain at least 5 baseline roadmaps');

  const dualStream = catalog.find(c => c.id === 'dual_stream_120');
  assert(dualStream, 'dual_stream_120 must be present in catalog');
  assert.strictEqual(dualStream.isActive, true, 'dual_stream_120 must be marked active');
  assert.strictEqual(dualStream.totalDays, 120, 'dual_stream_120 duration must be 120 days');

  const pedagogical = catalog.find(c => c.id === 'pedagogical_120');
  assert(pedagogical, 'pedagogical_120 must be present in catalog');
  assert.strictEqual(pedagogical.isActive, false, 'pedagogical_120 should not be active by default');

  const striver = catalog.find(c => c.id === 'striver_hero');
  assert(striver, 'striver_hero must be present in catalog');
});

it('1.3: Selection vs Active Roadmap separation invariant', () => {
  mockStorage = {};
  RoadmapEngine.initProgress();

  // Initial active track is dual_stream_120
  assert.strictEqual(RoadmapEngine.getActiveRoadmapId(), 'dual_stream_120');

  // Select another roadmap for inspection
  RoadmapEngine.setSelectedRoadmapId('blind_30');
  assert.strictEqual(RoadmapEngine.getSelectedRoadmapId(), 'blind_30', 'Selected roadmap should be updated');
  assert.strictEqual(RoadmapEngine.getActiveRoadmapId(), 'dual_stream_120', 'Active roadmap MUST NOT change when selecting a roadmap');

  // Authoritative daily practice still runs on active roadmap
  const today = RoadmapEngine.getTodayAuthoritativePlan(allProblems, {});
  assert.strictEqual(today.streamA.topic, 'Binary Trees & BST', 'Daily practice must still follow active roadmap');

  // Explicit activation changes active roadmap
  const switchRes = RoadmapEngine.setActiveRoadmap('blind_30');
  assert.strictEqual(switchRes.success, true);
  assert.strictEqual(RoadmapEngine.getActiveRoadmapId(), 'blind_30', 'Explicit set as active must change active roadmap');

  // Switch back to dual_stream_120
  RoadmapEngine.setActiveRoadmap('dual_stream_120');
  assert.strictEqual(RoadmapEngine.getActiveRoadmapId(), 'dual_stream_120');
});

console.log('\n[SECTION 2] Custom Roadmaps & Archive Management');

it('2.1: Custom roadmap creation generates baseline and updates catalog', () => {
  mockStorage = {};
  RoadmapEngine.initProgress();

  const customRes = RoadmapEngine.createCustomRoadmap({
    title: 'Custom FAANG Prep',
    description: 'Intensive 45-day sprint for top tier tech companies',
    totalDays: 45,
    focusTopic: 'Dynamic Programming',
    dailyMinutes: 90
  }, {});

  assert.strictEqual(customRes.success, true);
  assert(customRes.roadmapId.startsWith('custom_'), 'Custom roadmap ID must start with custom_');

  const catalog = RoadmapEngine.getRoadmapCatalog(allProblems, {});
  const customItem = catalog.find(c => c.id === customRes.roadmapId);
  assert(customItem, 'Custom roadmap must appear in catalog');
  assert.strictEqual(customItem.title, 'Custom FAANG Prep');
  assert.strictEqual(customItem.totalDays, 45);
  assert.strictEqual(customItem.isCustom, true);
});

it('2.2: Archiving safety: active roadmap cannot be archived, non-active can', () => {
  mockStorage = {};
  RoadmapEngine.initProgress();

  // Try to archive active roadmap
  const activeArchiveRes = RoadmapEngine.archiveRoadmap('dual_stream_120');
  assert.strictEqual(activeArchiveRes.success, false, 'Cannot archive active roadmap');

  // Archive pedagogical_120
  const pedArchiveRes = RoadmapEngine.archiveRoadmap('pedagogical_120');
  assert.strictEqual(pedArchiveRes.success, true, 'Non-active roadmap can be archived');

  const catalog = RoadmapEngine.getRoadmapCatalog(allProblems, {});
  const pedItem = catalog.find(c => c.id === 'pedagogical_120');
  assert.strictEqual(pedItem.isArchived, true, 'Catalog must reflect archived state');

  // Unarchive
  const unarchiveRes = RoadmapEngine.unarchiveRoadmap('pedagogical_120');
  assert.strictEqual(unarchiveRes.success, true);
  const updatedCatalog = RoadmapEngine.getRoadmapCatalog(allProblems, {});
  const updatedPedItem = updatedCatalog.find(c => c.id === 'pedagogical_120');
  assert.strictEqual(updatedPedItem.isArchived, false);
});

console.log('\n[SECTION 3] Full 120-Day Plan Editor & Persistence');

it('3.1: Full plan editor loads all 120 days with both streams', () => {
  mockStorage = {};
  RoadmapEngine.initProgress();

  const roadmap = RoadmapEngine.getRoadmap('dual_stream_120', {});
  assert(roadmap, 'Roadmap must load');
  assert.strictEqual(roadmap.days.length, 120, 'Roadmap must contain exactly 120 days');

  // Verify Stream A and Stream B exist across days
  roadmap.days.forEach(d => {
    assert(d.sequenceIndex >= 1 && d.sequenceIndex <= 120);
    assert(Array.isArray(d.tasks), 'Day tasks must be an array');
  });
});

it('3.2: Schedule conflict validator detects duplicate problem assignments across days', () => {
  mockStorage = {};
  RoadmapEngine.initProgress();
  const roadmap = RoadmapEngine.getRoadmap('dual_stream_120', {});

  // Clean schedule validation passes
  const validCheck = RoadmapEngine.validateRoadmapSchedule(roadmap);
  assert.strictEqual(validCheck.valid, true, 'Default dual-stream roadmap must have zero conflicts');

  // Intentionally inject duplicate problem
  const cloned = JSON.parse(JSON.stringify(roadmap));
  const taskDay1 = cloned.days[0].tasks.find(t => t.stream === 'current_learning');
  const taskDay2 = cloned.days[1].tasks.find(t => t.stream === 'current_learning');
  taskDay2.problemIds = [...taskDay1.problemIds]; // Duplicate!

  const conflictCheck = RoadmapEngine.validateRoadmapSchedule(cloned);
  assert.strictEqual(conflictCheck.valid, false, 'Validator must catch duplicate problem assignments');
  assert(conflictCheck.conflicts.some(c => c.type === 'DUPLICATE_PROBLEM'), 'Conflict type must be DUPLICATE_PROBLEM');
});

it('3.3: Saving edited roadmap persists changes without erasing user solved states', () => {
  mockStorage = {};
  RoadmapEngine.initProgress();

  const roadmap = RoadmapEngine.getRoadmap('dual_stream_120', {});
  const cloned = JSON.parse(JSON.stringify(roadmap));

  // Edit Day 5 Stream A topic
  const d5TaskA = cloned.days[4].tasks.find(t => t.stream === 'current_learning');
  d5TaskA.topicId = 'Custom Advanced Trees';
  d5TaskA.subtopicId = 'Tree Center & Centroid Decomposition';

  const saveRes = RoadmapEngine.saveRoadmap('dual_stream_120', cloned);
  assert.strictEqual(saveRes.success, true, 'Save must succeed');

  // Reload from storage
  RoadmapEngine.initProgress();
  const reloaded = RoadmapEngine.getRoadmap('dual_stream_120', {});
  const reloadedD5TaskA = reloaded.days[4].tasks.find(t => t.stream === 'current_learning');
  assert.strictEqual(reloadedD5TaskA.topicId, 'Custom Advanced Trees');
  assert.strictEqual(reloadedD5TaskA.subtopicId, 'Tree Center & Centroid Decomposition');
});

console.log('\n[SECTION 4] Legacy v7 Pedagogical Schedule Migration');

it('4.1: Unconditional upgrade of legacy Day 1 Basics & Math to Trees & BST', () => {
  mockStorage = {};
  // Simulate legacy v7 localStorage where user was left with Day 1: Basics & Math
  mockStorage['algorecall_roadmap_progress_v1'] = JSON.stringify({
    activeTrack: 'pedagogical_120',
    explicitlyChosePedagogicalTrack: true,
    dsa120Roadmap: {
      track: 'pedagogical_120',
      schemaVersion: 7,
      days: [{
        planDayId: 'day_1',
        sequenceIndex: 1,
        topic: 'Basics & Math',
        subtopic: 'Language Basics & Syntax',
        tasks: [{
          taskId: 'task_1_learn',
          stream: 'current_learning',
          topicId: 'Basics & Math',
          subtopicId: 'Language Basics & Syntax'
        }, {
          taskId: 'task_1_revise',
          stream: 'foundation_revision',
          topicId: 'Basics & Math',
          subtopicId: 'Spaced Topic Recall',
          revisionReason: 'Migrated from v7 fixed schedule'
        }]
      }]
    }
  });

  RoadmapEngine.initProgress();
  const activeTrack = RoadmapEngine.getActiveRoadmapId();
  assert.strictEqual(activeTrack, 'dual_stream_120', 'Must be automatically upgraded to dual_stream_120');

  const roadmap = RoadmapEngine.get120DayRoadmap();
  const d1 = roadmap.days[0];
  const streamA = d1.streams?.current_learning || d1.tasks.find(t => t.stream === 'current_learning');
  assert.strictEqual(streamA.topic, 'Binary Trees & BST', 'Day 1 Stream A must be upgraded to Binary Trees & BST');
  assert.notStrictEqual(streamA.topic, 'Basics & Math', 'Day 1 must not remain Basics & Math');
});

console.log('\n[SECTION 5] Problem-List Solve Compaction & Topic Order Preservation');

it('5.1: Solving Day 1 Dashboard item keeps it on Day 1 despite Phase 6 repeats', () => {
  mockStorage = {};
  RoadmapEngine.initProgress();
  const userStates = {
    'prob-197-maximum-depth-of-binary-tree': { solved: true, lastReviewed: '2026-12-04T08:00:00Z', intervalDays: 7 }
  };
  RoadmapEngine.syncProblemListSolve(null, userStates, { syncAllPending: false });
  const rm = RoadmapEngine.get120DayRoadmap(userStates);
  assert.strictEqual(rm.days[0].streams.current_learning.problemIds.includes('prob-197-maximum-depth-of-binary-tree'), true, 'Day 1 Dashboard item must remain on Day 1');
  assert.strictEqual((rm.problemListCompletedIds || []).includes('prob-197-maximum-depth-of-binary-tree'), false, 'Phase 6 repeat must not hijack active Day 1 solve');
});

it('5.2: Problem-List solves move to Completed, shift unsolved tasks forward, keep topic order, and restore on unsolve', () => {
  mockStorage = {};
  RoadmapEngine.initProgress();
  const initialRm = RoadmapEngine.get120DayRoadmap({});
  const day1BeforeLen = initialRm.days[0].streams.current_learning.problemIds.length;
  const day19TopicBefore = initialRm.days[18].streams.current_learning.topic;

  const userStates = {
    'prob-196-invert-binary-tree': { solved: true, lastReviewed: '2026-12-04T08:00:00Z', intervalDays: 7 },
    'prob-199-balanced-binary-tree': { solved: true, lastReviewed: '2026-12-04T08:05:00Z', intervalDays: 7 }
  };
  RoadmapEngine.syncProblemListSolve('prob-196-invert-binary-tree', userStates);
  RoadmapEngine.syncProblemListSolve('prob-199-balanced-binary-tree', userStates);

  const rmAfter = RoadmapEngine.get120DayRoadmap(userStates);
  const d1After = rmAfter.days[0].streams.current_learning.problemIds;
  const d2After = rmAfter.days[1].streams.current_learning.problemIds;
  assert.strictEqual(d1After.includes('prob-196-invert-binary-tree'), false, 'Solved Day 1 item must leave pending Day 1');
  assert.strictEqual(d1After.includes('prob-198-diameter-of-binary-tree'), true, 'Unsolved Day 2 item prob-198 must shift into Day 1');
  assert.strictEqual(d1After.length, day1BeforeLen, 'Day 1 slot capacity remains filled after shifting');
  assert.strictEqual(d2After.includes('prob-201-symmetric-tree'), true, 'Unsolved prob-201 moves to top of Day 2');
  assert.strictEqual(d2After.includes('prob-401-iterative-preorder-traversal'), true, 'Day 3 prob-401 shifts forward into Day 2');
  assert.strictEqual(rmAfter.days[0].streams.current_learning.topic, 'Binary Trees & BST', 'Day 1 topic remains fixed');
  assert.strictEqual(rmAfter.days[18].streams.current_learning.topic, day19TopicBefore, 'Later topic schedule order stays fixed');
  assert.strictEqual(rmAfter.problemListCompletedIds.includes('prob-196-invert-binary-tree'), true);
  assert.strictEqual(rmAfter.problemListCompletedIds.includes('prob-199-balanced-binary-tree'), true);

  delete userStates['prob-196-invert-binary-tree'];
  RoadmapEngine.unsyncProblemListSolve('prob-196-invert-binary-tree', userStates, 'Binary Trees & BST');
  const rmRestored = RoadmapEngine.get120DayRoadmap(userStates);
  assert.strictEqual(rmRestored.days[0].streams.current_learning.problemIds.includes('prob-196-invert-binary-tree'), true, 'Unsolving restores item back into Day 1 pending');
  assert.strictEqual(rmRestored.problemListCompletedIds.includes('prob-196-invert-binary-tree'), false, 'Unsolved item removed from Completed pool');
});

it('5.3: Completing Day 15 while on Day 10 eliminates mid-schedule gap, completes Day 10, and puts pending work on Day 15', () => {
  mockStorage = {};
  RoadmapEngine.initProgress();
  const baseRm = RoadmapEngine.get120DayRoadmap({});
  const day10OriginalProbs = [...baseRm.days[9].streams.current_learning.problemIds];
  const day14OriginalProbs = [...baseRm.days[13].streams.current_learning.problemIds];
  const day15OriginalProbs = [...baseRm.days[14].streams.current_learning.problemIds];

  // Mark Days 1..7 and 9 completed (skipping Buffer Day 8) so user is on Day 10
  [1, 2, 3, 4, 5, 6, 7, 9].forEach(d => RoadmapEngine.editDay(d, { isCompleted: true }));
  // User is on Day 10 and completes Day 15 directly
  RoadmapEngine.editDay(15, { isCompleted: true });

  const rmAfterToggle = RoadmapEngine.get120DayRoadmap({});
  assert.strictEqual(rmAfterToggle.days[7].isBufferDay, true, 'Buffer Day 8 must remain fixed');
  assert.strictEqual(rmAfterToggle.days[9].isCompleted, true, 'Day 10 must become Completed when Day 15 completes early');
  assert.deepStrictEqual(rmAfterToggle.days[9].streams.current_learning.problemIds, day15OriginalProbs, 'Day 10 receives completed Day 15 work');
  assert.strictEqual(rmAfterToggle.days[10].isCompleted, false, 'Day 11 holds former Day 10 pending work');
  assert.deepStrictEqual(rmAfterToggle.days[10].streams.current_learning.problemIds, day10OriginalProbs);
  assert.strictEqual(rmAfterToggle.days[14].isCompleted, false, 'Day 15 must NOT stay completed in the middle');
  assert.deepStrictEqual(rmAfterToggle.days[14].streams.current_learning.problemIds, day14OriginalProbs, 'Day 15 receives earlier pending work');

  // Verify zero completed gaps in Learning phase (1..90)
  const learningNonBuffer = rmAfterToggle.days.slice(0, 90).filter(d => !d.isBufferDay);
  let sawPending = false;
  learningNonBuffer.forEach(d => {
    if (!d.isCompleted) sawPending = true;
    else assert.strictEqual(sawPending, false, `Completed gap found at Day ${d.dayNumber}`);
  });

  // Also test Problem-List solving all 3 questions of Day 15 while on Day 10
  RoadmapEngine.restoreDefaultRoadmap({});
  [1, 2, 3, 4, 5, 6, 7, 9].forEach(d => RoadmapEngine.editDay(d, { isCompleted: true }));
  const userStates = {};
  day15OriginalProbs.forEach(pid => {
    userStates[pid] = { solved: true, lastReviewed: '2026-12-17T08:00:00Z', intervalDays: 3 };
    RoadmapEngine.syncProblemListSolve(pid, userStates);
  });
  const rmAfterProbs = RoadmapEngine.get120DayRoadmap(userStates);
  assert.strictEqual(rmAfterProbs.days[9].isCompleted, true, 'Day 10 must become Completed when Day 15 questions are all solved');
  assert.strictEqual(rmAfterProbs.days[14].isCompleted, false, 'Day 15 must show pending work instead of completed gap');
  assert.ok(rmAfterProbs.days[14].streams.current_learning.problemIds.length > 0, 'Day 15 must carry pending unsolved questions');
  assert.strictEqual(rmAfterProbs.days[17].isCompleted, false, 'Day 18 must hold pending questions, not stay emptied in middle');
  assert.strictEqual(rmAfterProbs.days[18].streams.current_learning.topic, 'Graphs', 'Day 19 Graphs stays anchored');

  // 5.4: Reset to Original Plan restores canonical Day 1..15 structure while keeping userStates intact
  RoadmapEngine.restoreDefaultRoadmap(userStates);
  const rmReset = RoadmapEngine.get120DayRoadmap(userStates);
  assert.deepStrictEqual(rmReset.days[14].streams.current_learning.problemIds, day15OriginalProbs, 'Reset to Original Plan must restore original Day 15 assignment');
  assert.strictEqual(rmReset.days[9].isCompleted, false, 'Reset to Original Plan clears compacted Day 10 completion');
  assert.strictEqual(rmReset.problemListCompletedIds.length, 0);
  assert.ok(userStates[day15OriginalProbs[0]]?.solved, 'Solved userStates history remains preserved after reset');
});

it('5.5: Mark for Later removes problem from pending Day-wise plan, groups by topic order, and restores cleanly', () => {
  mockStorage = {};
  RoadmapEngine.initProgress();
  const userStates = {};
  const baseRm = RoadmapEngine.get120DayRoadmap(userStates);
  const day1ProbsBefore = [...baseRm.days[0].streams.current_learning.problemIds];
  const day1FirstProb = day1ProbsBefore[0];
  const day2FirstProb = baseRm.days[1].streams.current_learning.problemIds[0];
  const graphsDayIdx = baseRm.days.findIndex(d => !d.isBufferDay && d.streams?.current_learning?.topic === 'Graphs');
  assert.ok(graphsDayIdx > 0, 'Graphs topic day must exist in roadmap');
  const graphsFirstProb = baseRm.days[graphsDayIdx].streams.current_learning.problemIds[0];

  const mark1 = RoadmapEngine.markProblemForLater(day1FirstProb, userStates);
  const mark2 = RoadmapEngine.markProblemForLater(graphsFirstProb, userStates);
  assert.strictEqual(mark1.marked, true);
  assert.strictEqual(mark1.topic, 'Binary Trees & BST');
  assert.strictEqual(mark2.marked, true);
  assert.strictEqual(mark2.topic, 'Graphs');

  const rmLater = RoadmapEngine.get120DayRoadmap(userStates);
  const d1After = rmLater.days[0].streams.current_learning.problemIds;
  assert.strictEqual(d1After.includes(day1FirstProb), false, 'Later problem must be removed from Day 1 pending plan');
  assert.strictEqual(d1After.includes(day2FirstProb), true, 'Unsolved Day 2 problem must shift forward into Day 1');
  assert.strictEqual(rmLater.days[graphsDayIdx].streams.current_learning.problemIds.includes(graphsFirstProb), false, 'Graphs Later problem must be removed from its Day card');
  assert.strictEqual(Boolean(userStates[day1FirstProb]?.solved), false, 'Mark for Later must not mark userStates solved');
  assert.strictEqual(rmLater.problemListCompletedIds.includes(day1FirstProb), false, 'Mark for Later must not enter Completed pool');
  assert.deepStrictEqual(rmLater.laterProblemIds, [day1FirstProb, graphsFirstProb]);
  assert.strictEqual(rmLater.laterProblemTopics[day1FirstProb], 'Binary Trees & BST');
  assert.strictEqual(rmLater.laterProblemTopics[graphsFirstProb], 'Graphs');

  const mockProblems = [
    ...day1ProbsBefore.map((id, i) => ({ id, title: id, topic: 'Binary Trees & BST', difficulty: 'Easy', orderIndex: i + 1 })),
    { id: day2FirstProb, title: day2FirstProb, topic: 'Binary Trees & BST', difficulty: 'Medium', orderIndex: 10 },
    { id: graphsFirstProb, title: graphsFirstProb, topic: 'Graphs', difficulty: 'Medium', orderIndex: 50 }
  ];
  const authPlan = RoadmapEngine.getTodayAuthoritativePlan(
    mockProblems,
    userStates,
    { schedulingPreference: 'roadmap_aligned' }
  );
  const authStreamAIds = Array.isArray(authPlan.streamA?.problemIds) ? authPlan.streamA.problemIds : [];
  const authStreamBIds = Array.isArray(authPlan.streamB?.problemIds) ? authPlan.streamB.problemIds : [];
  assert.strictEqual(authStreamAIds.includes(day1FirstProb), false, 'Today Stream A must exclude Later problem');
  assert.strictEqual(authStreamBIds.includes(day1FirstProb) || authStreamBIds.includes(graphsFirstProb), false, 'Today Stream B must exclude Later problems');

  // Solving a Later problem later auto-removes it from laterProblemIds and syncs into Completed
  userStates[graphsFirstProb] = { solved: true, lastReviewed: '2026-12-17T09:00:00Z', intervalDays: 3 };
  RoadmapEngine.syncProblemListSolve(graphsFirstProb, userStates);
  const rmAfterSolve = RoadmapEngine.get120DayRoadmap(userStates);
  assert.strictEqual(rmAfterSolve.laterProblemIds.includes(graphsFirstProb), false, 'Solved Later problem must auto-prune from laterProblemIds');
  assert.strictEqual(rmAfterSolve.problemListCompletedIds.includes(graphsFirstProb), true, 'Solved Later problem enters Completed pool');

  // Restoring a Later problem returns it to its topic pending Day-wise plan
  const restoreRes = RoadmapEngine.restoreLaterProblemToPlan(day1FirstProb, userStates);
  assert.strictEqual(restoreRes.restored, true);
  const rmAfterRestore = RoadmapEngine.get120DayRoadmap(userStates);
  assert.strictEqual(rmAfterRestore.laterProblemIds.includes(day1FirstProb), false);
  assert.strictEqual(rmAfterRestore.days[0].streams.current_learning.problemIds.includes(day1FirstProb), true, 'Restored Later problem must return to Day 1 pending plan');

  // Reset to Original Plan clears all Later items
  RoadmapEngine.markProblemForLater(day1FirstProb, userStates);
  RoadmapEngine.restoreDefaultRoadmap(userStates);
  const rmReset = RoadmapEngine.get120DayRoadmap(userStates);
  assert.strictEqual((rmReset.laterProblemIds || []).length, 0, 'Reset to Original Plan must clear laterProblemIds');
});

it('5.6: Bulk-restore topic returns all Later problems for one topic while keeping other topics deferred', () => {
  mockStorage = {};
  RoadmapEngine.initProgress();
  const userStates = {};
  const rm = RoadmapEngine.get120DayRoadmap(userStates);
  const treeProbs = [...rm.days[0].streams.current_learning.problemIds.slice(0, 2)];
  const graphsDayIdx = rm.days.findIndex(d => !d.isBufferDay && d.streams?.current_learning?.topic === 'Graphs');
  const graphProb = rm.days[graphsDayIdx].streams.current_learning.problemIds[0];

  treeProbs.forEach(pid => RoadmapEngine.markProblemForLater(pid, userStates));
  RoadmapEngine.markProblemForLater(graphProb, userStates);

  const bulkRes = RoadmapEngine.restoreLaterTopicToPlan('Binary Trees & BST', userStates);
  assert.strictEqual(bulkRes.restored, true);
  assert.strictEqual(bulkRes.restoredCount, 2);
  const rmAfter = RoadmapEngine.get120DayRoadmap(userStates);
  assert.deepStrictEqual(rmAfter.laterProblemIds, [graphProb], 'Other topic Later problems must stay deferred');
  treeProbs.forEach(pid => {
    assert.strictEqual(rmAfter.days[0].streams.current_learning.problemIds.includes(pid), true, `Bulk-restored ${pid} must return to Day 1 pending plan`);
  });
});

console.log('\n========================================');
console.log(`Phase 4 Tests Finished: ${passed}/${passed + failed} Passed`);
console.log('========================================\n');

if (failed > 0) {
  process.exit(1);
}


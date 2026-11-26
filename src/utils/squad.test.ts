import test from "node:test";
import assert from "node:assert/strict";
import {
  SQUAD_SIZE,
  getSquadAssignment,
  partitionIntoSquads,
  getActiveRunningCount,
  clampBotGenerationCount,
} from "./squad.ts";

test("getSquadAssignment distributes 10 bots across 3 squads cleanly", () => {
  const assignments = Array.from({ length: 10 }, (_, idx) => getSquadAssignment(idx, SQUAD_SIZE));

  assert.equal(assignments[0].squadNumber, 1);
  assert.equal(assignments[0].isLeader, true);
  assert.equal(assignments[3].squadNumber, 1);
  assert.equal(assignments[3].isLeader, false);

  assert.equal(assignments[4].squadNumber, 2);
  assert.equal(assignments[4].isLeader, true);
  assert.equal(assignments[4].slotInSquad, 1);

  assert.equal(assignments[8].squadNumber, 3);
  assert.equal(assignments[8].isLeader, true);
  assert.equal(assignments[9].squadNumber, 3);
  assert.equal(assignments[9].slotInSquad, 2);
});

test("partitionIntoSquads groups 20 bots into 5 full squads of 4", () => {
  const bots = Array.from({ length: 20 }, (_, i) => `bot_${i + 1}`);
  const squads = partitionIntoSquads(bots);

  assert.equal(squads.length, 5);
  assert.ok(squads.every((sq) => sq.length === 4));
  assert.equal(squads[4][3], "bot_20");
});

test("getActiveRunningCount never caps active bots at 4", () => {
  assert.equal(getActiveRunningCount(10, true, false), 10);
  assert.equal(getActiveRunningCount(20, true, false), 20);
  assert.equal(getActiveRunningCount(6, false, false), 0);
  assert.equal(getActiveRunningCount(0, false, true, 10), 10);
});

test("clampBotGenerationCount allows up to 50 bots including exact custom counts like 8, 10, 15, 20", () => {
  assert.equal(clampBotGenerationCount(8), 8);
  assert.equal(clampBotGenerationCount(10), 10);
  assert.equal(clampBotGenerationCount("15"), 15);
  assert.equal(clampBotGenerationCount("20"), 20);
  assert.equal(clampBotGenerationCount(100), 50);
  assert.equal(clampBotGenerationCount(undefined), 4);
  assert.equal(clampBotGenerationCount(-5), 4);
});


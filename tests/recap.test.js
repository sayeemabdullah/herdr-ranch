import test from "node:test";
import assert from "node:assert/strict";
import { AWAY_AFTER, watchStatuses, keepEvents, awayStep, summarize } from "../mods/flock/recap.js";

const MIN = 60000;
const a = (address, status) => ({ address, status, pane: `p-${address}`, space_name: "api" });

test("watchStatuses logs a finished task and a new need for you", () => {
  let r = watchStatuses({}, [a("x", "working"), a("y", "blocked")], 0);
  assert.deepEqual(r.events, []); // the first look is only remembered
  r = watchStatuses(r.state, [a("x", "done"), a("y", "blocked")], MIN);
  assert.deepEqual(r.events.map((e) => [e.kind, e.address, e.at]), [["done", "x", MIN]]);
  r = watchStatuses(r.state, [a("x", "idle"), a("y", "working")], 2 * MIN);
  assert.deepEqual(r.events, []);
  r = watchStatuses(r.state, [a("x", "blocked"), a("y", "working")], 3 * MIN);
  assert.deepEqual(r.events.map((e) => e.kind), ["needs"]);
});

test("a blink of work is not a task", () => {
  const first = watchStatuses({}, [a("x", "working")], 0);
  assert.deepEqual(watchStatuses(first.state, [a("x", "idle")], 5000).events, []);
});

test("keepEvents keeps the newest", () => {
  const many = Array.from({ length: 150 }, (_, at) => ({ at }));
  assert.equal(keepEvents(many.slice(0, 100), many.slice(100)).length, 100);
  assert.equal(keepEvents([], many)[0].at, 50);
});

test("awayStep reports the return after a long enough absence only", () => {
  let r = awayStep({ since: null }, false, 1000);
  assert.deepEqual(r, { since: 1000, returned: null });
  r = awayStep(r, false, 2000);
  assert.equal(r.since, 1000);
  assert.equal(awayStep(r, true, 1000 + AWAY_AFTER - 1).returned, null);
  assert.deepEqual(awayStep(r, true, 1000 + AWAY_AFTER), { since: null, returned: 1000 });
});

test("summarize counts what happened since you left and who still waits", () => {
  const log = [{ at: 1, kind: "done" }, { at: 20, kind: "done" }, { at: 30, kind: "done" }, { at: 40, kind: "warning" }];
  assert.equal(summarize(log, 10, 1).line, "2 tasks done, 1 waiting for you, 1 warning");
  assert.equal(summarize([{ at: 20, kind: "done" }], 10, 0).line, "1 task done");
  assert.equal(summarize(log, 100, 0), null);
  assert.equal(summarize(log, 10, 0).events[0].at, 40);
});

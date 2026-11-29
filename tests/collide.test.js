import test from "node:test";
import assert from "node:assert/strict";
import { changedFiles, collisions, collisionNews, collisionLine } from "../mods/flock/collide.js";

const agent = (address, extra) => ({ address, name: address.toUpperCase(), top: "/w/app", files: ["a.js"], status: "idle", ...extra });

test("changedFiles reads porcelain status, renames included", () => {
  assert.deepEqual(changedFiles(" M a.js\n?? new/b.js\nR  old.js -> c.js\n"), ["a.js", "new/b.js", "c.js"]);
  assert.deepEqual(changedFiles(""), []);
});

test("agents sharing a folder with uncommitted changes collide when one is working", () => {
  const found = collisions([agent("a", { status: "working" }), agent("b"), agent("c", { top: "/w/other", status: "working" })]);
  assert.equal(found.length, 1);
  assert.deepEqual(found[0].addresses, ["a", "b"]);
  assert.deepEqual(found[0].files, ["a.js"]);
});

test("no collision when nothing changed, one agent, or the folders differ (worktrees)", () => {
  assert.deepEqual(collisions([agent("a", { status: "working", files: [] }), agent("b", { files: [] })]), []);
  assert.deepEqual(collisions([agent("a", { status: "working" }), agent("b", { top: "/w/app-wt" })]), []);
  assert.deepEqual(collisions([agent("a", { status: "working", top: "" }), agent("b", { top: "" })]), []);
  assert.equal(collisions([agent("a"), agent("b")])[0].active, false);
});

test("collisionNews fires when someone starts working, once until the changes are gone", () => {
  const quiet = collisions([agent("a"), agent("b")]);
  const busy = collisions([agent("a", { status: "working", files: ["a.js", "b.js"] }), agent("b")]);
  let r = collisionNews(new Set(), quiet);
  assert.equal(r.fresh.length, 0);
  r = collisionNews(r.seen, busy);
  assert.equal(r.fresh.length, 1);
  r = collisionNews(r.seen, quiet);
  assert.equal(collisionNews(r.seen, busy).fresh.length, 0);
  r = collisionNews(r.seen, []);
  assert.equal(collisionNews(r.seen, busy).fresh.length, 1);
});

test("collisionLine says who shares the folder", () => {
  const group = { top: "/w/app", addresses: ["a", "b", "c"], names: ["A", "B", "C"], files: ["x", "y"] };
  assert.equal(collisionLine(group, "a"), "Shares app with B, C");
});

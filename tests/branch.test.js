import test from "node:test";
import assert from "node:assert/strict";
import { onMainBranch, branchNews } from "../mods/flock/branch.js";

const r = (extra) => ({ address: "a", name: "Basil", top: "/w/app", branch: "main", files: ["x.js"], status: "working", ...extra });

test("an agent working with changes on main or master is flagged", () => {
  assert.deepEqual(onMainBranch([r()]).map((x) => x.address), ["a"]);
  assert.equal(onMainBranch([r({ branch: "master" })])[0].active, true);
  assert.equal(onMainBranch([r({ status: "idle" })])[0].active, false);
});

test("other branches, a clean checkout and a detached head are fine", () => {
  assert.deepEqual(onMainBranch([r({ branch: "feat/x" }), r({ files: [] }), r({ branch: "HEAD" }), r({ branch: "" }), r({ branch: "main-fix" })]), []);
});

test("a repo's own default branch counts too", () => {
  assert.equal(onMainBranch([r({ branch: "trunk", defaultBranch: "trunk" })]).length, 1);
});

test("branchNews fires when work starts there, once until it is gone", () => {
  let n = branchNews(new Set(), onMainBranch([r({ status: "idle" })]));
  assert.equal(n.fresh.length, 0);
  n = branchNews(n.seen, onMainBranch([r()]));
  assert.equal(n.fresh.length, 1);
  n = branchNews(n.seen, onMainBranch([r({ status: "idle" })]));
  assert.equal(branchNews(n.seen, onMainBranch([r()])).fresh.length, 0);
  n = branchNews(n.seen, []);
  assert.equal(branchNews(n.seen, onMainBranch([r()])).fresh.length, 1);
});

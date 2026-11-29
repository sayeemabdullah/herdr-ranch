import test from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_PROMPTS, PROMPT_CAP, loadPrompts, savePrompt, removePrompt, promptLabel, recipients, sentLine } from "../mods/flock/broadcast.js";

test("loadPrompts starts with the defaults and survives bad storage", () => {
  assert.deepEqual(loadPrompts(null), DEFAULT_PROMPTS);
  assert.deepEqual(loadPrompts("not json"), DEFAULT_PROMPTS);
  assert.deepEqual(loadPrompts('{"a":1}'), DEFAULT_PROMPTS);
  assert.deepEqual(loadPrompts('["a", 3, "  ", "b"]'), ["a", "b"]);
  assert.deepEqual(loadPrompts("[]"), []);
});

test("savePrompt trims, puts the newest first, never repeats and keeps a limit", () => {
  assert.deepEqual(savePrompt(["a", "b"], "  b  "), ["b", "a"]);
  assert.deepEqual(savePrompt(["a"], "   "), ["a"]);
  const full = Array.from({ length: PROMPT_CAP }, (_, i) => `p${i}`);
  assert.equal(savePrompt(full, "new").length, PROMPT_CAP);
  assert.deepEqual(removePrompt(["a", "b"], "a"), ["b"]);
});

test("promptLabel is one short line", () => {
  assert.equal(promptLabel("Run the tests"), "Run the tests");
  assert.equal(promptLabel("a very long prompt that goes on and on and on\nsecond"), "a very long prompt that goe…");
});

test("recipients never includes an agent that is waiting on you, gone or not picked", () => {
  const live = [{ address: "a", status: "idle" }, { address: "b", status: "blocked" }, { address: "c", status: "working" }, { address: "d", status: "done" }];
  assert.deepEqual(recipients(live, new Set(["a", "b", "c", "gone"])).map((a) => a.address), ["a", "c"]);
});

test("sentLine says who got it and who did not", () => {
  assert.equal(sentLine(["Basil", "Mo"], []), "Sent to Basil, Mo.");
  assert.equal(sentLine(["Basil"], ["Mo"]), "Sent to Basil. Not sent to Mo.");
  assert.equal(sentLine([], ["Mo"]), "Not sent to Mo.");
});

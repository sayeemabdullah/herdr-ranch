// "While you were away": what the agents did while the window was in the background. Pure helpers.
import { countsAsTask } from "./ranch.js";

export const AWAY_AFTER = 20 * 60000; // shorter absences get no recap
const KEEP = 100;

/** One look at the agents. `state` is the last look; events are finished tasks and agents that started needing you. */
export function watchStatuses(state, list, now) {
  const next = {};
  const events = [];
  for (const a of list) {
    const status = a.status === "done" ? "idle" : a.status;
    const before = state[a.address];
    next[a.address] = before?.status === status ? before : { status, at: now };
    if (!before || before.status === status) continue;
    const kind = status === "blocked" ? "needs" : before.status === "working" && status === "idle" && countsAsTask(now - before.at) ? "done" : null;
    if (kind) events.push({ at: now, kind, address: a.address, pane: a.pane, space: a.space_name ?? "" });
  }
  return { state: next, events };
}

export const keepEvents = (log, events) => [...log, ...events].slice(-KEEP);

/** Follows the window: `returned` is when you left, the moment you are back after a long enough absence. */
export function awayStep({ since }, active, now) {
  if (!active) return { since: since ?? now, returned: null };
  return { since: null, returned: since != null && now - since >= AWAY_AFTER ? since : null };
}

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** { line, events (newest first) } for what happened since `since`, or null when there is nothing to tell. */
export function summarize(log, since, waiting) {
  const events = log.filter((e) => e.at >= since).reverse();
  const n = (kind) => events.filter((e) => e.kind === kind).length;
  const parts = [
    n("done") && count(n("done"), "task done", "tasks done"),
    waiting && `${waiting} waiting for you`,
    n("warning") && count(n("warning"), "warning", "warnings"),
  ].filter(Boolean);
  return parts.length ? { line: parts.join(", "), events } : null;
}

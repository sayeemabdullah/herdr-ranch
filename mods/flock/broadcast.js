// Saved prompts and broadcast: send one message to the agents you pick. Pure helpers.

export const DEFAULT_PROMPTS = [
  "Run the tests and fix what fails.",
  "Commit your work on a branch and open a pull request.",
  "Pull the latest main and rebase on it.",
  "Summarise what you did and what is left.",
];
export const PROMPT_CAP = 12;
const LABEL = 28;

export function loadPrompts(raw) {
  try {
    const list = JSON.parse(raw);
    if (Array.isArray(list)) return list.filter((p) => typeof p === "string" && p.trim()).slice(0, PROMPT_CAP);
  } catch { /* fall through */ }
  return [...DEFAULT_PROMPTS];
}

export function savePrompt(list, text) {
  const t = String(text ?? "").trim();
  return t ? [t, ...list.filter((p) => p !== t)].slice(0, PROMPT_CAP) : list;
}

export const removePrompt = (list, text) => list.filter((p) => p !== text);

export function promptLabel(text) {
  const line = String(text).split("\n")[0];
  return line.length > LABEL ? `${line.slice(0, LABEL - 1)}…` : line;
}

/** Who a send reaches. An agent that needs you is left out: its question would take the text, and Enter, as the answer. */
export const recipients = (live, picked) => live.filter((a) => picked.has(a.address) && a.status !== "blocked");

export const sentLine = (sent, failed) => [sent.length && `Sent to ${sent.join(", ")}.`, failed.length && `Not sent to ${failed.join(", ")}.`].filter(Boolean).join(" ");

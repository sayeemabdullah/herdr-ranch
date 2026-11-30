// Wrong branch warning: an agent changing files directly on the main branch. Pure helpers.

const MAIN = new Set(["main", "master"]);

/** The repo entries with uncommitted changes on main, master or the repo's default branch; `active` while working. */
export const onMainBranch = (repos) => repos
  .filter((r) => r.files.length > 0 && (MAIN.has(r.branch) || (r.branch && r.branch === r.defaultBranch)))
  .map((r) => ({ ...r, active: r.status === "working" }));

const keyOf = (r) => `${r.address}|${r.top}|${r.branch}`;

/** Which to announce: an active one not announced yet. Forgotten once its changes or the branch are gone. */
export function branchNews(seen, found) {
  const fresh = found.filter((r) => r.active && !seen.has(keyOf(r)));
  return { fresh, seen: new Set(found.filter((r) => r.active || seen.has(keyOf(r))).map(keyOf)) };
}

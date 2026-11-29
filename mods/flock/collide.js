// Collision warnings: agents sharing one checkout that has uncommitted changes. Pure helpers.
// Git says which files changed in a folder, not which agent changed them, so the warning is about sharing.

/** The files in `git status --porcelain` output; a rename counts as its new name. */
export const changedFiles = (porcelain) => String(porcelain ?? "").split("\n")
  .filter((line) => line.length > 3)
  .map((line) => line.slice(3).split(" -> ").pop().replace(/^"|"$/g, ""));

/** Groups of two or more agents in one checkout (`top`) with changes; `active` when one of them is working. */
export function collisions(entries) {
  const byTop = new Map();
  for (const e of entries) if (e.top) byTop.set(e.top, [...(byTop.get(e.top) ?? []), e]);
  return [...byTop].filter(([, group]) => group.length > 1 && group[0].files.length > 0)
    .map(([top, group]) => ({
      top,
      addresses: group.map((e) => e.address),
      names: group.map((e) => e.name),
      files: group[0].files,
      active: group.some((e) => e.status === "working"),
    }));
}

const keyOf = (g) => `${g.top}|${[...g.addresses].sort().join(",")}`;

/** Which groups to announce: an active one not announced yet. It is forgotten once the group or its changes are gone. */
export function collisionNews(seen, groups) {
  const fresh = groups.filter((g) => g.active && !seen.has(keyOf(g)));
  return { fresh, seen: new Set(groups.filter((g) => g.active || seen.has(keyOf(g))).map(keyOf)) };
}

export const repoName = (top) => String(top).split("/").filter(Boolean).pop() ?? top;

/** The line on one agent's card. */
export const collisionLine = (group, address) => `Shares ${repoName(group.top)} with ${group.names.filter((_, i) => group.addresses[i] !== address).join(", ")}`;

// Secret watch: spots keys and passwords on an agent's screen or in what it is about to commit. Pure helpers.
// It never keeps or returns the secret, only its kind, where it is and a fingerprint to announce it once.

const KINDS = [
  ["private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----[A-Za-z0-9+/=\s]{0,64}/g],
  ["Anthropic key", /\bsk-ant-[A-Za-z0-9_-]{24,}/g],
  ["API key", /\bsk-(?!ant-)(?:proj-)?[A-Za-z0-9]{32,}/g],
  ["GitHub token", /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{36,})/g],
  ["AWS key", /\bAKIA[0-9A-Z]{16}\b/g],
  ["Google key", /\bAIza[0-9A-Za-z_-]{35}/g],
  ["Slack token", /\bxox[abeoprs]-[0-9]{8,}-[A-Za-z0-9-]{10,}/g],
  // A password that is not the word "password", a variable or a placeholder.
  ["password in a URL", /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]+:(?!(?:password|passwd|pass|secret|xxx+|\*+)@)[^\s/@${}<>]{4,}@/gi],
];

const fingerprint = (text) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
};

/** [{ kind, id }] for every different secret in the text. */
export function findSecrets(text) {
  const found = new Map();
  for (const [kind, re] of KINDS) {
    for (const match of String(text ?? "").matchAll(re)) {
      const id = fingerprint(match[0].trim());
      if (!found.has(id)) found.set(id, { kind, id });
    }
  }
  return [...found.values()];
}

/** [{ file, kind, id }] for the secrets on lines a diff adds. */
export function secretsInDiff(diff) {
  const added = new Map(); // file to the text it adds
  let file = null;
  for (const line of String(diff ?? "").split("\n")) {
    if (line.startsWith("+++ ")) file = line.slice(4).replace(/^b\//, "");
    else if (file && line.startsWith("+")) added.set(file, `${added.get(file) ?? ""}${line.slice(1)}\n`);
  }
  return [...added].flatMap(([name, text]) => findSecrets(text).map((f) => ({ file: name, ...f })));
}

const SECRET_NAME = /^(?:\.env(?:\..+)?|.+\.(?:pem|key|p12|pfx)|id_(?:rsa|ed25519)|\.netrc|\.pypirc|credentials(?:\.json)?|secrets\.(?:json|ya?ml|toml))$/i;
const TEMPLATE = /\.(?:example|sample|template|dist)$/i;

/** New files with a secret's name that git is not ignoring (untracked or newly added), so a commit would take them. */
export const secretFilesToCommit = (porcelain) => String(porcelain ?? "").split("\n")
  .filter((line) => /^(?:\?\?|A.) /.test(line))
  .map((line) => line.slice(3).replace(/^"|"$/g, ""))
  .filter((path) => { const name = path.split("/").pop(); return SECRET_NAME.test(name) && !TEMPLATE.test(name); });

const keyOf = (f) => `${f.where}|${f.kind}|${f.id}`;

/** Which findings to announce: each once, again only after it has gone and come back. */
export function secretNews(seen, findings) {
  return { fresh: findings.filter((f) => !seen.has(keyOf(f))), seen: new Set(findings.map(keyOf)) };
}

import test from "node:test";
import assert from "node:assert/strict";
import { findSecrets, secretsInDiff, secretFilesToCommit, secretNews } from "../mods/flock/secrets.js";

const GH = "ghp_AbCdEf0123456789AbCdEf0123456789abcd";

test("findSecrets names what it found and never returns the secret itself", () => {
  const found = findSecrets(`token ${GH}\nkey AKIAIOSFODNN7EXAMPLE\n-----BEGIN OPENSSH PRIVATE KEY-----\nurl postgres://u:p4ssw0rd@db/x`);
  assert.deepEqual(found.map((f) => f.kind), ["private key", "GitHub token", "AWS key", "password in a URL"]);
  assert.doesNotMatch(JSON.stringify(found), /AbCdEf|p4ssw0rd|IOSFODNN/);
  assert.equal(findSecrets(GH)[0].id, findSecrets(`x ${GH} y`)[0].id);
  assert.notEqual(findSecrets(GH)[0].id, findSecrets(GH.replace("abcd", "wxyz"))[0].id);
});

test("findSecrets ignores ordinary text, code and placeholders", () => {
  for (const line of ["const token = getToken();", "sk-your-key-here", "https://user@github.com/a/b", "postgres://user:password@localhost/db", "postgres://u:${DB_PASS}@db/x", "see task-1234567890-abcdefghij-klmnop"]) assert.deepEqual(findSecrets(line), [], line);
});

test("secretsInDiff looks only at added lines and says which file", () => {
  const diff = ["diff --git a/a.js b/a.js", "--- a/a.js", "+++ b/a.js", "@@ -1 +1 @@", `-old ${GH}`, "+ok", "diff --git a/b.js b/b.js", "--- /dev/null", "+++ b/b.js", `+const t = "${GH}";`].join("\n");
  assert.deepEqual(secretsInDiff(diff).map((f) => [f.file, f.kind]), [["b.js", "GitHub token"]]);
  assert.deepEqual(secretsInDiff(""), []);
});

test("secretFilesToCommit flags new secret files that git is not ignoring", () => {
  const status = ["?? .env", "A  deploy/server.pem", "?? .env.example", " M src/app.js", "?? api/.env.local", " D old.key", "?? notes.txt"].join("\n");
  assert.deepEqual(secretFilesToCommit(status), [".env", "deploy/server.pem", "api/.env.local"]);
});

test("secretNews fires once per secret, again only after it has gone", () => {
  const a = { where: "screen", kind: "AWS key", id: "1" };
  let r = secretNews(new Set(), [a]);
  assert.deepEqual(r.fresh, [a]);
  r = secretNews(r.seen, [a]);
  assert.deepEqual(r.fresh, []);
  r = secretNews(r.seen, []);
  assert.deepEqual(secretNews(r.seen, [a]).fresh, [a]);
});

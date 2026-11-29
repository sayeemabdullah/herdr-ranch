import test from "node:test";
import assert from "node:assert/strict";
import { MODELS, DEFAULT_MODEL, modelOf, screenTail, remembered, buildMemory, systemPrompt, buildPrompt, claudeArgs, parseReply, plainChat, splitChunks, typingMs, gitBlock, GIT_LOOKS, TONES, toneOf, DEFAULT_TONE, INSTRUCTIONS_CAP, redact, codeFolders, PATCH_LOOK, namedAgents, QUICK, STANDUP, todayLook } from "../mods/ranch-chat/chat.js";

test("an unknown model falls back to the default", () => {
  assert.equal(modelOf("nope").id, DEFAULT_MODEL);
  assert.equal(modelOf(MODELS[1].id).id, MODELS[1].id);
});

test("screenTail drops the prompt box and status line and keeps the end", () => {
  const screen = ["one", "two", "────────────", "❯", "auto mode on", "ctx 40%", "three"].join("\n");
  assert.equal(screenTail(screen, 2), "two\nthree");
  assert.match(screenTail("x".repeat(500), 5, 100), /^…x{100}$/);
});

test("remembered keeps every living agent except the switched-off ones", () => {
  const live = [{ address: "a" }, { address: "b" }, { address: "c" }];
  assert.deepEqual(remembered(live, ["b"]).map((a) => a.address), ["a", "c"]);
  assert.equal(remembered(live, undefined).length, 3);
  assert.equal(remembered([...live, { address: "new" }], ["b"]).length, 3);
});

test("buildMemory names each agent and handles an empty screen", () => {
  const text = buildMemory([{ name: "Basil", animal: "sheep", space: "docs", status: "working", screen: "fixing the build" }, { name: "Pickle", space: "api", status: "idle", screen: "" }]);
  assert.match(text, /## Basil \(sheep\) — docs · working\nScreen:\nfixing the build/);
  assert.match(text, /## Pickle — api · idle\nScreen:\n\(nothing on its screen yet\)/);
  assert.equal(buildMemory([]), "");
});

test("buildMemory stays under the cap for many agents", () => {
  const blocks = Array.from({ length: 10 }, (_, i) => ({ name: `A${i}`, space: "s", status: "idle", screen: Array.from({ length: 300 }, (_, n) => `line ${n} ${"y".repeat(60)}`).join("\n") }));
  assert.ok(buildMemory(blocks, 20000).length <= 20000 + 10 * 200);
});

test("systemPrompt says how many agents are remembered", () => {
  assert.match(systemPrompt("", 0), /No agents are in the memory/);
  assert.match(systemPrompt("## A", 1), /one coding agent[\s\S]*## A/);
  assert.match(systemPrompt("## A", 3), /3 coding agents/);
});

test("buildPrompt ends with the question, skips errors and trims the oldest first", () => {
  const history = [{ role: "user", text: "hi" }, { role: "parrot", text: "hello" }, { role: "owl", text: "boom", error: true }];
  assert.equal(buildPrompt(history, "plan?"), "User: hi\n\nRanch Chat: hello\n\nUser: plan?\n\nRanch Chat:");
  assert.equal(buildPrompt([], "x"), "User: x\n\nRanch Chat:");
  const long = [{ role: "user", text: "old ".repeat(100) }, { role: "parrot", text: "new" }];
  assert.doesNotMatch(buildPrompt(long, "q", 50), /old/);
});

test("buildMemory carries the folder, machine and git when known", () => {
  const text = buildMemory([{ name: "Basil", space: "docs", status: "idle", folder: "/home/a/docs", machine: "box", git: "## main", screen: "x" }]);
  assert.match(text, /Folder: \/home\/a\/docs \(on box; its files cannot be opened from here\)\nGit:\n## main\nScreen:\nx/);
});

test("gitBlock joins status, diff and log, and is empty outside a repo", () => {
  const ok = (stdout) => ({ code: 0, stdout });
  const text = gitBlock([ok("## main...origin/main\n M a.js"), ok(" a.js | 2 +-"), ok("abc123 2 hours ago Sam: fix")]);
  assert.match(text, /## main[\s\S]*Changed since the last commit:\na\.js \| 2 \+-[\s\S]*Recent commits:\nabc123/);
  assert.equal(gitBlock([{ code: 128, stdout: "" }, { code: 128, stdout: "" }, { code: 128, stdout: "" }]), "");
  assert.equal(GIT_LOOKS.length, 3);
});

test("systemPrompt asks for plain chat, and for code reading only when allowed", () => {
  assert.match(systemPrompt("", 1), /No markdown at all/);
  assert.match(systemPrompt("", 1, { code: true }), /read and search the code in those folders/);
  assert.doesNotMatch(systemPrompt("", 1, { code: true }), /run read-only git/);
  assert.doesNotMatch(systemPrompt("", 1), /read the code/);
});

test("the tone and the user's own instructions are in the system prompt", () => {
  assert.match(systemPrompt("", 1, { tone: "direct" }), /Tone: Be blunt/);
  assert.match(systemPrompt("", 1), new RegExp(`Tone: ${toneOf(DEFAULT_TONE).line.slice(0, 20)}`));
  assert.match(systemPrompt("", 1, { tone: "nope" }), /Tone: Sound like a relaxed teammate/);
  assert.equal(TONES.length, 5);
  const text = systemPrompt("## A", 1, { instructions: "  Always answer in Bengali.  " });
  assert.match(text, /standing instructions[\s\S]*\nAlways answer in Bengali\.\n/);
  assert.doesNotMatch(systemPrompt("", 1, { instructions: "   " }), /standing instructions/);
  assert.ok(systemPrompt("", 1, { instructions: "x".repeat(INSTRUCTIONS_CAP + 500) }).length < 6000);
});

test("plainChat removes markdown the way a chat message would not have it", () => {
  assert.equal(plainChat("**Bold** and `code` and __under__"), "Bold and code and under");
  assert.equal(plainChat("## Title\n* one\n* two"), "Title\n- one\n- two");
  assert.equal(plainChat("```js\nlet a = 1\n```"), "let a = 1");
  assert.equal(plainChat("2 * 3 * 4"), "2 * 3 * 4");
});

test("splitChunks makes one message per paragraph and splits long ones at sentences", () => {
  assert.deepEqual(splitChunks("One.\n\nTwo.\n\n\nThree."), ["One.", "Two.", "Three."]);
  const long = splitChunks(`${"First sentence here. ".repeat(10)}Last one.`, { max: 100 });
  assert.ok(long.length > 1 && long.every((c) => c.length <= 140));
  assert.equal(splitChunks("a\n\nb\n\nc\n\nd", { most: 2 }).length, 2);
  assert.deepEqual(splitChunks(""), [""]);
});

test("typingMs grows with the message and stays short", () => {
  assert.ok(typingMs("hi") < typingMs("x".repeat(100)));
  assert.equal(typingMs("x".repeat(5000)), 1700);
});

test("claudeArgs: no tools, no MCP servers and no settings-granted access without code", () => {
  const a = claudeArgs({ model: "claude-haiku-5-5", system: "S", prompt: "P" });
  assert.deepEqual(a.slice(0, 2), ["-p", "P"]);
  assert.equal(a[a.indexOf("--model") + 1], "claude-haiku-5-5");
  assert.equal(a[a.indexOf("--tools") + 1], "");
  assert.equal(a[a.indexOf("--append-system-prompt") + 1], "S");
  assert.ok(a.includes("--restricted") && a.includes("--strict-mcp-config"));
});

test("claudeArgs with code can only read and search: no shell, secrets denied", () => {
  const c = claudeArgs({ model: "x", system: "S", prompt: "P", code: true, dirs: ["/a", "/b"] });
  assert.equal(c[c.indexOf("--tools") + 1], "Read,Grep,Glob");
  assert.ok(!c.some((t) => /Bash|Write|Edit/.test(t)));
  assert.ok(c.includes("--restricted") && c.includes("--strict-mcp-config"));
  assert.ok(!c.includes("--allowed-tools")); // a bare "Read" rule would open every file on the computer
  for (const rule of ["Read(**/.env)", "Read(**/.env.*)", "Read(**/*.pem)", "Read(**/id_rsa*)"]) assert.ok(c.includes(rule), rule);
  assert.deepEqual(c.filter((_, i) => c[i - 1] === "--add-dir"), ["/a", "/b"]);
  assert.equal(c[c.indexOf("--permission-mode") + 1], "dontAsk");
});

test("codeFolders never opens the whole computer or a whole home folder", () => {
  const dirs = codeFolders(["/", "/Users", "/Users/sam", "/Users/sam/", "/home/sam", "/root", "relative", "", "/Users/sam/app", "/Users/sam/app", "/srv/api"]);
  assert.deepEqual(dirs, ["/Users/sam/app", "/srv/api"]);
});

test("redact hides keys, tokens and passwords", () => {
  const secrets = [
    "sk-ant-api03-AbCdEf0123456789AbCdEf0123456789",
    "ghp_AbCdEf0123456789AbCdEf0123456789abcd",
    "github_pat_11ABCDEFG0123456789_abcdefghijklmnop",
    "AKIAIOSFODNN7EXAMPLE",
    "xoxb-1234567890-abcdefghij",
    "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjMifQ.c2lnbmF0dXJlMTIz",
  ];
  for (const s of secrets) assert.doesNotMatch(redact(`see ${s} here`), new RegExp(s.slice(-12)), s);
  assert.equal(redact("DB_PASSWORD=hunter2hunter2"), "DB_PASSWORD=[hidden]");
  assert.equal(redact('"api_key": "abc123def456"'), '"api_key": "[hidden]"');
  assert.equal(redact("postgres://app:s3cretpw@db:5432/x"), "postgres://app:[hidden]@db:5432/x");
  assert.equal(redact("Authorization: Bearer abcdef0123456789xyz"), "Authorization: Bearer [hidden]");
  assert.equal(redact("a\n-----BEGIN RSA PRIVATE KEY-----\nMIIEabc\n-----END RSA PRIVATE KEY-----\nb"), "a\n[hidden]\nb");
  assert.doesNotMatch(redact("-----BEGIN PRIVATE KEY-----\nMIIEcut"), /MIIEcut/);
});

test("redact leaves ordinary code and chat alone", () => {
  for (const line of ["const token = getToken();", "password: string", "ctx.tokens = 12000", "the secret is to ship small", "https://github.com/a/b/pull/3"]) assert.equal(redact(line), line);
});

test("buildMemory hides secrets on screens and in git, even a key the screen cap would cut", () => {
  const key = "ghp_AbCdEf0123456789AbCdEf0123456789abcd";
  const text = buildMemory([{ name: "Basil", space: "s", status: "idle", git: `+TOKEN=${key}`, screen: `export TOKEN=${key}` }]);
  assert.doesNotMatch(text, /AbCdEf0123456789/);
});

test("PATCH_LOOK shows uncommitted code without secret files or outside diff programs", () => {
  assert.deepEqual(PATCH_LOOK.slice(0, 2), ["diff", "HEAD"]);
  assert.ok(PATCH_LOOK.includes("--no-ext-diff") && PATCH_LOOK.includes("--no-textconv"));
  assert.ok(PATCH_LOOK.includes(":(exclude,glob)**/.env") && PATCH_LOOK.includes(":(exclude,glob)**/.env.*") && PATCH_LOOK.includes(":(exclude,glob)**/*.pem"));
});

test("parseReply returns the text, or the last line of the failure", () => {
  assert.deepEqual(parseReply({ code: 0, stdout: " Plan A \n", stderr: "" }), { ok: true, text: "Plan A" });
  assert.equal(parseReply({ code: 1, stdout: "", stderr: "x\nPlease run /login" }).text, "Please run /login");
  assert.match(parseReply({ code: 127, stdout: "", stderr: "claude: command not found" }).text, /was not found/);
  assert.equal(parseReply({ code: 0, stdout: "  ", stderr: "" }).ok, false);
});

test("namedAgents picks the agents the question names, whole words only", () => {
  const names = ["Basil", "Pickle", "Mo", "C++"];
  assert.deepEqual(namedAgents("what is basil doing, and Pickle?", names), [0, 1]);
  assert.deepEqual(namedAgents("show me more", names), []);
  assert.deepEqual(namedAgents("who needs me?", names), []);
  assert.deepEqual(namedAgents("ask C++ about it", names), [3]);
});

test("buildMemory keeps agents that were not read to one line", () => {
  const text = buildMemory([{ name: "Basil", space: "s", status: "idle", screen: "x" }, { name: "Mo", space: "s", status: "working", brief: true, screen: "y" }]);
  assert.match(text, /## Mo — s · working\n\(not read for this question\)$/);
});

test("the one-tap questions", () => {
  assert.deepEqual(QUICK.map((q) => q.label), ["Who needs me?", "Any clashes?", "What next?", "Standup"]);
  assert.ok(QUICK.at(-1).standup && QUICK.at(-1).ask === STANDUP);
  assert.ok(QUICK.every((q) => q.ask.length > q.label.length));
});

test("standup reads today's own commits and asks for a note to paste", () => {
  assert.match(STANDUP, /standup/i);
  assert.deepEqual(todayLook("me@x.dev"), ["log", "--since=midnight", "--no-merges", "--pretty=format:%h %s", "--author=<me@x.dev>"]);
  assert.equal(todayLook("").length, 4);
  const prompt = systemPrompt("## A", 1, { standup: true });
  assert.match(prompt, /Done:[\s\S]*In progress:[\s\S]*Blocked:/);
  assert.doesNotMatch(prompt, /two to five short paragraphs/);
  assert.match(systemPrompt("## A", 1), /two to five short paragraphs/);
  assert.match(buildMemory([{ name: "B", space: "s", status: "idle", today: "abc fix", screen: "" }]), /Committed today:\nabc fix\nScreen:/);
  assert.doesNotMatch(buildMemory([{ name: "B", space: "s", status: "idle", today: "x ghp_AbCdEf0123456789AbCdEf0123456789abcd", screen: "" }]), /AbCdEf/);
});

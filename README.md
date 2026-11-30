<div align="center">

<img src="mods/meadows/emblems/barn.svg" width="64" alt="Herdr Ranch barn">

# Herdr Ranch

**Every coding agent is its own pixel animal on a ranch.**<br>
**A herdr layout with a skin, a ranch board and a few tools that help you work.**
<br>
<sub>Built on the structure of <a href="https://github.com/joaovitorwoliveira/herdr-middle-earth">herdr-middle-earth</a> (MIT).</sub>

<p><a href="https://github.com/sayeemabdullah/herdr-ranch/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/sayeemabdullah/herdr-ranch/ci.yml?branch=master&style=flat-square&label=CI"></a> <a href="https://herdr.dev"><img alt="herdr layout, herdr-app 0.1.16" src="https://img.shields.io/badge/herdr%20layout-0.1.16-222?style=flat-square"></a> <a href="https://nodejs.org"><img alt="Node 22 or newer, for the tests" src="https://img.shields.io/badge/node-%E2%89%A5%2022-339933?style=flat-square&logo=node.js&logoColor=white"></a> <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-0969da?style=flat-square"></a></p>

[Install](#install) · [Update](#update) · [What you get](#what-you-get) · [Servers and worktrees](#servers-and-worktrees) · [Developer helpers](#developer-helpers) · [Memory share](#memory-share) · [Ranch Chat](#ranch-chat) · [The cast](#the-cast) · [What it runs](#what-it-runs) · [Develop](#develop) · [Contributing](CONTRIBUTING.md)

<br>

<img src="preview.png" alt="Herdr Ranch: every coding agent is a tiny pixel animal. Six features including warnings before trouble, Ranch Chat, the window with spaces, the Reviewer section with Scout and the ranch board, and the twelve animals on a fence" width="900">

<br>

<sub>8 common animals, 3 rare ones (fox, owl, dragon) and Scout the sheepdog for the PR Reviewer. <a href="#the-cast">Meet the cast</a></sub>

<br>

**In motion**<br>
<sub>Steps, dots, naps, the alarm, confetti and the bell, on the real timings.</sub>

<img src="assets/demo.gif" alt="The Agents list in motion: a sheep stepping with bouncing dots, a rabbit with a needs-you badge, a cow with confetti, a fox napping, and the bell ringing" width="268"><br>
<sub>The Agents list in motion, drawn from the real sprites and timings (not a screen recording).</sub>

</div>

<br>

## What you get

<table>
<tr>
<td width="33%" valign="top">

### A cast, not a list
Each agent is its own pixel animal with a random name: 8 common, 3 rare, and a fixed sheepdog for the PR Reviewer. They step while they work, nap when they rest and wear a badge when they need you.

</td>
<td width="33%" valign="top">

### Clean terminal
The terminal stays plain: no background art, nothing on the right. CPU, RAM and disk sit in the status bar. Light and dark themes follow your system.

</td>
<td width="33%" valign="top">

### Tools for developers
Warnings before trouble: two agents in one folder, a key on screen, edits on `main`, context or quota running out, a stuck agent. What each task changed, spend, a recap of what you missed, and one message to several agents. Hand work from one agent to another. Dev servers and worktrees under your spaces. **Ranch Chat**: a parrot that knows what your agents are doing, reads their code, and writes your standup.

</td>
</tr>
</table>

### The animals live their day

| State | What you see |
|---|---|
| **Working** | the animal steps (two frames, every 800 ms) and three square dots bounce 1-2-3-2-1 beside its name |
| **Resting** | for 2 minutes it stands and bobs |
| **Napping** | after 2 minutes it lies down with its eyes closed and a floating Z |
| **Wake up!** | after 5 minutes it stands again and a pixel alarm clock rings beside its name |
| **Needs you** | a red badge on the animal; the card says "Needs you"; the bell rings |
| **Done** | a gold badge and confetti until you look at it; a ✓ tucks it into the barn until its next task |

Looking at an animal (focusing its pane) resets it to "Resting". Sub-agents show as baby animals beside their parent, three at most and then `+N`.

### The sidebar

- **Spaces** with arch-badge emblems (barn, silo, haystack, pond, windmill, orchard, fence). The sky follows your clock: dawn, day, dusk, night with a moon and stars. A star twinkles while an agent in that space is working.
- **Reviewer.** A space where [PR Reviewer](https://github.com/sayeemabdullah/herdr-PR-reviewer)'s PR Panel (or its watcher) is running moves out of the list into a section of its own under Spaces. The space's name doesn't matter, and a space that only has "PR Reviewer" in its name (say, where you write the plugin) stays a normal space: Scout the sheepdog, what it is doing (Reviewing, Needs you, Review done, Waiting for PRs), one click to the space. Claude reviews the pull requests you're asked to review there.

- **Quiet when you want it.** Each section's heading (Reviewer, Servers, Worktrees) has a chevron: click it to fold the section, and herdr remembers. Worktrees starts folded. The **···** button in the status bar at the bottom, just left of CPU, opens "Ranch settings", where you untick Reviewer, Servers, Worktrees, the Ranch board (the tree) or the version and update button to hide them for good (also the **Chat button**, the warnings and the away recap), tick **Two agents per row** for smaller cards side by side, and choose whether Chat opens in a side panel or a pop-up (**Chat in a side panel**). Hiding Reviewer puts Scout's space back in the Spaces list.

<p align="center"><img src="assets/ranch-settings.png" alt="The Ranch settings popup: ticked or unticked boxes for Reviewer, Servers, Worktrees, the Ranch board, the Chat button, the version and update button, collision warnings, secret watch, the wrong branch warning and the away recap, and boxes for two agents per row and for Chat in a side panel" width="280"><br><sub>The sidebar settings. Drawn from the real colours; the names are made up.</sub></p>

- **Ranch board.** Tasks done today, work time and spend, an apple tree that grows with your day (stages at 1, 4, 8, 13, 19 and 26 tasks, blossoms at 30, droops while someone has waited on you for over 5 minutes), and a gauge for the lowest 5-hour quota left.
- **Agent cards.** Every card is one size, the same as a server card. First line: the animal, its name (click to rename) and its state. Second line: the space, the model, the cost and the tab title, or, after a task, what it changed. An **HP** bar (context used, green then yellow then red) and an **SP** bar (5-hour quota left) are two thin lines along the bottom; hover a card for the numbers and the full title.
- **Two to a row.** Tick "Two agents per row" in Ranch settings for smaller cards side by side: the animal, its name, the space it is connected to (red while it needs you) and the HP and SP bars; hover a card for the model, the state and the pin.

<p align="center"><img src="assets/two-columns.png" alt="The Agents list in two columns: Basil working, then six resting animals, two to a row, each card with the animal, its name and the space it is connected to" width="280"><br><sub>The real sidebar with two agents per row.</sub></p>

- **Show one state, waiting first.** The sort button has Priority (needs you, then done, working, resting), Waiting longest first, and Grouped by space, plus a **Show** list: Everyone, Needs you, Working, Done or Resting. A chip in the header says what is filtered; click it to clear.
- **"N needs you" in the status bar** is a red button. Click it to jump to the next agent waiting for you, and again for the one after.
- **Scout while reviewing.** Its card in the Reviewer section lights up with a coloured edge and "Reviewing" while it works. Scout always wags its tail, whether it is waiting, reviewing, done or needs you.
- **Needs-you bell.** Rings with a red count in the Agents header. Click it for every waiting animal across all spaces, longest wait first; click a row to jump to that agent.
- **Find.** The magnifier filters animals by name, animal, space, program or state; Enter jumps to the first match.

### Servers and worktrees

<p align="center"><img src="assets/servers-worktrees.png" alt="The Servers and Worktrees sections: a running server with a pink pig and its port in gold, a stopped one with a frog, a red badge, the port in red and a Restart button, then a repo's worktrees as pixel trees with their pull request and CI status" width="300"><br><sub>Servers (one running, one stopped) and a repo's worktrees. Names and numbers are made up.</sub></p>

- **Servers.** Every dev server running in one of your spaces or worktrees (found with `lsof` on macOS and `ss` on Linux, local only) is a card under the spaces, with its own barnyard critter (a pig, cat, frog or hedgehog, one each, kept per port) that bobs while it runs: its port, its program, the space it belongs to and how long it has been up. Click a card to open `http://localhost:<port>` in your browser. The x asks "Stop?" and a second press within 4 seconds ends the process. If a server ends by itself you get a toast and its card stays for a minute with a Restart button, which runs the same command again in a new tab so you can see it. Nothing outside your projects is listed.
- **Which servers show.** Only ones running inside one of your spaces' folders or a worktree, so system services never appear. Servers in a container, behind a remote machine or started from a folder outside your spaces are not listed.
- **Port clash.** When an agent's screen says a port is already in use (`EADDRINUSE` and the like), you get a toast naming the program and process that holds it.

<p align="center"><img src="assets/toasts.png" alt="Two toasts: Cocoa says port 3000 is already in use and names the process holding it; api-server :3000 stopped, with a hint to restart it from the Servers list" width="400"><br><sub>The port clash toast and the server-stopped toast.</sub></p>

- **Worktrees.** A repo with more than one worktree gets a list with the ranch's pixel trees: a full tree for the main checkout, a young tree where a space is open on a branch, and a sapling ("+ open") where none is. It shows the main checkout, every open worktree and up to three more; "+ N more" opens the full list (28 checkouts is fine), where each row has a pixel x to delete it: press it, then press "Delete?" within 5 seconds. Deleting removes the folder and closes its space; the branch stays, and one with uncommitted changes says "Delete and lose changes?" first. **New** on a repo's heading asks for a branch name and makes a worktree with an agent in it. Click one to jump to its space, or to make a space in that folder. A branch with a pull request shows `#42` and its CI (✓ passing, ✕ failing, … running, merged, closed, draft; needs the `gh` command and a GitHub repo); click it to open the PR. The **+** on a repo's heading makes a worktree and starts Claude in it.

<p align="center"><img src="assets/worktree-dialog.png" alt="The Open worktree dialog: a pixel tree and title, a filter box, rows with a tree, the branch, its folder and a pixel x to delete, one row asking Delete?" width="460"><br><sub>The Open worktree list, with Delete on each row.</sub></p>

### Developer helpers

Everything here is on by default. Each warning and the recap has its own box in Ranch settings.

#### Warnings

A warning is a toast (click it to go to that agent). The first three also put a red line on the agent's card for as long as the problem lasts.

- **Collision warning.** When two or more agents on this computer share one checkout with uncommitted changes and one of them is working, you get a toast and their cards say "⚠ Shares app with Pickle". Git can't tell which agent changed what, so it warns about the sharing; agents in separate worktrees don't trigger it. Untick **Collision warnings** in Ranch settings to switch it off.
- **Secret watch.** A toast and a red card line when something shaped like a key appears on an agent's screen (private keys, Anthropic, GitHub, AWS, Google and Slack keys, passwords in URLs), or in uncommitted changes on this computer, or when a file such as `.env` is about to be committed because git isn't ignoring it. The secret itself is never shown or stored. It matches known patterns only, doesn't read the contents of new untracked files and doesn't look at commits already made, so it is a safety net, not a scanner. Untick **Secret watch** in Ranch settings to switch it off.
- **Wrong branch warning.** When an agent on this computer is working with uncommitted changes on `main`, `master` or the repo's default branch, you get a toast and its card says "⚠ Changing main directly". Untick **Wrong branch warning** in Ranch settings to switch it off.
- **Context, quota and stuck.** Once each, when an agent's context is 80% full, when the 5-hour quota is down to 10%, or when an agent has been working for 5 minutes with an unchanged screen ("looks stuck").
- **Port clash.** See [Servers and worktrees](#servers-and-worktrees).

#### Keeping up

- **While you were away.** Come back to the window after 20 minutes or more and a toast sums it up, for example "3 tasks done, 1 waiting for you, 1 warning". A **Recap** chip in the Agents header opens the list; click a row to jump to that agent. It only covers time herdr was running. Untick **Away recap** in Ranch settings to switch it off.
- **Saved prompts and broadcast.** The **⇉** button in the Agents header opens a window: pick a saved prompt or type a message, tick the agents, press **Send** and then **Confirm**. Enter is pressed for you. An agent that **needs you** can't be ticked, so your message is never taken as the answer to its question. Save your own prompts (up to 12) or remove them with ×.

#### Also

- **What a task changed.** When an agent finishes, its card and the "All done" toast show something like `✎ 3 files +120 −30`: the change in its git folder between the start and the end of the task. New untracked files aren't counted, a commit during the task clears the numbers, and remote machines are skipped.
- **Spend.** Each card shows its session cost; the board adds up today's. Click the amount on the board to start counting from zero. The cost is read only from the status-line row, so a dollar amount in the chat is never counted.
- **Toasts** like "Clover: baa! All done", with the animal's picture, and system banners when herdr is in the background.
- **Animal sounds.** When one of those toasts appears, the animal says its piece: a tiny chiptune baa, moo, quack, neigh, squeak, bawk, meh, hum, yip, hoo or roar, drawn in code by `tools/sounds.py` like the pictures. The ♪ button in the Agents header mutes them. herdr plays its own alert sound too; to hear only the animals, change or turn off herdr's under Settings → Alerts.

### Memory share

Hand what one agent has been doing to another, so the second one can pick it up without you retyping it.

<p align="center"><img src="assets/memory-share.png" alt="The Memory share window: Basil's portrait and title, the other agents to send to, a message line, the 20 / 40 / 80 / 160 / 300 lines switch with a custom box, and a gold-edged preview of exactly what will be sent" width="380"><br><sub>The Memory share window (names and text are made up).</sub></p>

1. Hover the animal's card and press **↗**.
2. Pick who gets it from the other agents (their animal, name, space and mood). If the other agent is working, a note says it reaches it as its next message.
3. Write a first line, or leave it empty for `Context from <name>, so you can pick this up:`.
4. Choose how much to include: 20, 40, 80, 160 or 300 lines of its screen, or type any number from 1 to 1000 in the custom box. At most 12,000 characters are sent, and the end of the screen is kept.
5. Read the preview. It is exactly the message, nothing more.
6. Press the gold **Send to** button, which names who it goes to. Esc or Cancel sends nothing.

What it shares is the agent's recent conversation: its screen history without the status line, prompt box and separators, pasted into the other agent as its next message (with `hc send`). It does not copy memory files, `CLAUDE.md` or skills.

> [!WARNING]
> The preview can contain anything that was on the screen, such as a path or a token. Read it before you press Send. Nothing is ever sent automatically, and one press sends once.

### Space emblems

Every space gets one of seven arch-badge emblems, the first one nobody else has. The sky changes with your clock (dawn 5-8, day 8-17, dusk 17-20, night), and a star twinkles in the corner while an agent in that space is working.

<table>
<tr><th></th><th>barn</th><th>silo</th><th>haystack</th><th>pond</th><th>windmill</th><th>orchard</th><th>fence</th></tr>
<tr><th>Dawn</th><td align="center"><img src="mods/meadows/emblems/barn-dawn.svg" width="48" alt="barn, dawn"></td><td align="center"><img src="mods/meadows/emblems/silo-dawn.svg" width="48" alt="silo, dawn"></td><td align="center"><img src="mods/meadows/emblems/haystack-dawn.svg" width="48" alt="haystack, dawn"></td><td align="center"><img src="mods/meadows/emblems/pond-dawn.svg" width="48" alt="pond, dawn"></td><td align="center"><img src="mods/meadows/emblems/windmill-dawn.svg" width="48" alt="windmill, dawn"></td><td align="center"><img src="mods/meadows/emblems/orchard-dawn.svg" width="48" alt="orchard, dawn"></td><td align="center"><img src="mods/meadows/emblems/fence-dawn.svg" width="48" alt="fence, dawn"></td></tr>
<tr><th>Day</th><td align="center"><img src="mods/meadows/emblems/barn.svg" width="48" alt="barn, day"></td><td align="center"><img src="mods/meadows/emblems/silo.svg" width="48" alt="silo, day"></td><td align="center"><img src="mods/meadows/emblems/haystack.svg" width="48" alt="haystack, day"></td><td align="center"><img src="mods/meadows/emblems/pond.svg" width="48" alt="pond, day"></td><td align="center"><img src="mods/meadows/emblems/windmill.svg" width="48" alt="windmill, day"></td><td align="center"><img src="mods/meadows/emblems/orchard.svg" width="48" alt="orchard, day"></td><td align="center"><img src="mods/meadows/emblems/fence.svg" width="48" alt="fence, day"></td></tr>
<tr><th>Dusk</th><td align="center"><img src="mods/meadows/emblems/barn-dusk.svg" width="48" alt="barn, dusk"></td><td align="center"><img src="mods/meadows/emblems/silo-dusk.svg" width="48" alt="silo, dusk"></td><td align="center"><img src="mods/meadows/emblems/haystack-dusk.svg" width="48" alt="haystack, dusk"></td><td align="center"><img src="mods/meadows/emblems/pond-dusk.svg" width="48" alt="pond, dusk"></td><td align="center"><img src="mods/meadows/emblems/windmill-dusk.svg" width="48" alt="windmill, dusk"></td><td align="center"><img src="mods/meadows/emblems/orchard-dusk.svg" width="48" alt="orchard, dusk"></td><td align="center"><img src="mods/meadows/emblems/fence-dusk.svg" width="48" alt="fence, dusk"></td></tr>
<tr><th>Night</th><td align="center"><img src="mods/meadows/emblems/barn-night.svg" width="48" alt="barn, night"></td><td align="center"><img src="mods/meadows/emblems/silo-night.svg" width="48" alt="silo, night"></td><td align="center"><img src="mods/meadows/emblems/haystack-night.svg" width="48" alt="haystack, night"></td><td align="center"><img src="mods/meadows/emblems/pond-night.svg" width="48" alt="pond, night"></td><td align="center"><img src="mods/meadows/emblems/windmill-night.svg" width="48" alt="windmill, night"></td><td align="center"><img src="mods/meadows/emblems/orchard-night.svg" width="48" alt="orchard, night"></td><td align="center"><img src="mods/meadows/emblems/fence-night.svg" width="48" alt="fence, night"></td></tr>
</table>

### Top bar, panes and footer

A **Herdr Ranch** sign whose barn follows the clock; gold-boxed pixel tabs; a **ranch strip** in the tab bar that rotates through who is working, tasks done today and Scout on watch (and, in red, whoever needs you); a pane header with the animal's name; a pixel fence over Settings and Add machine. Dialogs like *Close space?* use the same colours with a gold main button.

> [!NOTE]
> Some numbers need the agent's screen to show them. Context, quota and cost are read from a Claude Code-style status line (`ctx 5%`, `5h 32%`, `$0.01`). An agent whose screen doesn't show them just doesn't get that bar.

### Two themes

Both follow your system's light or dark mode, and the animals stay readable on each.

<table>
<tr>
<td align="center" width="50%"><img src="assets/preview-dusk.png" alt="Ranch Dusk, the dark plum theme" width="440"><br><b>Ranch Dusk</b><br><sub>plum, gold accents</sub></td>
<td align="center" width="50%"><img src="preview-light.png" alt="Ranch Meadow, the light sage theme" width="440"><br><b>Ranch Meadow</b><br><sub>light sage, green accents</sub></td>
</tr>
</table>

## Install

You need **herdr-app 0.1.16** (macOS tested; Linux and Windows follow the docs and are untested). Python is only needed to change the art, Node only for the tests.

```sh
git clone https://github.com/sayeemabdullah/herdr-ranch
cd herdr-ranch
./install.sh
```

The script copies the layout, two themes and seven mods into `~/.config/herdr-app` (anything it replaces goes to `backups/herdr-ranch-<time>/`), checks each mod with `herdr-app check`, and switches the window to **Herdr-Ranch**. `RANCH_NO_SWITCH=1 ./install.sh` installs without switching.

- `ctrl-shift-l` switches layouts, so your old one is one key away.
- Pick it in **Settings → Look → Layout** (it shows as *Herdr-Ranch*; herdr builds that name from the file name).
- Images load lazily: right after an install the first frame can show empty slots for a few seconds.
- Optional system banners on macOS: `brew install terminal-notifier`, then open its app once and allow notifications.

### Update

The right end of the status bar (bottom of the window) shows the installed version as quiet text, `Ranch v0.2.2`; click it to check for a release right now. When a newer release is out, it turns into a gold **Update to vX.Y.Z** button, left of CPU:

<p align="center"><img src="assets/update-button.png" alt="The status bar with the gold Update to v0.3.0 button with an up arrow, left of the CPU, RAM and Disk meters" width="720"></p>

Click it: it downloads that release and runs its installer in the background, on this computer, and a toast tells you when it is done (or why it could not). The check looks at GitHub's latest release a few seconds after start and then every 6 hours, and sends nothing about you. It needs the version file the installer writes (`herdr-ranch.version` in herdr's folder), so a copy installed before the button existed gets the button after its next manual update.

To update by hand, pull the repo and run the installer again:

```sh
cd herdr-ranch
git pull
./install.sh
```

- Read [CHANGELOG.md](CHANGELOG.md) first to see what changed.
- The installer is safe to re-run: it copies the new files over the old ones and moves whatever it replaces to `backups/herdr-ranch-<time>/`, so a mod you edited in `~/.config/herdr-app` is backed up, not merged. Copy your changes back from there if you want to keep them.
- It switches the window to Herdr-Ranch again; `RANCH_NO_SWITCH=1 ./install.sh` updates without switching.
- herdr reloads the mods by itself, so no restart is needed. The first frame can show empty picture slots for a few seconds.
- Your animals' names and colours, the board's counts and your settings are kept: they live in herdr's shared values and the mods' local storage, not in the installed files.

### Uninstall

Delete what the installer added (nothing else is touched), then pick another layout:

```sh
cd ~/.config/herdr-app
rm -rf layouts/Herdr-Ranch.* themes/ranch-*.json mods/flock mods/flock-status mods/flock-toast mods/meadows mods/ranch-chrome mods/ranch-pane mods/ranch-tabs mods/ranch-worktree mods/ranch-chat
```

## The cast

<table align="center">
  <tr>
    <td align="center"><img src="mods/flock/sprites/sheep.svg" width="72" alt="Sheep"><br><b>Sheep</b><br><sub>common</sub></td>
    <td align="center"><img src="mods/flock/sprites/goat.svg" width="72" alt="Goat"><br><b>Goat</b><br><sub>common</sub></td>
    <td align="center"><img src="mods/flock/sprites/rabbit.svg" width="72" alt="Rabbit"><br><b>Rabbit</b><br><sub>common</sub></td>
    <td align="center"><img src="mods/flock/sprites/chicken.svg" width="72" alt="Chicken"><br><b>Chicken</b><br><sub>common</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="mods/flock/sprites/cow.svg" width="72" alt="Cow"><br><b>Cow</b><br><sub>common</sub></td>
    <td align="center"><img src="mods/flock/sprites/horse.svg" width="72" alt="Horse"><br><b>Horse</b><br><sub>common</sub></td>
    <td align="center"><img src="mods/flock/sprites/duck.svg" width="72" alt="Duck"><br><b>Duck</b><br><sub>common</sub></td>
    <td align="center"><img src="mods/flock/sprites/llama.svg" width="72" alt="Llama"><br><b>Llama</b><br><sub>common</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="mods/flock/sprites/fox.svg" width="72" alt="Fox"><br><b>Fox</b><br><sub>rare · 6%</sub></td>
    <td align="center"><img src="mods/flock/sprites/owl.svg" width="72" alt="Owl"><br><b>Owl</b><br><sub>rare · 3%</sub></td>
    <td align="center"><img src="mods/flock/sprites/dragon.svg" width="72" alt="Dragon"><br><b>Dragon</b><br><sub>rare · 1%</sub></td>
    <td align="center"><img src="mods/flock/sprites/sheepdog.svg" width="72" alt="Scout"><br><b>Scout</b><br><sub>the PR Reviewer</sub></td>
  </tr>
</table>

A new agent gets one of the 8 common animals nobody is using; when all 8 are taken it takes one of the least used, in alternate colours. About 1 agent in 10 is a rare animal instead (fox 6%, owl 3%, dragon 1% of all agents). Rares never use up a common slot, and Scout is never given to an agent. The green parrot with the red crest belongs to Ranch Chat alone; no agent is ever a parrot. The animal, its name and its colour are kept per terminal, so they survive restarts.

## Ranch Chat

<p align="center"><img src="assets/ranch-chat.png" alt="Ranch Chat as the right side panel: a small parrot header with a Sonnet 5.5 button, a line saying it knows 3 of 3 agents and reads code, a question about where the export splits chunks, and the parrot answering in three short plain messages with a typing indicator" width="300"><br><sub>Ranch Chat in the side panel. The names and the answer are made up.</sub></p>

Click the parrot **Chat** button in the top bar, just before the **+**, to plan with a parrot that already knows what your agents are doing, and can look at their git and code. If you used 0.6.0 to 0.7.0, update: 0.8.0 closes a hole that let **Reads code** run commands (see [CHANGELOG.md](CHANGELOG.md)).

- **A side panel you can close, open and resize.** By default Chat opens in the right-hand panel, the one Files and Changes use: click **Chat** again to close it, and drag the divider to make it wider or narrower. Files, Changes and Chat share the panel, so you switch between them with their buttons.
- **Or a pop-up window.** In Ranch settings (the `···` button), untick **Chat in a side panel** and Chat opens as a window instead.

- **It talks like a person.** Plain chat, no formatting marks: short messages that arrive one after another with a "typing…" pause, and the view follows the newest message, which fades in and rises into place.
- **It knows your living agents, automatically.** Every message reads each running agent's recent screen (the last 80 conversation lines), its space and folder, and its git: the branch, what changed and the last commits. A new agent joins by itself. Click **Knows 6 of 8 agents** to tick or untick the animals, so you can talk about one, a few or all (**All** and **None** switch everyone).
- **Quicker to use.** One tap asks **Who needs me?**, **Any clashes?**, **What next?** or **Standup**. Name an agent ("what is Basil doing?") and only that one is read, which is faster. **Send** turns into **Stop** while you wait: it drops the answer, or shows the rest of a reply at once. Each reply has **Copy**, and a failed one has **Try again**.
- **Daily standup.** **Standup** writes today's note (Done, In progress, Blocked) from your own commits since midnight and what your agents show, as one message to **Copy**. It only covers the folders of agents that are still running.
- **It can read your code.** With **Reads code** on (the default), it can open files and search the code of agents on this computer, so it answers from what the code really says and names the file. It has no shell: Ranch Chat itself collects each folder's git state, last commits and uncommitted changes and sends them along. For an agent on another machine it sees the screen and that git summary, but cannot open its files. Switch **Reads code** off and it cannot open any file.
- **Set the tone and your own instructions.** Click **Style** to pick how it talks (Casual, Friendly, Direct, Formal or Playful) and to write standing instructions, for example "answer in short sentences, always name the file, reply in Bengali". They are saved and used in every message. The parrot still never uses markdown and never changes anything, whatever the instructions say.
- **Close it** with the **×** at the top right of the panel (or the Chat button again).
- **Pick the model for the chat:** the small button at the top right (Fable 5.2, Opus 5.5, Sonnet 5.5 (the default) or Haiku 5.5). It is remembered.
- **Ask anything for planning:** what everyone is working on, which agents might clash, what to do next, how to split a task. The chat is kept between openings; **Clear** empties it.
- **It only reads and talks.** Its only tools are reading and searching files inside your agents' folders (never your whole home folder), so it cannot change files, run commands or message your agents. Files that usually hold secrets (`.env`, `*.pem`, `*.key`, SSH keys and the like) are blocked, and text that looks like a key, token or password is hidden before anything is sent. That is a safety net, not a guarantee. It needs a recent Claude Code (one with `--restricted`; tested with 2.1.332). Use Memory share to pass something to an agent.
- It needs the `claude` command (Claude Code) signed in on this computer, and each message is one `claude` call on your account. Hide the button in Ranch settings (**Chat button**).

> [!WARNING]
> Pressing Send sends the selected agents' recent screens and git to Claude, and with **Reads code** on it can read files in their folders, as any Claude Code session would. Untick an agent, or switch **Reads code** off, when something there is not for Claude.

## What it runs

These mods are trusted code. Before you install, know that:

- `flock` sends text to agents only when you press **Send** in Memory share, or **Send** and **Confirm** in Saved prompts (`hc send`).
- `flock` reads each agent's screen with `hc read` (model, context, quota, cost, whether it looks stuck, anything shaped like a key) every 15 seconds, and runs read-only git in each agent's folder on this computer (`diff --shortstat`; every 30 seconds `rev-parse`, `status`, `symbolic-ref` and, when something changed, `diff`). It posts warning toasts and keeps a short log for the recap on this computer.
- `meadows` runs `git` (`rev-parse`, `symbolic-ref`, `rev-list`) in each space's folder and watches that repo for changes, to show the branch, and runs `hc machine ls`. This is the same as herdr's own spaces list.
- `ranch-chat` runs `hc read` and read-only `git` (status, diff, log, and your `user.email` for the standup) (here, or through `hc exec --on` for a machine) in the folders of the agents you left ticked, and then `claude -p --restricted` with only file reading and searching (no tools at all with **Reads code** off), only when you press **Send** in Ranch Chat. That sends what it reads to Claude.
- `flock-status` runs `ps`, `vm_stat`, `sysctl` and `df` (and `nproc` and `cat /proc/meminfo` on Linux) every 5 seconds for the meters.
- `flock-toast` runs `terminal-notifier` or `osascript` (macOS) or `notify-send` (Linux) for system banners when the window is in the background, and plays the animal's sound with herdr's own `playSound`.
- `ranch-chrome`, `ranch-tabs` and `ranch-pane` only draw: they read herdr's lists and the values the others publish.
- `flock-status` also asks GitHub for the latest release with `curl` (every few hours), and runs the installer only when you press **Update**.
- **The network is used by the update check, the Update button and Ranch Chat, and nothing else.**

`herdr-app check` prints "mod called hc" for `flock`: that is expected.

## Develop

Every picture is drawn in code in `tools/sprites.py` (24x24 animals, 20x20 emblems with four skies, small icons): edit the drawing functions, never the SVGs, then regenerate:

```sh
python3 tools/sprites.py            # pictures
python3 tools/sounds.py             # the animal sounds (standard library only)
python3 tools/banners.py            # system-banner PNGs; needs Pillow
python3 tools/demo_gif.py           # the README's demo GIF; needs Pillow
node --test                         # casting, vitals, stats, warnings, board, memory share, broadcast, recap, agent list, chat
python3 -m unittest discover -s tools
```

| Folder | What |
|---|---|
| `layouts/` | `Herdr-Ranch.json` and its preview |
| `themes/` | `ranch-dusk.json`, `ranch-meadow.json` |
| `mods/flock` | the agent cards, board, bell, find, warnings, recap, saved prompts, memory share, sounds' mute button (clone of herdr's `agents`) |
| `mods/meadows` | spaces, the Reviewer, Servers and Worktrees sections (clone of `spaces`) |
| `mods/flock-status`, `flock-toast` | status bar (with the Update button) and toasts |
| `mods/ranch-chrome`, `ranch-tabs`, `ranch-pane` | sign and footer, tab bar with the ranch strip and the Chat and Files buttons, pane header |
| `mods/ranch-chat` | Ranch Chat: the side-panel chat with a parrot that knows your living agents, their git and code (`claude -p`, can only read files) |
| `mods/ranch-worktree` | the New and Open worktree dialog, in the ranch style, with Delete (a copy of herdr's `worktree`) |
| `tools/` | the pictures, the sounds and the demo GIF, with their tests |
| `assets/` | `demo.gif`, `memory-share.png`, `servers-worktrees.png`, `ranch-settings.png`, `ranch-chat.png`, `two-columns.png`, `worktree-dialog.png`, `toasts.png`, `update-toasts.png`, `update-button.png`, `preview-dusk.png` |
| `VERSION` | the release number the Update button compares with |

[RECIPE.md](RECIPE.md) is the full brief the layout can be rebuilt from (the format herdr.dev's gallery uses). See [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request: changes go through PRs with Conventional Commit titles, never straight to `master`.

## Credits

- Built on the structure of [herdr-middle-earth](https://github.com/joaovitorwoliveira/herdr-middle-earth) by joaovitorwoliveira (MIT): the layout structure and the mods `flock`, `flock-toast`, `flock-status` and `meadows` are adapted from its mods, which are clones of herdr's own. Its copyright notice is in [NOTICE.md](NOTICE.md).
- Ideas from [Pixel HQ](https://github.com/bnhan2710/pixel-hq) by bnhan2710: pets that nap and get an alarm, the needs-you bell, the ranch board and tree, find, and tucking finished work away. All art and code here are new.
- The Reviewer section is made for [PR Reviewer for herdr](https://github.com/sayeemabdullah/herdr-PR-reviewer).
- [herdr](https://herdr.dev) itself.

## License

[MIT](LICENSE). The part adapted from herdr-middle-earth keeps its own copyright notice in [NOTICE.md](NOTICE.md).

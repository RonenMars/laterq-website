<!--
Page brief
Purpose: explain what laterq is, how a job moves through it, and what it will and will not run.
Reader: a developer who uses Claude Code on a Mac and wants work to run at a set time without a live session.
Action: open the GitHub repo and read the scripts.
-->

# laterq

## Hero

**Headline:** Run Claude Code jobs on your Mac at a set time.

**Subhead:** laterq is a launchd queue. You queue a job, a runner picks it up when it is due, and it runs without a live session. An optional MCP door lets a remote Claude queue jobs through Cloudflare Access.

**Call to action:** [Read the code on GitHub](https://github.com/RonenMars/laterq)

MIT licensed.

---

## What it does

Scheduling prompts into a running Claude Code, Codex or Cursor session is fragile.
In-session cron dies with the session.
Cloud routines cannot see your local worktrees or Chrome.
Sending keystrokes to a terminal races with typing and permission prompts.

laterq uses a plain job queue owned by the OS instead.
A launchd agent wakes every 60 seconds and runs the jobs that are due.
A job whose time passed while the Mac slept runs when it wakes.

Any agent that can run a shell command can add a job: Claude Code, Codex, Cursor or you.
Claude Code is the only thing that runs a prompt.

---

## How it works

**Schedule → queue → dispatch.**

### Schedule

`later` is the only way in.
It queues, lists, moves and cancels jobs.

```bash
later --at 21:15 --cwd <worktree> --from codex "review the branch and write findings to review.md"
```

`--at` takes a time or a date and time.
A time that has already passed today means tomorrow.
`--depends-on <job>` makes a job wait for another job to finish.

### Queue

Each job is one shell script in a queue folder, named after its due time.
`later` writes it to `pending/`, or to `inbox/` if it needs your approval first.
`later list` prints the queue as JSON lines and never shows prompt text.
`later move` gives a queued job a new time and keeps its dependents pointed at it.
`later cancel` takes a job off the queue, and `--chain` takes its dependents with it.

### Dispatch

The runner claims a due job with an atomic move, runs it, and files it under `done/` or `failed/`.
Output goes to a log file per job.
A failure raises a macOS notification.

Jobs for different repos run at the same time.
Jobs for the same repo run one at a time, in order.
At most 3 run at once by default.
If a job's process dies in a crash or reboot, the next tick files it as failed, so one crash cannot block a repo.

Every step appends one line to an activity log.
A report job can email you a summary of finished jobs twice a day.

---

## Job types

### Prompt jobs

A prompt that Claude Code runs headless in one of your git worktrees.
It can read, edit and write files in that worktree, and run `git status`, `diff`, `log`, `add` and `commit`.
Nothing else.

Each prompt job runs with a fixed limit set:

- User and project settings are not loaded, so your own allow rules cannot widen the run.
- No MCP servers.
- File tools are allowed only inside the worktree.
- Every shell command runs in a sandbox, with the network off (only the local ssh-agent socket is reachable, for signed commits) and your home folder unreadable except the worktree and git's config.
- Anything not on the allowlist is denied, not prompted.
- A budget cap in dollars ends the run. The default is $2 and the maximum is $5.

A repo's own git hooks still run, inside the sandbox.
Queue a prompt job only in a repo whose hooks you trust.

### Kinds: web-test and web-accounts

A kind is a prompt that gets a fixed set of Chrome tools instead of a worktree.
It has no file tools and no shell.

- **web-test** works in one named Chrome browser, on the hosts you list. The example policy lists `localhost` and `127.0.0.1`.
- **web-accounts** works the same way in a separate Chrome profile that is signed in only to the sites you choose. It ships with no hosts, so it is off until you list some. Every web-accounts job waits for your approval.

A gate checks every tool call.
The job must select its own browser before it can do anything else.
It cannot pick another browser, and `navigate` opens only the listed hosts.
A job never types a password: a sign-in page, a CAPTCHA or a JavaScript dialog stops it.

### merge-pr

Merges one pull request, as a script, not a prompt.
It checks the PR is open, not a draft and not from a fork.
It rebases a branch that is behind, waits for CI, squash-merges, and then checks CI on the base branch.
It never resolves conflicts, retries CI or reverts a merge.
Any check that fails stops the job.

### push-prs

Pushes unpushed branches from the worktrees you name and opens their pull requests.
It needs an explicit scope, so a queued job cannot sweep every branch.
It skips main, stacked branches, and branches whose PR is already merged or closed.
It never merges or deploys.

### deploy

Runs one command that your policy file names, in the folder it names.
A deploy is never a prompt and never a model.
The queued job holds a copy of the exact command, so editing the policy later does not change it.
Every deploy waits for your approval.

### Push hours

push-prs, merge-pr and deploy can hold work on public repos during set hours.
Private repos, and any repo you list under `push_anytime` in the policy file, are not held.
The hours are written in the scripts; change them there to fit your own schedule.

---

## The inbox approval step

A job can wait in `inbox/` instead of running when it is due.
You review it with the `/inbox` skill in Claude Code, which shows the job in full and approves or rejects it.
An approved job moves to the queue. A rejected one is set aside.

Why it exists: `--from` is a label, not a login.
Any agent that can run a shell can queue a job, including one that has been prompt-injected.
The limits on a prompt job bound what it can do. They do not stop it being queued.
The inbox puts a person between "queued" and "run" for the jobs that matter.

These always wait in the inbox:

- Every deploy.
- Every job of a kind whose policy entry says `review: true`, such as web-accounts.
- Every job a remote caller queues, unless that caller's policy entry says `review: false`.
- Any job queued with `--review`.

---

## The MCP door

The door lets a remote Claude queue jobs on your Mac.
It is an MCP server over HTTP, behind Cloudflare Access.

`later` stays the only producer.
The door only writes request files.
A separate intake step on the Mac checks each request again and turns it into a `later` call.

What protects it:

- **Cloudflare Access** refuses a request without a valid service token or a signed-in session before it reaches the Mac.
- **The door** checks the Access token's signature, issuer, audience and expiry, and refuses anyone the policy file does not name.
- **The container** has no shell, a read-only root and no capabilities, and listens only on `127.0.0.1`. It sees one folder of requests and answers. It does not see the queue, the policy or any credentials.
- **Intake** verifies the token again and maps the caller to one entry in the policy file. That entry says which job types the caller may queue and how much it may spend.

The door offers five tools: `queue_job`, `list_jobs`, `show_job`, `move_job` and `cancel_job`.
It does not queue deploys.

Claude Code can connect with a service token.
claude.ai can connect as a custom connector, signing in through Access.

To shut the door, stop its container or revoke the token in Cloudflare.

---

[Read the code on GitHub](https://github.com/RonenMars/laterq)

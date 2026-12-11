<!--
Page brief
Purpose: get laterq installed and running on one Mac, with the steps the repo itself gives.
Reader: a developer who has read the home page and decided to try it.
Action: read the scripts, run the installer, edit the policy file.
-->

# Install

laterq runs on macOS under launchd.
Read the scripts before you install. They were written for one machine and one owner (see the FAQ).

## Before you start

You need:

- A Mac.
- Claude Code, at `~/.local/bin/claude`. Queued prompt jobs call it by that path and do not fall back to another copy.
- `jq`, which `later` uses to read the policy file.
- The GitHub CLI, `gh`, for push-prs, merge-pr and deploy.
- Docker, only if you run the MCP door.
- A Cloudflare Access app and tunnel, only if you run the MCP door. laterq does not set these up.

## 1. Get the code

```bash
git clone https://github.com/RonenMars/laterq.git
cd laterq
```

## 2. Run the installer

```bash
scripts/install.sh
```

It does three things:

1. Copies the example policy to `~/.config/laterq/policy.json`, if you do not have one yet.
2. Writes three LaunchAgents to `~/Library/LaunchAgents`, with the path of your checkout filled in.
3. Loads them.

The three agents are the runner (every 60 seconds), intake for the MCP door (when a request lands, and every 60 seconds), and the report.

Re-run the installer after you move the checkout.

## 3. Edit the policy file

Open `~/.config/laterq/policy.json`. It holds:

- `kinds`: the browser, hosts and Chrome tools for web-test and web-accounts. The example holds a placeholder browser id: replace it with your own browser's id, or empty it to turn the kind off. web-accounts stays off until you list its hosts.
- `tokens`: the remote callers, what each may queue, its budget cap, and whether its jobs wait for review.
- `access`: your Cloudflare Access team domain and app audience, for the MCP door.
- `push_anytime`: repos that are never held by push hours.
- `deploys`: the named deploy commands, each with a folder and a command.

## 4. Queue a first job

Prompt jobs run in a worktree under `~/dev/worktrees`.
Open `claude` in that worktree once, so it is trusted and git commands can run.

```bash
bin/later --cwd ~/dev/worktrees/<repo>/<slug> --from me "<prompt>"
bin/later list
```

`later` prints the job's path.
Results land in `done/` or `failed/` under `~/.agent-queue/`, with a log for each job.

## 5. Optional: start the MCP door

```bash
bin/agent-queue-door up
```

This runs the door in a locked-down container on `127.0.0.1:8795`.
Point your Cloudflare tunnel at it.
Run `up` again after you change the tokens in the policy file.
`bin/agent-queue-door down` removes it.

## Run the tests

```bash
for t in scripts/test-*.sh; do bash "$t"; done
```

Full reference: `docs/tools/agent-queue.md` in the repo.

[Open the repo on GitHub](https://github.com/RonenMars/laterq)

<!--
Page brief
Purpose: state laterq's limits plainly, so nobody installs it expecting more than it does.
Reader: a developer deciding whether laterq fits their setup, or one who hit a wall after installing.
Action: read the scripts and change the owner-specific parts before relying on it.
-->

# FAQ

## Does it run on Linux or Windows?

No.
laterq is built on launchd, which is macOS only.
Notifications use macOS notifications, and the installer writes to `~/Library/LaunchAgents`.

## Can a team share one queue?

It was not built for that.
laterq was built for one machine and one owner.
Remote callers are named in the policy file and limited there, but the queue, the inbox and the approvals belong to one person on one Mac.

## Can I use it as is?

Read the scripts first. Some parts carry the original owner's setup:

- **Push hours.** push-prs, merge-pr and deploy hold public repos during fixed hours that are written in the scripts. Change them to your own, or list repos under `push_anytime` in the policy file.
- **The merge author check.** merge-pr refuses a pull request whose author is not one GitHub login, which is written in the script. Change it to yours.
- **The ssh-agent script.** Before a push, the scripts source a helper from the owner's dotfiles if it exists. Point `AQ_SSH_INIT` at your own script, or set it empty.
- **Git config.** A prompt job's sandbox may read one folder of the owner's git config includes. If yours live elsewhere, add your folder in `bin/later`.
- **Commit hooks.** Prompt jobs run two commit-check hooks from `~/.claude/scripts/`. Those scripts are not in this repo.
- **The `/inbox` and `later` skills.** The docs describe a `/inbox` skill for approvals and a `later` skill that teaches agents the command. Neither is in this repo.
- **Worktree root.** Prompt jobs run only in folders under `~/dev/worktrees`.

## Is it safe to let other agents queue jobs?

Any agent that can run a shell can queue a job.
`--from` is a label, not a login.
A prompt job is limited to its worktree, a sandbox, a short tool list and a budget cap, but it can still edit and commit there.
Use `--review` or a kind with `review: true` for anything you want to read before it runs.

## Can a prompt job push, merge or deploy?

No.
A prompt job can run only `git status`, `diff`, `log`, `add` and `commit`.
Pushing, merging and deploying are separate scripts that you queue on their own.

## What does a web job see?

A web job can only open the hosts its kind lists, but only `navigate` is checked.
A link click or a redirect can still leave those hosts.
The job can list every connected browser, since it has to find its own.
Its browser choice is shared with your interactive Claude Code sessions, so the next session that uses Chrome may drive the job's browser until it selects its own again.
Chrome must be running, with the kind's profile open and its Claude extension signed in.

## What happens if my repo's hooks need the network?

The commit fails.
A prompt job's hooks run in the sandbox, with the network off and most of your home folder unreadable.
The job log shows the hook's error.

## What happens if a job needs me mid-run?

It fails or stalls.
Queued jobs run unattended.

## Does it retry failed jobs?

No.
A failed job lands in `failed/` with a notification.
Queue it again if you want another try.

## Is the MCP door required?

No.
The queue works without it.
The door needs Docker and a Cloudflare Access app and tunnel that you set up yourself.

## What is the licence?

MIT.

[Read the code on GitHub](https://github.com/RonenMars/laterq)

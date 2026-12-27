# UIUX Flow 3.0.1

UIUX Flow is a Codex plugin for planning, auditing and building frontend interfaces. Its skill is named `frontend-ui-to-code`. It can inspect your project, propose a responsive layout, document decisions in DESIGN.md and implement an approved design using your existing components.

## Before you start

- Use a signed-in Codex CLI with permission to install plugins. Follow the [Codex setup guide](https://developers.openai.com/codex/quickstart/) if needed. Managed workspaces may restrict plugin sources.
- For GitHub installation, have Git and network access to GitHub. Alternatively, use an extracted release folder.
- Check your CLI in a terminal with `codex --version`, `codex plugin add --help` and `codex plugin marketplace add --help`. These commands were checked with codex-cli 0.144.6. If a command is missing, update Codex or check with your workspace administrator.
- The instructions need no project npm install. Node.js is optional for maintainer checks. Building or testing your own app may require its usual dependencies and write access.

## 1. Choose one installation method

Run `codex plugin marketplace list` first. If uiux-flow already appears, check its source. If it points to the desired release, skip registration and continue to step 2. If it points elsewhere, resolve that conflict before proceeding. Registering another source under the same name could select the wrong copy.

### From GitHub

Register the public v3.0.1 release.

~~~sh
codex plugin marketplace add dasarisreenivas/uiux-flow --ref v3.0.1
~~~

### From a local release folder

Extract the complete archive if necessary. Keep the hidden .agents and .codex-plugin directories. In a terminal, change to the folder containing this README, .agents and plugins. Keep that folder in place after registration.

~~~sh
codex plugin marketplace add .
~~~

## 2. Install and confirm

Run these commands in the same terminal for either method.

~~~sh
codex plugin add uiux-flow@uiux-flow
codex plugin list
~~~

Look for `uiux-flow@uiux-flow`, version `3.0.1`, installed and enabled. Check the source path. In an interactive Codex CLI session, open `/plugins`, select the UIUX Flow marketplace and inspect the plugin. If disabled, highlight the installed plugin and press Space to enable it.

This configures the local Codex environment. Repeat setup on another machine if needed. Account-wide synchronization is unverified.

## 3. Select the skill in your project

1. Open a terminal in the frontend project you want to work on and start a new session with `codex`.
2. In Codex CLI or the IDE extension, type `$` and select `frontend-ui-to-code` from UIUX Flow. You can also open `/skills` to find it. In a ChatGPT interface where the plugin is available, type `@` and select UIUX Flow or its skill. Local CLI installation does not guarantee availability in that interface.
3. Add a request after the selection. Name the screen, audience, constraints and whether you want an audit, a design or an implementation.
4. For a new design, review DESIGN.md and request revisions or explicitly approve the scope before implementation. For an audit, expect findings in chat without file edits.

## Practical examples

Try these prompts after selecting the skill. Replace the screen and file names with ones from your project.

- **Read-only audit** — “Audit checkout on mobile. Check keyboard navigation, validation errors and duplicate submissions. Rank the issues and explain how to reproduce each. Do not edit files.”
- **Design first** — “Design a booking dashboard for receptionists. Show today's appointments, cancellations and empty states. Reuse our components. Write DESIGN.md and wait for approval.”
- **Build after review** — “I approve the dashboard in DESIGN.md. Implement only the appointments view. Test narrow and wide layouts and tell me which checks you ran.”
- **Improve an interaction** — “Propose a save confirmation for the settings form. Preserve the layout, include failure feedback and respect reduced motion. Wait for approval before editing.”

## Troubleshooting and verification

If the plugin is missing, check `codex plugin marketplace list`, then `codex plugin list`. Check the selected workspace, enabled state and source. Restart Codex and try the skill picker again. If the GitHub tag is unavailable, use the complete local release folder.

Maintainers can run this offline check from the release root with Node.js. It verifies reference links and evaluation case structure.

~~~sh
node plugins/uiux-flow/skills/frontend-ui-to-code/evals/check.cjs
~~~

See [marketplace setup](https://developers.openai.com/codex/plugins/build), [plugin management](https://developers.openai.com/codex/plugins) and [skill selection](https://developers.openai.com/codex/skills).

## License and release notes

[MIT](LICENSE). Version 3.0.1 removes the offline font catalog and query tool. Typography guidance uses project fonts and system fallbacks. No fonts are included.

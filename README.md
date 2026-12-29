# UIUX Flow 4.3.0

Animated designs now include keyframe timelines in DESIGN.md. Specify timing, intermediate poses, easing, interruption and reduced motion before implementation. Static designs stay static.

UIUX Flow is a Codex plugin for auditing, designing and building frontend interfaces. Its `frontend-ui-to-code` skill reviews the existing product, documents design decisions in `DESIGN.md` and implements the approved scope.

[Keyframe design guide](plugins/uiux-flow/skills/frontend-ui-to-code/references/keyframes.md) · [AI Slop Remover](plugins/uiux-flow/skills/frontend-ui-to-code/references/ai-slop-remover.md) · [3D performance guide](plugins/uiux-flow/skills/frontend-ui-to-code/references/low-end-3d.md)

## What's new in 4.3.0

The design handoff now maps staged motion to explicit checkpoints for CSS, gesture-driven interactions and coordinated Three.js tracks. The browser tests verify the example at four widths and check cancellation and reduced motion.

## AI Slop Remover

**AI Slop Remover** reviews spacing, typography, color, responsive layouts and navigation. It compares changes against the original interface to preserve distinctive brand details. It also checks keyboard access, text expansion and reduced motion.

**Low-end desktop and mobile optimization** runs automatically during approved work on Three.js, React Three Fiber and other 3D interfaces. The skill identifies bottlenecks and can apply changes in project code. Installing the plugin alone leaves deployed websites unchanged.

| When the review finds | What the skill can change |
| --- | --- |
| Repeated compatible meshes | Batch instances while keeping picking and bounds correct |
| High pixel cost | Adjust drawing resolution under sustained load and recover quality when timing improves |
| Unnecessary redraws | Group pointer updates and pause idle or hidden rendering |
| Interrupted transitions | Preserve camera position, selection, focus and browser history |

The [Three.js helper](plugins/uiux-flow/skills/frontend-ui-to-code/scripts/three-performance.mjs) uses the project's Three.js installation. Test changes with matched scenes and devices. CPU throttling cannot reproduce a phone's GPU or thermal limits.

## Install from GitHub

Use a signed-in Codex CLI with Git and permission to install plugins. Check `codex plugin marketplace list` first. If `uiux-flow` is already registered, check its source and revision before changing it.

```sh
codex plugin marketplace add dasarisreenivas/uiux-flow --ref v4.3.0
codex plugin add uiux-flow@uiux-flow
codex plugin list
```

Confirm that `uiux-flow@uiux-flow` is enabled at version `4.3.0`. Start a new Codex session in your project, type `$` and select `frontend-ui-to-code`.

### Install from a local folder

Download and extract **Source code (zip)** from the [4.3.0 release](https://github.com/dasarisreenivas/uiux-flow/releases/tag/v4.3.0). From the repository root containing `.agents`, `plugins` and this README, run the following commands. Keep the extracted folder in place.

```sh
codex plugin marketplace add .
codex plugin add uiux-flow@uiux-flow
codex plugin list
```

The separate `UIUX-Flow-4.3.0.zip` asset contains the plugin itself for directory submission. Use the full source archive for local marketplace registration.

## Try it

- **Read-only audit** — “Audit my checkout with AI Slop Remover. Identify clipped labels and unreachable controls. Make no edits.”
- **Design** — “Plan a responsive dashboard using our components. Write DESIGN.md and wait for approval.”
- **Approved implementation** — “Implement the approved product viewer. Preserve our brand and camera angle. Compare drag and navigation performance on desktop and mobile.”

Read-only audits return prioritized findings in chat. Designs stop at the approval checkpoint. For approved builds, the skill reports what changed, what it verified and any gaps.

## Verify the plugin

Run the following offline checks from the repository root with Node.js.

```sh
node plugins/uiux-flow/skills/frontend-ui-to-code/evals/check.cjs
node plugins/uiux-flow/skills/frontend-ui-to-code/evals/three-performance.mjs
```

Pass the path to an existing `three.module.js` as the second command's final argument to test instancing. See the [evaluation guide](plugins/uiux-flow/skills/frontend-ui-to-code/evals/README.md) for browser checks and prerequisites.

If the skill is missing, inspect the selected marketplace, plugin version and enabled state using `codex plugin marketplace list`, `codex plugin list` and `/plugins`. See [Codex plugin management](https://developers.openai.com/codex/plugins).

## License

[MIT](LICENSE)

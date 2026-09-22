import { Plugin } from "@opencode/plugin";

const ORCA_ENV_MARKERS = ["ORCA_CLI_COMMAND", "ORCA_DEV_REPO_ROOT"];

const ORCA_HINT = [
  "You are running inside the Orca app, not a standalone terminal.",
  "When a task touches Orca-managed state - worktrees, folder contexts, terminals, repos, automations, artifacts, worktree comments, or the browser embedded inside Orca - use the `orca-cli` skill (the `orca` binary) instead of raw shell tools, ad hoc PTYs, git worktrees, Playwright, or Computer Use.",
  "Read/send Orca terminals and hand work off between agents/worktrees via the orca CLI and the orca-cli skill.",
  "For browser windows, webviews, or desktop UI outside Orca's embedded browser, use Computer Use instead.",
];

function inOrcaEnv() {
  return (
    ORCA_ENV_MARKERS.some((key) => process.env[key]) ||
    Object.keys(process.env).some((key) => key.startsWith("ORCA_"))
  );
}

export default Plugin.define({
  id: "opencode-orca-hint",

  async setup(ctx) {
    if (!inOrcaEnv()) return;

    await ctx.session.hook("context", (event) => {
      event.system.push(...ORCA_HINT.map((text) => ({ type: "text" as const, text })));
    });
  },
});

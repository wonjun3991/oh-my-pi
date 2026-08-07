import { type AppKeybinding, formatKeyHint, type KeybindingsManager, type KeyId } from "../../config/keybindings";

export interface HotkeysMarkdownBindings {
	keybindings: Pick<KeybindingsManager, "getDisplayString">;
	/** Host platform deciding the modifier labels; defaults to the running host. */
	platform?: NodeJS.Platform;
}

export function buildHotkeysMarkdown(bindings: HotkeysMarkdownBindings): string {
	const platform = bindings.platform ?? process.platform;
	const appKey = (action: AppKeybinding) => bindings.keybindings.getDisplayString(action, platform) || "Disabled";
	// These rows are literal text rather than resolved bindings. Only the macOS
	// spelling is swapped for the glyphs; every other host keeps the exact strings
	// it has always shown, so this change is a no-op off darwin.
	const mac = platform === "darwin";
	const key = (id: KeyId) => formatKeyHint(id, platform);
	const moveByWord = mac ? `\`${key("alt+left")}\` / \`${key("alt+right")}\`` : "`Option+Left/Right`";
	const lineStart = mac ? `\`Ctrl+A\` / \`Home\` / \`${key("super+left")}\`` : "`Ctrl+A` / `Home` / `Cmd+Left`";
	const lineEnd = mac ? `\`Ctrl+E\` / \`End\` / \`${key("super+right")}\`` : "`Ctrl+E` / `End` / `Cmd+Right`";
	const newLine = mac ? `\`Shift+Enter\` / \`${key("alt+enter")}\`` : "`Shift+Enter` / `Alt+Enter`";
	const deleteWord = mac ? `\`Ctrl+W\` / \`${key("alt+backspace")}\`` : "`Ctrl+W` / `Option+Backspace`";
	return [
		"**Navigation**",
		"| Key | Action |",
		"|-----|--------|",
		"| `Arrow keys` | Move cursor / browse history (Up when empty) |",
		`| ${moveByWord} | Move by word |`,
		`| ${lineStart} | Start of line |`,
		`| ${lineEnd} | End of line |`,
		"",
		"**Editing**",
		"| Key | Action |",
		"|-----|--------|",
		"| `Enter` | Send message |",
		`| ${newLine} | New line |`,
		`| ${deleteWord} | Delete word backwards |`,
		"| `Ctrl+U` | Delete to start of line |",
		"| `Ctrl+K` | Delete to end of line |",
		`| \`${appKey("app.clipboard.copyLine")}\` | Copy current line |`,
		`| \`${appKey("app.clipboard.copyPrompt")}\` | Copy whole prompt |`,
		"",
		"**Other**",
		"| Key | Action |",
		"|-----|--------|",
		"| `Tab` | Path completion / accept autocomplete |",
		`| \`${appKey("app.interrupt")}\` | Cancel autocomplete / interrupt active work |`,
		`| \`${appKey("app.clear")}\` | Clear editor (first) / exit (second) |`,
		`| \`${appKey("app.exit")}\` | Exit (when editor is empty) |`,
		`| \`${appKey("app.suspend")}\` | Suspend to background |`,
		`| \`${appKey("app.display.reset")}\` | Reset terminal display |`,
		`| \`${appKey("app.thinking.cycle")}\` | Cycle thinking level |`,
		`| \`${appKey("app.model.cycleForward")}\` | Cycle role models (slow/default/smol) |`,
		`| \`${appKey("app.model.cycleBackward")}\` | Cycle role models (backward) |`,
		`| \`${appKey("app.model.selectTemporary")}\` | Select model (temporary) |`,
		`| \`${appKey("app.model.select")}\` | Select model (set roles) |`,
		`| \`${appKey("app.plan.toggle")}\` | Toggle plan mode |`,
		`| \`${appKey("app.history.search")}\` | Search prompt history |`,
		`| \`${appKey("app.tools.expand")}\` | Toggle tool output expansion |`,
		`| \`${appKey("app.tools.toggleVisibility")}\` | Toggle tool activity visibility |`,
		`| \`${appKey("app.thinking.toggle")}\` | Toggle thinking block visibility |`,
		`| \`${appKey("app.editor.external")}\` | Edit message in external editor |`,
		`| \`${appKey("app.retry")}\` | Retry last failed assistant turn |`,
		`| \`${appKey("app.clipboard.pasteImage")}\` | Paste image or text from clipboard |`,
		"| Hold `Space` | Speech-to-text (push-to-talk): hold to record, release to transcribe |",
		`| \`${appKey("app.live.toggle")}\` | Start/stop live voice mode (/live) |`,
		`| \`${appKey("app.agents.hub")}\` / \`${appKey("app.session.observe")}\` / double-tap \`←\` (empty editor) | Open the agent hub |`,
		"| `#<number>` | GitHub issue/PR reference (e.g. `#3164` → `pr://`/`issue://`) |",
		"| `#` / `#<text>` | Prompt actions (copy / undo / move cursor) |",
		"| `/` | Slash commands |",
		"| `!` | Run bash command |",
		"| `!!` | Run bash command (excluded from context) |",
		"| `$` | Run Python in shared kernel |",
		"| `$$` | Run Python (excluded from context) |",
	].join("\n");
}

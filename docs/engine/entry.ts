// Browser build of Interveil's real decision path for the site's playground.
// Rebuild with: node docs/engine/build.mjs
import { parse as parseYaml } from 'yaml';
import { setPolicy, PolicyLoadError } from '../../interveil/src/policy/engine.js';
import { decideToolCall, resetSessionTags, resetHalts, withheldNote } from '../../interveil/src/gateway/enforcement.js';
import { protectPort } from '../../interveil/src/gateway/self-protection.js';

protectPort(3000);

export function loadPolicyYaml(text: string): { ok: true } | { ok: false; errors: string[] } {
  try {
    setPolicy(parseYaml(text));
    return { ok: true };
  } catch (err) {
    return { ok: false, errors: err instanceof PolicyLoadError ? err.errors : [(err as Error).message] };
  }
}

export async function decide(agentId: string, tool: string, args: unknown, sessionId = 'site') {
  return decideToolCall(agentId, { name: tool, arguments: args as Record<string, unknown> }, sessionId);
}

export { withheldNote };

export function resetSession(): void {
  resetSessionTags();
  resetHalts();
}

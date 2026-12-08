export function createHash() { const h = { update: () => h, digest: () => '' }; return h; }
export function randomUUID() { return globalThis.crypto.randomUUID(); }
export default { createHash, randomUUID };

// A junction can feed its outlets only after a continuous filled path reaches it.
// Rebuild from sources each frame so stale water in a loop cannot seed a restart.
export function advanceFront(pipes, sources, dt, speed) {
  const arrived = new Set(sources);
  for (const p of pipes) {
    p.ready = false;
    if (!p.reached) p.fill = 0;
  }
  let changed = true;
  while (changed) {
    changed = false;
    for (const p of pipes) {
      if (!p.reached || p.ready || !arrived.has(p.from)) continue;
      p.ready = true;
      if (p.fill === 1 && !arrived.has(p.to)) {
        arrived.add(p.to);
        changed = true;
      }
    }
  }
  for (const p of pipes) {
    if (!p.ready) {
      p.fill = 0;
      continue;
    }
    const rate = p.drainOnly ? 32 : speed;
    p.fill = Math.min(1, p.fill + rate * dt / Math.max(1, p.len));
    if (p.fill === 1) arrived.add(p.to);
  }
  return arrived;
}

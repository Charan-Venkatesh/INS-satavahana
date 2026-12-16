// Shared display cycle, based on elapsed time so slower frames don't delay it.
const stepMs = 150, peak = 70, rampMs = peak * stepMs, restMs = 5000;
export function heaterReading(elapsed) {
  if (elapsed == null) return { temperature: 0, heating: false, state: 'Off' };
  const phase = Math.max(0, elapsed) % (2 * rampMs + restMs);
  if (phase < rampMs) return { temperature: Math.floor(phase / stepMs), heating: true, state: 'Heating' };
  if (phase < 2 * rampMs) return { temperature: peak - Math.floor((phase - rampMs) / stepMs), heating: false, state: 'Cooling' };
  const seconds = Math.ceil((2 * rampMs + restMs - phase) / 1000);
  return { temperature: 0, heating: false, state: 'Restart in ' + seconds + ' s' };
}

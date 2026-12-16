// Shared display cycle, based on elapsed time so slower frames don't delay it.
const stepMs = 150, peak = 70, rampMs = peak * stepMs, restMs = 5000;
export function heaterReading(elapsed) {
  if (elapsed == null) return { temperature: 0, heating: false, state: 'Off' };
  const phase = Math.max(0, elapsed);                  // client: once it reaches 70 °C the burner switches OFF and stays off
  if (phase < rampMs) return { temperature: Math.floor(phase / stepMs), heating: true, state: 'Heating' };
  if (phase < 2 * rampMs) return { temperature: peak - Math.floor((phase - rampMs) / stepMs), heating: false, state: 'Off · cut off at ' + peak + ' °C', cutoff: true };
  return { temperature: 0, heating: false, state: 'Off · cut off at ' + peak + ' °C', cutoff: true };
}

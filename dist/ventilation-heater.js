// Burner temperature cycle (circuit 2). Starts at 0 °C. Once the circuit is running with air flowing it comes up to room
// temperature (40 °C). With the burner switched ON and air through it the burner fires and the temperature climbs
// gradually to 70 °C, where the burner cuts OFF by itself. The air then cools; when it is back at 40 °C the burner
// lights again automatically, and so on. Switching the burner OFF never makes the temperature fall while it is firing.
export const ROOM = 40, PEAK = 70;
const ROOM_RATE = 10, HEAT_RATE = 4, COOL_RATE = 3;      // °C per second (simulation time)
export const newHeater = () => ({ T: 0, firing: false, cooling: false });

// armed: burner switch ON with air through a burner; air: any air through the burner section; running: circuit started
export function stepHeater(h, { running, air, armed }, dt) {
  const was = h.firing;
  let cutoff = false;
  if (!running || !air) {                                  // circuit not complete: burner out, back to 0 °C
    h.firing = h.cooling = false;
    h.T = Math.max(0, h.T - COOL_RATE * 2 * dt);
  } else if (h.T < ROOM && !armed) {                       // coming up to room temperature
    h.firing = false; h.T = Math.min(ROOM, h.T + ROOM_RATE * dt);
  } else if (!armed) {                                     // burner off: drift back to room temperature
    h.firing = h.cooling = false; h.T = Math.max(ROOM, h.T - COOL_RATE * dt);
  } else if (h.T < ROOM) {                                 // armed but still below room temperature
    h.firing = false; h.T = Math.min(ROOM, h.T + ROOM_RATE * dt);
  } else if (h.cooling) {                                  // cut off at 70: cool until 40 °C, then relight
    h.firing = false; h.T = Math.max(ROOM, h.T - COOL_RATE * dt);
    if (h.T <= ROOM) h.cooling = false;
  } else {                                                 // firing: temperature only rises
    h.firing = true; h.T = Math.min(PEAK, h.T + HEAT_RATE * dt);
    if (h.T >= PEAK) { h.firing = false; h.cooling = true; cutoff = true; }
  }
  const T = Math.round(h.T);
  const state = !running || !air ? (T > 0 ? 'Cooling' : 'Off')
    : h.firing ? 'Heating' : h.cooling ? 'Off · cut off at ' + PEAK + ' °C, cooling' : armed ? 'Ready' : 'Room temperature';
  return { temperature: T, heating: h.firing, state, cutoff: cutoff && was };
}

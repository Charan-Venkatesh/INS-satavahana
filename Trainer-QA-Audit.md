# Battery systems trainer • QA audit

16 December 2026 · Local simulator · **Core browser retest passed** · Additional device and offline checks pending

Tested [application revision 9c13861](https://github.com/Charan-Venkatesh/INS-satavahana/commit/9c13861) with ventilation.a2bceaaddd7b.bundle.js and cooling.d1dcffbb8d8f.bundle.js. Cache version **battery-3d-8911a2e9aee17a89**. The previous revision b1ace0c reduced ventilation animation speed to 35%.

## Chrome retest at 1440 × 850

The local server ran on port 4182. The retest used headless Chrome with service workers blocked to exercise the current bundles. The test clicked diagram controls and sampled screenshots and visible text.

- **Ventilation** — Selected each mode and clicked the guide paths. The mode selector matched all five choices. The air induction unit, cooler and info button were inside the dashed engine-room boundary in the extended view. Mode 4 showed the running unit feeding the upper duct.
- **Burner** — The sidebar showed OFF at 64°C during cooldown and ON at 4°C after automatic restart. The exact transition times below were tested separately in JavaScript.
- **Cooling** — Clicked Start and 25 diagram controls for the main pump scenario. Before correction, the guide reported success with most pipes empty. After correction, the sampled fill readings were 6%, 61% and 93% before success. The final image showed connected supply and return lines, cooled water blue after the coolers, and four cells in each labeled box. The initial fill advances with elapsed time and common warm return sections wait for active branches on first fill.
- **Scope** — No page errors appeared during those runs. The secondary pump and individual drain timings were checked in the handler tests below.

## Findings and corrections

| ID | Priority | Observed problem | Local change and evidence |
|---|---|---|---|
| QA-01 | High | The circled cooling branches showed disconnected stretches of water during startup. Each reachable segment filled on its own timer. | Each branch now waits for the preceding segment to fill. Gauges and component tint follow visible arrival. Both pump scenarios passed the frame checks. |
| QA-02 | High | Colour could appear partway along the upper ventilation duct. Exhaust effects could start before the visible wave arrived. | The animation now advances from an active source through connected junctions. Outlet mist waits for arrival. Both upper branches filled in the test and cleared after shutdown. |
| QA-03 | High | The burner switch kept showing ON during cooldown because it displayed cycle selection. | The switch, indicator and heat effects follow the heating phase. At 70°C the switch reads OFF. Cooling and the five-second rest continue automatically. Cancel restart ends the cycle. The phase checks below passed. |
| QA-04 | Medium | Both cooling pit boxes showed only labels. | Each box contains four yellow 3D cells. Three.js bounds for all eight cell groups were inside their walls and below the reserved label area. The desktop Chrome check confirmed both labels and cell rows. |
| QA-05 | Medium | A rapid reset could leave residual fill or outlet mist in the next run. | Reset clears fill, opacity and plume level. The next frame showed zero filled segments after reset in all five ventilation modes and both cooling pump cases. |

## Test evidence

**Circuit 1 browser clicks** used the local in-app browser before the later Circuit 2 and 3 corrections. **Handler checks** dispatched clicks to the application’s event listeners in Node with simulated DOM controls, a stub renderer and substitute pump and fan geometry. The actual circuit code and Three.js cell models ran in these checks. Each simulated frame used a step of up to 50 ms. These checks cover state transitions and geometry. Pointer placement, screen overlap, sound and GPU rendering require a live browser.

| Area | Method | Result |
|---|---|---|
| Home and navigation | Browser | All three named cards appeared. Opened agitation and navigated to ventilation. |
| Circuit 1 | Browser | Clicked Start, raise and lower pressure, zoom in, zoom reset and Pause. Saw 0.010 after raising pressure, then Start and the two stopped-side messages after Pause. |
| Circuit 1 branch calculations | Model | 204 combinations passed finite-value, mass-balance and closed-branch checks. This covers program consistency only. |
| Circuit 2 controls | Handler | Dispatched clicks to all 30 diagram controls. Verified separate blower and interlocking selections, valve 114’s three displayed states and independent 117/118 toggling. |
| Circuit 2 gauge | Handler | One full-speed main blower settled at 0.145 kg/cm² and the reading returned to 0.000 after stopping. This is an illustrative simulation setting. |
| Circuit 2 timing | Handler | Checked switch text, checked state and temperature at eight timestamps. Verified cancel during the second cooldown. |
| Circuit 3 controls | Handler | Dispatched clicks to 41 parts. All 39 valves toggled open and closed individually from a fresh running state. Verified 21 unique gauge IDs and invoked each chip listener. The 3D detail viewer was stubbed. |
| Circuit 3 flow | Handler | The two pump scenarios produced 77 and 68 fully moving segments. Both pit paths were active in the first scenario and inactive in the second. All four outlet triggers were zero on the first frame and active after the simulated travel interval in the combined outlet check. |
| Narration | Files | Both selectable vocals had 799 of 799 indexed files with M4A container headers. Listening quality, ambience, pronunciation and transcript sync remain unverified in this run. |
| Packaging | Build | Both changed browser bundles compiled. All local files referenced by the 1,632-entry cache list were readable. The home route is a directory entry. |

### Ventilation walkthroughs

Each run selected a mode, invoked the outstanding steps using the corresponding part handlers, advanced 600 frames and reset. The test checked that an active non-source segment had an upstream segment filled on the prior frame. Counts describe software coverage.

| Mode | Guide steps satisfied | Fully filled segments at sample |
|---|---:|---:|
| 1 · Closed cycle | 7 of 7 | 23 |
| 2 · Into compartment | 8 of 8 | 25 |
| 3 · Supply and exhaust | 8 of 8 | 18 |
| 4 · Standard blower | 4 of 4 | 11 |
| 5 · Mixed Regime | 9 of 9 | 27 |

### Burner timing

| Elapsed time | Temperature | Display |
|---|---:|---|
| 0 s | 0°C | ON |
| 10.499 s | 69°C | ON |
| 10.500 s | 70°C | OFF |
| 10.650 s | 69°C | OFF |
| 21 s | 0°C | OFF |
| 25.999 s | 0°C | OFF |
| 26 s | 0°C | ON |
| 36.500 s | 70°C | OFF |

## Remaining acceptance checks

1. Check startup and both pit labels at 887 × 758, at enlarged zoom and on the target touchscreen.
2. Check cancel during cooldown on a physical touchscreen. The software click test verified cancellation.
3. Retest every detail dialog, SHIVAI lessons, both voices, browser history, offline startup, service worker refresh and the hosted build.

The audit covers simulator behavior. Equipment calibration and physical accuracy were outside this software test.

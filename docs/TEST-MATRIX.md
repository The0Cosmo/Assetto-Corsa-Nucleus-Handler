# Test matrix

## Automated checks

| Check | Result | Scope |
|---|---|---|
| Node.js tests | Passed | Both launch variants, menus, malformed settings, input transitions, timing, profile paths and simulated video writes |
| Jint 2.11.58 | Passed | ES5 execution and .NET option lookup with a simulated Nucleus host |
| Python archive verification | Passed | USB ZIP, both .nc layouts, handler sources, CRCs and assets |
| PowerShell cover installation | Passed | File copy into a temporary gui folder with an explicit root |

## Windows game tests

Test with Steam running and no pre-existing AC or CM windows. Keep separate player nicknames. Check exit, unlock and relaunch after each stage. Add CSP, Pure and other mods individually after the base test.

| Test | Setup | Pass condition | Status |
|---|---|---|---|
| T01 | One AC instance, keyboard | AC launches and keyboard controls only that client | Not tested |
| T02 | One AC instance, XInput controller | Controller works in AC controls | Not tested |
| T03 | One AC instance, DirectInput wheel | Steering/pedals are detected | Not tested |
| T04 | Two instances, two XInput pads | Each pad controls only its assigned client | Not tested |
| T05 | Two instances, keyboard + pad | Inputs remain isolated | Not tested |
| T06 | Two instances, two physical keyboards | Proto Input routes keyboards separately | Not tested |
| T07 | Two instances, wheel + pad | Wheel and pad remain isolated | Not tested |
| T08 | Two clients join one LAN server | Both cars appear in the same session | Not tested |
| T09 | Four clients join one LAN server | Four distinct clients appear in the same session | Not tested |
| T10 | Two monitors | P1/P2 on monitor 1; P3/P4 on monitor 2 | Not tested |
| T11 | CM with a renamed executable and Wait for OK | Selection persists, Go/Drive starts AC, Nucleus waits for confirmation | Not tested |
| T12 | CM timed search and manual picker | Each window is the correct acs.exe, never the launcher | Not tested |
| T13 | Direct with one prepared race.ini per nickname | Each valid session starts and uses separate player controls | Not tested |
| T14 | Fit window on and off | Assigned size is respected, main Documents stays unchanged, disabled preserves video.ini | Not tested |
| T15 | Close and relaunch | Input unlocks, Documents returns to normal and player settings persist | Not tested |

Record Nucleus version, Windows version, Steam status, CSP/Pure versions, controller/wheel models, AC client logs, server logs and Nucleus logs for every failure.

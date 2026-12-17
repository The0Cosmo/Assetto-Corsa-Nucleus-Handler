# Test matrix

All live-game and hardware checks begin as **Not tested**. Static CI validation is not proof of working gameplay.

| ID | Test | Setup | Pass condition | Status |
|---|---|---|---|---|
| S01 | JavaScript/API lint | Nucleus DevTools CLI | No handler errors or unknown API members | CI |
| S02 | Four-player simulation | Nucleus DevTools, 4 players, 1920x1080 | Simulation completes without handler error | CI |
| S03 | Package structure | Nucleus DevTools package command | Valid .nc contains handler.js and matching asset folder | CI |
| T00 | Content Manager launcher selection | First import; choose any CM `.exe` filename | Launcher selection is saved; Nucleus still tracks `acs.exe` | Not tested |
| T01 | Automatic process detection | Start session in CM; wait configured seconds | Nucleus finds the new unassigned `acs.exe` automatically | Not tested |
| T01b | Manual process picker | Select Manual window mode | Picker allows selecting `acs` process for each player | Not tested |
| T01c | Actual window positioning | Attach `acs.exe` | `SupportsPositioning` resizes/moves AC window into player area | Not tested |
| T01d | Separate CM config | Two Nucleus player profiles | Each profile receives its own CM AppData/config copy | Not tested |
| T01e | Multi-instance CM | Two Nucleus players | Each CM session can start a separate AC client | Not tested |
| T02 | Keyboard only | One client + keyboard | Keyboard controls AC | Not tested |
| T03 | Mouse only | One client + mouse | Mouse/menu interaction remains usable | Not tested |
| T04 | One XInput pad | One client + Xbox/XInput controller | Buttons and axes work | Not tested |
| T05 | One native DirectInput wheel | One client + wheel/pedals | Steering, throttle and brake axes work | Not tested |
| T06 | Wheel force feedback | Same wheel as T05 | FFB works without oscillation or loss | Not tested |
| T07 | DirectInput gamepad translation | Generic DInput pad, Translate to XInput | Game recognizes one controller; no duplicate input | Not tested |
| T08 | Keyboard + controller | One client with mixed inputs | Both assigned devices work | Not tested |
| T09 | Two physical keyboards/mice | Two clients, Proto Input | Each physical device controls only its assigned instance | Not tested |
| T10 | Two XInput controllers | Two clients | Each pad controls only its assigned instance | Not tested |
| T11 | Mixed wheel + pad | Two clients, one wheel and one pad | Wheel and pad remain isolated | Not tested |
| T12 | Two instances launch | Two AC clients | Both launch without Steam/DRM modification | Not tested |
| T13 | Two-client LAN | Both clients join one local server | Both cars appear in the same session | Not tested |
| T14 | Four clients launch | Four AC clients | Four clients launch stably | Not tested |
| T15 | Four-client LAN | Four clients join one server | Four distinct cars appear in one session | Not tested |
| T16 | Two monitors | Four clients, two monitors, positioning enabled | P1/P2 on monitor 1; P3/P4 on monitor 2, all four `acs.exe` windows positioned | Not tested |
| T17 | Modded setup | CSP + Pure; then SRP; then traffic separately | No crashes, missing assets or unacceptable frame pacing | Not tested |

Record Nucleus version, Windows version, Steam account/session state, AC version, CSP/Pure versions, server build/config, controller/wheel models, driver versions, client logs, server logs and Nucleus debug log for every failure.

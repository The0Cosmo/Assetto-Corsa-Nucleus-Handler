# Test matrix

All live-game and hardware checks begin as **Not tested**. Static CI validation is not proof of working gameplay.

| ID | Test | Setup | Pass condition | Status |
|---|---|---|---|---|
| S01 | JavaScript/API lint | Nucleus DevTools CLI | No handler errors or unknown API members | CI |
| S02 | Four-player simulation | Nucleus DevTools, 4 players, 1920x1080 | Simulation completes without handler error | CI |
| S03 | Package structure | Nucleus DevTools package command | Valid .nc contains handler.js and matching asset folder | CI |
| T00 | Content Manager launcher prompt | Import handler and select external Content Manager executable | Nucleus saves/uses the selected launcher while tracking acs.exe | Not tested |
| T01 | One client baseline | One Content Manager instance launches AC | Nucleus detects and positions the resulting acs.exe window | Not tested |
| T01b | Content Manager multi-instance | Two independent CM sessions | Each CM starts a separate AC client without reusing the same window/profile | Not tested |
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
| T16 | Two monitors | Four clients, two monitors | P1/P2 on monitor 1; P3/P4 on monitor 2 | Not tested |
| T17 | Modded setup | CSP + Pure; then SRP; then traffic separately | No crashes, missing assets or unacceptable frame pacing | Not tested |

Record Nucleus version, Windows version, Steam account/session state, AC version, CSP/Pure versions, server build/config, controller/wheel models, driver versions, client logs, server logs and Nucleus debug log for every failure.

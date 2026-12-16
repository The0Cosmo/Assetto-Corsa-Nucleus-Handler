# Test matrix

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

Record Nucleus version, Windows version, Steam status, CSP/Pure versions, controller/wheel models, AC client logs, server logs and Nucleus logs for every failure.

# Test matrix

| ID | Test | Setup | Pass condition | Status |
|---|---|---|---|---|
| T01 | One client | Stock AC, one instance | Client launches normally | Not tested |
| T02 | Keyboard | One client + keyboard | Keyboard controls that client | Not tested |
| T03 | XInput | One client + Xbox pad | Pad controls that client | Not tested |
| T04 | DirectInput wheel | One client + wheel/pedals | Axes detected; FFB checked separately | Not tested |
| T05 | Two clients | Two instances | Both launch without Steam/DRM modifications | Not tested |
| T06 | Two-client LAN | Both clients join same local server | Both cars visible in same session | Not tested |
| T07 | Pad isolation | Two clients + two XInput pads | Each pad controls only its assigned client | Not tested |
| T08 | Mixed input | Keyboard + pad | Inputs remain correctly routed | Not tested |
| T09 | Multiple keyboards | Two separate keyboards via Proto Input | Each keyboard routed to intended client | Not tested |
| T10 | Wheel + pad | Two clients | Wheel and pad remain isolated | Not tested |
| T11 | Four clients | Four instances | Four distinct clients join same server | Not tested |
| T12 | Two monitors | Four instances | P1/P2 on monitor 1; P3/P4 on monitor 2 | Not tested |

Do not mark a test as passed without evidence from the target PC.

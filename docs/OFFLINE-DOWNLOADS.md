# Download checklist — offline Assetto Corsa + Nucleus

Checked 17 December 2026. Download and install everything while Internet is available; after that, the game content can be used offline where the individual component permits it.

## Required for offline single-player traffic

1. **Assetto Corsa (Steam, original PC edition)** — existing installation; keep Steam/game files installed locally.
2. **Content Manager** — https://acstuff.club/app/ . Choose the **Offline version** if preparing the PC before disconnecting; it bundles CM plugins. Lite is sufficient for launching ordinary single-player sessions.
3. **Custom Shaders Patch (CSP)** — https://acstuff.club/patch/ . Install a public build compatible with the installed mods. Do not assume the newest preview is the safest.
4. **Shutoko Revival Project** — https://shutokorevivalproject.com/ . The official page currently offers stable 0.9.3 and public test 0.9.4 PTB1. Use the stable version unless a specific traffic package explicitly requires PTB1.
5. **2REAL Traffic Tool** — https://2real.ac/downloads/ (official downloads) and https://2real.ac/tutorial (official installation guide). The official guide says to download the app, Carpack 1.1 and the traffic mod for the exact track/layout; extract the app's TrafficTool folder and run install.bat.
6. **2REAL Carpack** — get it from the official 2REAL downloads page above.
7. **Shutoko traffic mod** — get the matching SRP traffic mod from the Traffic Mods section at https://2real.ac/downloads/ . The traffic files must match the exact SRP layout/version and be installed into the track data folders.

## Optional graphics

8. **Pure (optional, paid creator membership)** — https://www.patreon.com/cw/peterboese . Download the current Pure archive while subscribed. Keep the exact archive locally for offline reinstall.
9. **7-Zip** — https://www.7-zip.org/ . Useful for archives.

## Optional Nucleus Co-op multiplayer experiment

10. **Nucleus Co-op** — https://github.com/SplitScreen-Me/splitscreenme-nucleus/releases . The user already has Nucleus installed, so do not reinstall unless needed.
11. **This Assetto Corsa Nucleus handler/package** — https://github.com/The0Cosmo/Assetto-Corsa-Nucleus-Handler/tree/main/packages/AssettoCorsa4P_USB_PACKAGE . Import the .nc contained in the package ZIP. This handler is experimental: multi-instance Steam launch, same-server LAN joining, window arrangement and per-device input still need tests on the target PC.

## Important: don't mix up the traffic systems

- **2REAL Traffic Tool** is an Assetto Corsa single-player app. For offline driving with traffic, this is the relevant route: Practice session + SRP + matching 2REAL traffic files + carpack.
- **AssettoServer** is a separate dedicated-server project with its own AI traffic feature: https://github.com/compujuckel/AssettoServer/releases and https://assettoserver.org/docs/next/thebeginnersguide/ . It is not required for 2REAL single-player traffic. Its server authentication/network requirements mean it must not be presented as guaranteed to work on a completely disconnected PC.
- A Nucleus handler only launches and arranges multiple game instances. It does not create multiplayer or traffic. Multiple clients need a working common LAN server; do not bypass Steam authentication or replace Steam DLLs to force extra instances.

## Offline preparation checklist

- Download the game/mod archives and keep untouched copies outside the Assetto Corsa folder.
- Install and test SRP + 2REAL in a normal single-player Practice session before disconnecting.
- Confirm traffic appears, then disconnect Internet and repeat the same Practice test.
- Only after that works, test Nucleus with one instance, then two. Do not treat four-player operation as verified until all four clients actually join one session and input isolation passes.

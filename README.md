# Assetto Corsa Nucleus Co-op Handler

Experimental handler for Steam Assetto Corsa. It is configured to launch **Content Manager** and track the actual **acs.exe** process for window positioning and input hooks.

## Current status

**Experimental scaffold — not verified as a working 2-player or 4-player setup.** The handler advertises up to four instances; this does not add split-screen or multiplayer code to Assetto Corsa.

Nucleus launches Content Manager using its first-run executable picker, then follows `acs.exe`. This uses the documented Nucleus launcher pattern. Content Manager may reuse a running process or otherwise prevent multiple independent launches; this must be tested on the target PC. If CM does not start a separate AC client for each Nucleus instance, this handler cannot solve that by itself.

Every AC client must independently connect to the same Assetto Corsa LAN/dedicated server. Nucleus does not create multiplayer inside AC. An offline single-player session does not become a shared multiplayer session.

## Install

1. Close Nucleus Co-op.
2. Copy `AssettoCorsa4PLAN.js` into `NucleusCoop/handlers/`.
3. Start Nucleus and use **Search Game** / refresh.
4. Add the actual game executable `acs.exe` from the Steam Assetto Corsa installation when Nucleus asks for the game.
5. On first launch, select `Content Manager.exe` when Nucleus asks for the launcher executable.
6. Test exactly one instance first. Confirm CM opens AC and Nucleus positions the AC window.
7. Only then test two instances. Do not start four until two independent clients launch and both can join the same LAN server.

## Inputs

- XInput controllers are the preferred controller path.
- DirectInput is enabled for discovery, including compatible wheels; per-device isolation and force feedback are not guaranteed.
- Multiple keyboards/mice require separate physical devices and Proto Input routing. One physical keyboard cannot become four independent keyboards.
- PlayStation controllers may need an XInput translation layer such as DS4Windows; avoid duplicate native and translated input.

For multiple keyboards/mice, wait until windows are arranged and press **End** to lock/unlock input if required by Nucleus.

## Displays

Nucleus UI controls the actual screen layout. Assign players 1 and 2 to monitor 1 and players 3 and 4 to monitor 2. `MaxPlayersOneMonitor = 2` is descriptive metadata; it does not force the layout.

## Steam integrity

This project does not replace Steam API DLLs, remove DRM, or enable Goldberg emulation. If Steam or Content Manager prevents a second legitimate client from launching, stop and record the error. Do not use replacement Steam DLLs or DRM-removal patches.

## Test order

See [docs/TEST-MATRIX.md](docs/TEST-MATRIX.md). All tests remain unverified until run on the target PC.

## References

- [Nucleus handler API](https://www.splitscreen.me/docs/handler-api/)
- [Nucleus handler development guide](https://www.splitscreen.me/docs/create-handlers/)
- [Nucleus Proto Input guide](https://www.splitscreen.me/docs/proto/)
- [Nucleus usage guide](https://www.splitscreen.me/docs/usage/)
- [Assetto Corsa server setup](https://assettoserver.org/docs/next/intro/)

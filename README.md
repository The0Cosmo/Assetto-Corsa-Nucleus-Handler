# Assetto Corsa — Nucleus Co-op Handler

**Repository:** The0Cosmo/Assetto-Corsa-Nucleus-Handler  
**Development branch:** `develop/handler-v0.1`  
**Status:** experimental; not validated on the target gaming PC.

## Existing project reused

This is the user's existing Assetto Corsa Nucleus handler repository. I inspected its current README, handler source, test matrix and contribution guide and continued that project instead of creating a second repository. The separate `Assetto-Corsa-Mod-Doctor` project is a mod diagnostic/repair utility, not the handler.

## Configurable handler

Edit the `AC4P` object at the top of `AssettoCorsa4PLAN.js`. It exposes player count display, keyboard, multiple physical keyboards/mice, XInput, DirectInput, per-instance Documents, symlink mode, start delay, and optional focus/init hooks.

The values `maxPlayers` and `playersPerMonitor` only describe Nucleus UI metadata. They do not prove that Assetto Corsa supports four clients locally.

## Input guidance

- **Keyboard:** one shared physical keyboard is one Nucleus keyboard player.
- **Multiple keyboards/mice:** requires separate physical devices and Proto Input routing; a single keyboard cannot be divided into four independent devices.
- **XInput:** preferred first test for Xbox-compatible controllers.
- **DirectInput:** exposed for wheels/pedals and DInput controllers, but per-device isolation and force feedback are driver/game dependent and unverified.
- **PlayStation pads:** if the game/Nucleus path does not see them as XInput, use a supported XInput translation layer and avoid duplicate native + emulated devices.

The handler deliberately leaves Goldberg/Steam emulation disabled. Native LAN and legitimate multi-client launch must be tested first. Do not replace Steam API DLLs or bypass DRM.

## Install

1. Close Nucleus Co-op.
2. Copy `AssettoCorsa4PLAN.js` into `NucleusCoop/handlers/`.
3. Refresh/restart Nucleus and add `acs.exe` from the Steam Assetto Corsa folder.
4. Begin with one instance, then two.
5. Assign input devices in Nucleus.
6. Start a simple LAN server separately and manually join each client.
7. Only test clients 3 and 4 after the two-client LAN and input-isolation tests pass.

For Nucleus versions supporting handler drag-and-drop, dropping the .js file onto the Nucleus window can also start the import flow.

## Two monitors

Nucleus controls the actual screen layout. Assign players 1 and 2 to monitor 1 and players 3 and 4 to monitor 2. The handler's `playersPerMonitor=2` is only metadata; choose the layout in Nucleus.

## Why this handler is conservative

The official Nucleus development guide recommends proving multiple instances launch before testing connectivity, and testing input restrictions only after that. XInput is generally easier to isolate than DirectInput; DInput isolation is limited. The current handler therefore does not kill mutexes, rename executables, or enable Goldberg without evidence.

## Test matrix

See [docs/TEST-MATRIX.md](docs/TEST-MATRIX.md). Record the Nucleus version, controller/wheel models, AC client logs, server logs and exact error messages. Do not mark untested features as working.

## References

- https://splitscreen.me/docs/create-handlers/
- https://splitscreen.me/docs/proto/
- https://github.com/SplitScreen-Me/splitscreenme-nucleus/releases

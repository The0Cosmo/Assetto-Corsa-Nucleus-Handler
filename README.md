# Assetto Corsa Nucleus Co-op Handler

Experimental handler project for the Steam edition of Assetto Corsa.

## Current status

**Development scaffold — not yet verified as a working 2-player or 4-player setup.**

The handler advertises up to four instances and two players per monitor as Nucleus layout metadata. Nucleus does not create local multiplayer inside Assetto Corsa. Each game instance must connect to the same Assetto Corsa LAN/dedicated server and the server must accept multiple distinct clients from this one PC.

The critical unknowns are:
1. Whether the Steam build can launch multiple legitimate clients concurrently.
2. Whether each client can authenticate/connect to one local server.
3. Whether controller and keyboard devices are isolated per instance.
4. Whether CSP/Pure and the user's mod set remain stable with multiple clients.

## Input configuration

- **Keyboard/mouse:** one standard keyboard player.
- **Multiple keyboards/mice:** enabled for Proto Input. Requires physically distinct devices; one keyboard cannot act as four separate keyboards.
- **XInput:** enabled for Xbox-compatible controllers. This is the preferred controller path.
- **DirectInput:** visible/enabled for device discovery, including compatible wheels. Per-instance isolation and force feedback are not guaranteed; test each wheel and pedal set separately.
- **PlayStation controllers:** use an XInput translation layer such as DS4Windows if needed, and avoid double input by hiding the native device when appropriate.

The handler uses the documented Proto Input pattern: enable multiple keyboard/mouse selection and explicitly disable deprecated legacy keyboard/mouse hooks. See the Proto Input documentation linked below.

## Install

1. Close Nucleus Co-op.
2. Copy `AssettoCorsa4PLAN.js` into `NucleusCoop/handlers/`.
3. Start Nucleus and use **Search Game** / refresh.
4. Add the executable `acs.exe` from the Steam Assetto Corsa folder.
5. Start with one instance, then two.
6. Assign separate controllers or physical keyboard/mouse devices to each instance.
7. For multiple keyboards/mice, wait until windows are arranged and press **End** to lock input if required by the Nucleus setup.
8. Join the same LAN server manually from each AC client.

## Four-player / two-monitor layout

Nucleus UI controls the actual screen layout. Assign players 1 and 2 to monitor 1 and players 3 and 4 to monitor 2. `MaxPlayersOneMonitor = 2` is descriptive metadata; it does not force the layout.

## Do not bypass Steam protection

This project does not replace Steam API DLLs, remove DRM, or enable Goldberg emulation. If Steam prevents a second legitimate client from launching, stop and record the error. Do not download replacement Steam DLLs or use DRM-removal patches.

## Test order

See [docs/TEST-MATRIX.md](docs/TEST-MATRIX.md). Do not test four clients until the two-client LAN test and input isolation pass.

## References

- [Nucleus handler API](https://www.splitscreen.me/docs/handler-api/)
- [Nucleus Proto Input guide](https://www.splitscreen.me/docs/proto/)
- [Nucleus handler development guide](https://www.splitscreen.me/docs/create-handlers/)
- [Nucleus usage guide](https://www.splitscreen.me/docs/usage/)
- [Assetto Corsa server setup](https://assettoserver.org/docs/next/intro/)

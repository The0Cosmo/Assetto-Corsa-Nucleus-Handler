# Assetto Corsa — Nucleus Co-op Handler

**Repository:** [The0Cosmo/Assetto-Corsa-Nucleus-Handler](https://github.com/The0Cosmo/Assetto-Corsa-Nucleus-Handler)  
**Development branch:** `develop/handler-v0.1`  
**Status:** experimental; static validation and simulation run in CI, but live game/device tests are still required.

## Goal

Run up to four independent Assetto Corsa clients through Nucleus Co-op on one Windows PC, with two clients on each of two monitors. The target is a configurable mix of keyboard/mouse, XInput controllers, DirectInput gamepads and steering wheels.

**Important:** Nucleus' player-count fields only describe the handler's layout metadata. They do not add split-screen or multiplayer to Assetto Corsa. Each client must connect to the same LAN/dedicated Assetto Corsa server. The game, Steam, server and input hardware must all allow the intended setup.

## Configure from Nucleus

After importing the handler, open its game options. You can independently select:

| Option | Use |
|---|---|
| Multiple keyboards and mice | Enables Proto Input keyboard/mouse routing for separate physical devices |
| XInput controller routing | Enables Xbox/XInput gamepad routing |
| DirectInput device mode | Native for wheels/pedals/shifters; translate to XInput for generic DirectInput pads; or disabled |
| OpenXinput | Optional virtual XInput layer |
| Proto Input focus hooks | Helps background instances keep receiving their assigned input |
| Launch delay | Gives the PC time to initialize Content Manager/CSP/game clients between launches |

Recommended starting setup:
- Keyboard/mouse: **Enabled** only when using a keyboard/mouse player or separate physical devices.
- XInput: **Enabled** for Xbox-style controllers.
- DirectInput: **Native (wheels/pedals)** for wheels, pedals and shifters. Select **Translate to XInput** for generic DirectInput gamepads instead. These modes are mutually exclusive. Translation automatically enables the XInput receiving hook even if the standalone XInput option is disabled.
- OpenXinput and focus hooks: keep their default values for the first test; change one option at a time when diagnosing a device.
- Launch delay: **12000 ms** initially. Increase it if later clients fail during startup.

Nucleus device selection still matters: assign each controller or physical keyboard/mouse to the intended player before starting the game.

## Device limitations

- One physical keyboard is one shared input device. It cannot be split into four independent keyboards.
- Multiple keyboard/mouse players require separate physical devices and Proto Input routing.
- XInput is the first controller mode to test for Xbox-compatible gamepads.
- Native DirectInput mode is intended for compatible wheels/pedals/shifters. Per-instance isolation and force feedback depend on the wheel driver and Assetto Corsa; they are not yet certified.
- DirectInput-to-XInput translation is intended for generic gamepads, not steering wheels. Do not choose it when the same player needs native wheel force feedback.
- PlayStation controllers may need an XInput translation layer such as DS4Windows. Avoid exposing both the native and translated device if that causes double input.
- The handler cannot turn one device into four separate physical devices.

See [docs/DEVICE-CONFIGURATION.md](docs/DEVICE-CONFIGURATION.md).

## Install the source handler

1. Close Nucleus Co-op.
2. Copy `AssettoCorsa4PLAN.js` into `NucleusCoop/handlers/`.
3. Restart/refresh Nucleus and add the Steam game's `acs.exe` if asked.
4. Start with one instance, assign one device and check steering/throttle/brake.
5. Then test two instances with two independent inputs.
6. Only after two clients pass the same-server test should you attempt four.

## Four players on two monitors

Nucleus controls the actual window layout. In its player setup, place P1/P2 on monitor 1 and P3/P4 on monitor 2. `MaxPlayersOneMonitor = 2` is only a layout hint; it does not force the layout. Use windowed/borderless mode as required by the Nucleus arrangement.

## Separate configuration and shared mod folders

The handler gives instances separate Nucleus Documents environments for per-player Assetto Corsa settings and controls. The game/mod install is shared through symlink mode to avoid copying the large `content`, `extension`, SRP and Pure folders four times. Do not change or update mods while a multi-instance session is running.

## Multiplayer prerequisites and Steam

The handler does not replace Steam API DLLs, remove DRM, enable Goldberg emulation or patch game files. If Steam or the game refuses a second legitimate client, stop and capture the message/logs. Do not use replacement Steam DLLs or DRM-removal patches to force extra copies.

See [docs/MULTIPLAYER-PREREQUISITES.md](docs/MULTIPLAYER-PREREQUISITES.md).

## Build the importable .nc

GitHub Actions uses the Nucleus DevTools CLI to lint, simulate and package the handler using the official `.nc` package layout. The workflow uploads:
- `AssettoCorsa4PLAN.nc`
- `AssettoCorsa4PLAN.jpeg` cover artwork
- the package's companion scripts

Open the repository's **Actions → Validate and package → latest successful run → Artifacts** and download `AssettoCorsa4PLAN-package`. Do not rename an arbitrary ZIP to `.nc`; use the generated package.

The cover is a separate Nucleus UI asset. After extracting the artifact, run:
```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\AssettoCorsa4PLAN\Install-Cover.ps1
```
Or pass the Nucleus root with `-NucleusRoot "C:\\Path\\To\\NucleusCoop"`.

See [docs/TEST-PLAN.md](docs/TEST-PLAN.md) and [docs/TEST-MATRIX.md](docs/TEST-MATRIX.md). Do not mark live tests as passed unless they were performed on the target PC with the actual devices.

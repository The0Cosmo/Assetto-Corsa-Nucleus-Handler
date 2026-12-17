# Assetto Corsa — Nucleus Co-op Handler

**Repository:** [The0Cosmo/Assetto-Corsa-Nucleus-Handler](https://github.com/The0Cosmo/Assetto-Corsa-Nucleus-Handler)  
**Development branch:** `develop/handler-v0.1`  
**Status:** experimental; static validation and simulation run in CI, but live game/device tests are still required.

## Goal

Run up to four independent Assetto Corsa clients through Nucleus Co-op on one Windows PC, with two clients on each of two monitors. The target is a configurable mix of keyboard/mouse, XInput controllers, DirectInput gamepads and steering wheels.

**Important:** Nucleus' player-count fields only describe the handler's layout metadata. They do not add split-screen or multiplayer to Assetto Corsa. Each client must connect to the same LAN/dedicated Assetto Corsa server. The game, Steam, server and input hardware must all allow the intended setup.

**Launch and window handling:** Nucleus asks you to select the Content Manager executable once (the file picker accepts any `.exe` name, including `Content Manager.exe` or `ContentManager.exe`). It starts that launcher but tracks **`acs.exe`**, the actual Assetto Corsa game process. `SupportsPositioning = true` explicitly enables Nucleus to resize and move the detected game window into the player's assigned screen area. In the Nucleus window-selection setting you can choose automatic detection or force the manual process picker. The manual picker lists processes by PID and process name: choose **`acs`**, not Content Manager. After opening Content Manager, Nucleus waits the configured session-start delay so you can choose car/track/session and click Go/Drive; it then detects the game process. These behaviors use Nucleus' normal launcher/process-selection flow, like the Minecraft workflow, but live testing is still required.

## Configure from Nucleus

After importing the handler, open its game options. You can independently select:

| Option | Use |
|---|---|
| Multiple keyboards and mice | Enables Proto Input keyboard/mouse routing for separate physical devices |
| XInput controller routing | Enables Xbox/XInput gamepad routing |
| DirectInput device mode | Native for wheels/pedals/shifters; translate to XInput for generic DirectInput pads; or disabled |
| OpenXinput | Optional virtual XInput layer |
| Proto Input focus hooks | Helps background instances keep receiving their assigned input |
| Delay between client launches | Wait between player launches; unit is seconds |
| Time to start a session in Content Manager | Lets you choose the car, track and session before Nucleus searches for `acs.exe` |
| Game window selection | Automatic detection of `acs.exe` or the manual Nucleus process picker |

Recommended starting setup:
- Keyboard/mouse: **Enabled** only when using a keyboard/mouse player or separate physical devices.
- XInput: **Enabled** for Xbox-style controllers.
- DirectInput: **Native (wheels/pedals)** for wheels, pedals and shifters. Select **Translate to XInput** for generic DirectInput gamepads instead. These modes are mutually exclusive. Translation automatically enables the XInput receiving hook even if the standalone XInput option is disabled.
- OpenXinput and focus hooks: keep their default values for the first test; change one option at a time when diagnosing a device.
- Delay between client launches: **12 seconds** initially. This setting is in seconds, not milliseconds.
- Time to start a session in Content Manager: **30 seconds** initially; increase to 45–60 seconds if you need more time before pressing Go/Drive.
- Game window selection: **Automatic (detect acs.exe)** initially. Choose **Manual (choose acs.exe)** to open the Nucleus process picker for every player.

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
2. Import the `.nc` package, or copy `AssettoCorsa4PLAN.js` into `NucleusCoop/handlers/` and refresh Nucleus.
3. When Nucleus asks for the game executable, select the Steam installation's `acs.exe` (this is the actual game process Nucleus arranges).
4. When Nucleus asks for the launcher executable, select the Content Manager `.exe` file. The picker accepts either common filename; do not choose `acs.exe` here.
5. In Nucleus game options, start with **Automatic (detect acs.exe)**. The automatic mode detects a new, unassigned `acs.exe`; the **Manual** mode forces Nucleus' process picker.
6. Start one player. Content Manager opens. Choose car, track and session, then click Go/Drive. Nucleus waits the configured time (30 seconds by default) and searches for `acs.exe`.
7. In manual mode, select the `acs` process in the Nucleus list, not Content Manager. The list identifies processes by PID/name rather than showing live window thumbnails. In automatic mode, if the process cannot be found, Nucleus falls back to the process picker.
8. Confirm that the actual Assetto Corsa window is resized and moved to that player's assigned area. Only then test two instances.

## Four players on two monitors

Nucleus controls the actual window layout, as with other supported handlers such as Minecraft. In its player setup, assign P1/P2 to monitor 1 and P3/P4 to monitor 2. The handler sets `Game.SupportsPositioning = true`, so after the process is attached Nucleus can resize and move the **Assetto Corsa `acs.exe` windows**, not the Content Manager launcher windows. `MaxPlayersOneMonitor = 2` is only a layout hint; the final assignment is made in Nucleus' player/layout screen. Use windowed/borderless mode as required by the Nucleus arrangement.

## Separate configuration and shared mod folders

The handler gives each player a separate Nucleus environment. On first use it seeds Content Manager settings from `%LOCALAPPDATA%\\AcTools Content Manager` into that player's isolated AppData, and copies `Documents\\Assetto Corsa` for per-player controls/settings. Later launches keep each player's own copy so one player's changes do not overwrite another's. The game/mod installation remains shared through symlinks to avoid copying large `content`, `extension`, SRP and Pure folders four times. Do not update mods while a multi-instance session is running.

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

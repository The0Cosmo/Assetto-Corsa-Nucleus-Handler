# Review — AssettoCorsa4P USB Package

## Verified from the uploaded archive
- Outer ZIP opens and all six entries pass size and CRC checks.
- Nested `.nc` is also a valid ZIP and all five entries pass size and CRC checks.
- Nested files: `handler.js`, cover JPEG, README and cover-install PowerShell script.
- Handler parses as JavaScript and uses ES5-compatible syntax.
- Empty options fall back to defaults; the default simulation gives 12,000 ms between launcher starts and 30 seconds before process capture.
- A custom-option simulation gives 20,000 ms launch spacing, 45-second process-capture delay, DInput-to-XInput redirection enabled, and manual process selection enabled.

## Defects corrected
### Launcher selection string
The uploaded handler used `Game.LauncherExe = "NucleusDefined"`. Nucleus documentation shows the user-selectable format as `"gamelauncher.exe|NucleusDefined"`. The packaged handler now uses `"Content Manager.exe|NucleusDefined"` so Nucleus can prompt for the locally installed Content Manager executable.

### Launch-delay units
The UI correctly labels the spacing option in seconds, but `Game.PauseBetweenStarts` is documented in milliseconds. The uploaded code passed 12 directly, creating a 12 ms gap instead of 12 seconds. The corrected handler multiplies the selected seconds by 1,000 for both the default and custom option.

## Still unverified on a real PC
- Whether multiple Content Manager/Assetto Corsa clients can start concurrently with the installed Steam build.
- Whether each client can join the same LAN/dedicated server.
- Whether Nucleus attaches and positions each `acs.exe` window correctly.
- Whether XInput, native DirectInput wheels/pedals, and multiple physical keyboards/mice remain isolated per player.
- Whether CSP/Pure and the user's mod setup remain stable with concurrent clients.

Nucleus launches and arranges instances; it does not add native multiplayer to Assetto Corsa. Each client must connect to the same server. Do not replace Steam DLLs, remove DRM, or use Steam-emulation workarounds. Stop and record the error if Steam prevents a legitimate second client from starting.

## References
- Nucleus handler development guide: https://www.splitscreen.me/docs/create-handlers/
- Nucleus Proto Input guide: https://www.splitscreen.me/docs/proto/
- Assetto Corsa server setup: https://assettoserver.org/docs/next/intro/

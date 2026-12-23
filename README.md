# Assetto Corsa LAN for Nucleus Co-op

Experimental handler for the Steam edition of Assetto Corsa (`acs.exe`, app 244210). Targets [Nucleus Co-op v2.4.2](https://github.com/SplitScreen-Me/splitscreenme-nucleus/tree/v2.4.2).

[Download the USB ZIP](packages/AssettoCorsa4P_USB_PACKAGE/AssettoCorsa4P_USB_PACKAGE.zip) · [Guida in italiano](packages/AssettoCorsa4P_USB_PACKAGE/LEGGIMI.txt) · [Test matrix](docs/TEST-MATRIX.md)

**Start with one player.** The handler configures windows, player profiles and input routing. Multiplayer requires a separate LAN server that accepts each client. Two and four concurrent clients still need testing on Windows.

## Choose one launch method

| Import this file | Use it when |
| --- | --- |
| `AssettoCorsa4PLAN.nc` | You want to choose a session in Content Manager (CM). Start here for initial setup. |
| `AssettoCorsa4PLAN-Direct.nc` | You already have a valid `cfg\race.ini` in each player's AC profile and want to start `acs.exe` directly. This avoids starting another CM window. |

Both variants have the same game name and GUID. **Install only one.** Back up existing handlers and profiles first. Move any manually installed copy of `AssettoCorsa4PLAN.js` out of the Nucleus handlers folder before importing. To switch variants, import the other package and replace the old handler. If an old profile lacks menu options, try a new profile with the same player nicknames.

1. Launch AC normally once, save video and control settings, then close AC and CM. Keep Steam running.
2. Extract the USB ZIP. Import the chosen `.nc` in Nucleus and add the Steam installation's `acs.exe`.
3. Give each player a distinct nickname, device and screen area. Start with one player.
4. For CM, select its installed executable when prompted. Select **Wait for OK** if setup takes time. Press Go/Drive in CM and confirm in Nucleus once the AC window appears. In Manual mode select the new `acs.exe` for that player. The default timed search starts after 30 seconds.
5. For Direct, check that the player's saved car, track and session are available. If AC exits immediately, check the player's `race.ini` and AC logs. Nucleus logs a missing file as `AC4P: missing race.ini`.
6. Press **End** (or your configured Nucleus lock key) after layout to lock routed inputs. Press it again to unlock. Test input and shutdown before adding a second player.

## Profiles and devices

- Nucleus seeds `Documents\Assetto Corsa` for each nickname on first use. With standard Windows paths, look under `%USERPROFILE%\NucleusCoop\<nickname>\Documents\Assetto Corsa`. Redirected Documents can change this location. Changes to the main profile do not refresh existing copies.
- **Fit game to player area** sets windowed mode and the assigned resolution in each existing Nucleus `cfg\video.ini`. Disable it to keep custom video settings. Game-root mods and content remain shared.
- CM uses the player's copy of `AppData\Local\AcTools Content Manager`. CM may forward a second launch to the running window. If that happens, stop and prepare each profile individually, check its saved session, then try Direct.
- Assign one XInput pad per player. Use native DirectInput for a wheel and pedals. Translation is for generic DirectInput pads. Force feedback and device isolation need physical testing.
- For a standard keyboard, disable **Multiple keyboards and mice**. For several keyboards, assign distinct physical devices. One keyboard cannot be divided among multiple players.

## Multiplayer limits

Join the same LAN server with separate accepted clients. If Steam or the server refuses a second client, stop and record the error. This handler does not emulate Steam, replace Steam DLLs or change authentication. Check two cars and isolated controls before testing four. Use the Nucleus layout UI to put P1/P2 on monitor 1 and P3/P4 on monitor 2.

See [build instructions](CONTRIBUTING.md) and [implementation notes](docs/PATCH-HARDENING.md) for the automated checks and their limits.

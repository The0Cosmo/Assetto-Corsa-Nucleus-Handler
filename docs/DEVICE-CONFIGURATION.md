# Device configuration guide

The handler exposes independent options in the Nucleus game settings. Configure devices in Nucleus' player setup as well; enabling an API in the handler does not assign a physical device by itself.

## Recommended input combinations

| Player hardware | Nucleus option | Expected route | Notes |
|---|---|---|---|
| Xbox controller | XInput Enabled | Proto Input XInput | Start here for gamepads |
| PlayStation controller | XInput Enabled + supported XInput translator | Virtual XInput | Avoid native + translated double input |
| Generic DirectInput gamepad | DirectInput: Translate to XInput | DInput redirection to XInput | Use only for gamepads; verify button mapping |
| Steering wheel + pedals | DirectInput: Native | Native DInput device hook | Test axes first, then FFB separately |
| Shifter/handbrake | DirectInput: Native | Native DInput | Device/driver dependent |
| One keyboard + mouse | Multiple keyboards and mice: Enabled | Proto Input KB/M | Shared physical input means one keyboard player |
| Two or more keyboards/mice | Multiple keyboards and mice: Enabled | Proto Input per-device routing | Requires separate physical hardware selected in Nucleus |

## Important DirectInput choice

Choose exactly one mode per test:
- **Native (wheels/pedals):** uses the DirectInput device hook. Use for steering wheels, pedals, shifters and handbrakes where native axes/FFB matter.
- **Translate to XInput (generic pads):** redirects supported DirectInput gamepads to XInput. This is not the recommended wheel mode.
- **Disabled:** turns off the DirectInput path.

Do not turn on DInput-to-XInput translation while expecting the same wheel to remain a native DirectInput device.

## Multiple keyboards and mice

A single USB/Bluetooth keyboard remains one physical keyboard. Proto Input can route distinct physical keyboards/mice when the hardware and Nucleus device picker expose them independently. Connect all devices before opening Nucleus; assign the physical devices to players; launch the clients; then use the configured Nucleus input lock toggle (END by default) if needed.

## Controller duplicates

If DS4Windows or another mapper creates a virtual XInput gamepad while the real controller remains visible, the game may receive both. Use the mapper's supported device-hiding method only when necessary and verify that Windows/Nucleus show a single intended controller per player.

## Wheel testing order

1. Start one Assetto Corsa client.
2. In AC controls, bind steering, throttle and brake.
3. Check that the values move smoothly and return to neutral.
4. Test shifter/handbrake if present.
5. Test force feedback separately at low strength.
6. Start a second client and verify that turning one wheel does not steer both cars.

Some wheel drivers expose one base plus multiple child devices; the handler cannot guarantee that all of them can be isolated independently. Save a working single-client AC control profile before testing multiple instances.


## Selecting and positioning the game window

Nucleus tracks the real game process, **`acs.exe`**, not Content Manager:
- **Automatic (detect acs.exe):** after the selected Content Manager launcher opens and the configured session-start delay expires, Nucleus searches for a new unassigned `acs.exe`. If it cannot find one, it falls back to its process picker.
- **Manual (choose acs.exe):** Nucleus always opens its process picker after the delay. Select the process named **acs**; do not select Content Manager. The stock Nucleus picker shows PID/process name rather than live window thumbnails.
- With `Game.SupportsPositioning = true`, Nucleus can resize and move the attached Assetto Corsa game window to the area assigned to that player. Set P1/P2 to monitor 1 and P3/P4 to monitor 2 in Nucleus' player layout.

Before each process search, Content Manager must have started the selected car/track/session and opened the actual AC game window. The session-start delay defaults to 30 seconds and can be increased to 45 or 60 seconds. The inter-client launch delay is separately configured in **seconds** (12 seconds by default).

## Per-player Content Manager configuration

With the Nucleus environment enabled, the handler copies `%LOCALAPPDATA%\\AcTools Content Manager` into each player's private AppData profile on first use. It also seeds `Documents\\Assetto Corsa` separately. Nucleus keeps each player's copied profile for subsequent launches rather than overwriting it on every run. The AC install and mod folders remain shared through symlinks.

# Staged validation plan

## Phase 0 — preserve the existing install

- Do not overwrite the user's Assetto Corsa mod folders or Content Manager configuration.
- Back up `Documents/Assetto Corsa/cfg` and the existing Nucleus handler folder.
- Close Assetto Corsa and Content Manager before importing or replacing the handler.

## Phase 1 — static checks

GitHub Actions runs Nucleus DevTools lint, four-player simulation, cover generation and .nc packaging. Fix all lint errors before proceeding. A simulation proves only that the handler loads and Nucleus' modeled setup completes; it does not start Assetto Corsa or verify devices.

## Phase 2 — one-client baseline

- Import handler and select `acs.exe`.
- Start exactly one instance.
- Verify controls in AC: keyboard, XInput pad or native DirectInput wheel.
- Save the working controls profile.

## Phase 3 — two-client technical test

- Start two instances with a 12–20 second delay.
- Confirm that Steam/game allows both legitimate clients to stay open.
- Join both clients to one simple LAN server.
- Verify both cars are visible and can drive.
- Verify each controller / wheel / keyboard controls only its intended client.

## Phase 4 — four-client test

- Do not proceed until Phase 3 passes.
- Start four clients with a 12–20 second launch delay.
- Join all four to the same server as distinct clients.
- Verify all input routes independently.
- Arrange P1/P2 on monitor 1 and P3/P4 on monitor 2 through Nucleus' layout UI.

## Phase 5 — graphics and mods

Add one variable at a time: CSP baseline, Pure weather, SRP map, then 2REAL traffic. Do not use traffic or AI when first proving local multiplayer. Stop after crashes or input bleed and capture logs.

## Evidence to collect

- Nucleus version and debug log
- Assetto Corsa version and exact startup result for each client
- Steam message, if any
- Server config and server log (remove public IPs/passwords before sharing)
- AC client logs
- Exact controller and wheel models and driver versions
- Whether axis isolation works and whether FFB works independently

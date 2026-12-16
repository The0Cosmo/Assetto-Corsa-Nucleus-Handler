# Multiplayer prerequisites

## What the handler does

Nucleus starts and arranges several processes and routes supported input. It does not add a local split-screen mode to Assetto Corsa. Each client must connect to the same Assetto Corsa LAN/dedicated server and be accepted as a distinct participant.

## Staged requirement

1. One client launches and connects to the server.
2. Two clients launch legitimately at the same time.
3. Both clients connect to the same server and see each other.
4. Each input device controls only its assigned client.
5. Three, then four clients launch and join as distinct participants.
6. Only after those pass should the two-monitor layout and graphics be tuned.

If step 2 fails, capture the Steam/game error and stop. If step 3 fails, diagnose the server/session identity and client logs before changing input hooks.

## Steam and account limitations

This project targets the Steam edition (App ID 244210) and uses the real `acs.exe`. The current handler deliberately leaves Goldberg/Steam emulation disabled and does not replace Steam API DLLs, remove DRM, alter account identity or circumvent game ownership checks.

Whether one Steam account/session can launch and authenticate multiple clients is a separate compatibility question. Do not assume Nucleus' four-player setting or four local windows means Steam will accept four connected clients. Use legitimate separate entitlements/accounts only where the game's and platform's terms require them.

## Server

Use a normal Assetto Corsa dedicated/LAN server supported by the game. Keep the server process separate from the Nucleus player instances. Configure the track, layout, car entries, session and port/firewall rules using the server's own documentation. Start with a simple stock track and car before testing SRP, traffic, CSP or Pure.

A server can be local to the same PC or another PC on the LAN, but network/firewall rules and server slots must allow the intended number of driver clients. The server process itself is not a player client.

## Performance

Four Assetto Corsa clients are significantly heavier than one. On a PC with 16 GB RAM and an RTX 4070, begin with low resolution per client, low reflections, low mirrors, no AI/traffic, and disable extra CSP effects for the baseline. Add Pure, SRP and traffic one at a time after the four-client baseline works. Monitor GPU memory, system RAM, CPU load and frame pacing.

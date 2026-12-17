Assetto Corsa 4P Nucleus handler companion assets

- AssettoCorsa4PLAN.jpeg is the Nucleus game cover. The CI package workflow generates it.
- Run Install-Cover.ps1 after extracting the .nc artifact if Nucleus does not show the cover automatically.
- The installer copies the cover to <NucleusRoot>\gui\covers\AssettoCorsa4PLAN.jpeg.
- No game DLLs, Steam API replacements or proprietary game files are included.


Launch behavior:
- Nucleus launches the user's selected Content Manager executable.
- The game process tracked and arranged by Nucleus remains acs.exe, not the Content Manager window.
- Configure Content Manager with the correct Assetto Corsa root and mods before starting a session.
- Multiple independent Content Manager/game instances still need a live test on the target PC.

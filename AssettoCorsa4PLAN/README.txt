Assetto Corsa 4P Nucleus handler companion assets

- AssettoCorsa4PLAN.jpeg is the Nucleus game cover. The CI package workflow generates it.
- Run Install-Cover.ps1 after extracting the .nc artifact if Nucleus does not show the cover automatically.
- The installer copies the cover to <NucleusRoot>\gui\covers\AssettoCorsa4PLAN.jpeg.
- No game DLLs, Steam API replacements or proprietary game files are included.


Launch behavior:
- Nucleus asks once for the user's Content Manager `.exe` (any executable filename is accepted).
- The game process tracked and arranged by Nucleus remains `acs.exe`, not Content Manager.
- Automatic mode detects an unassigned `acs.exe`; Manual mode forces the Nucleus process picker (select `acs`, not Content Manager).
- `SupportsPositioning` is enabled so Nucleus can resize and place the attached game window.
- The handler copies `%LOCALAPPDATA%\\AcTools Content Manager` and `Documents\\Assetto Corsa` to each player's private Nucleus profile on first use.
- The session-start delay is 30 seconds by default; the delay between players is 12 seconds. Both values are seconds.
- Multiple independent Content Manager/game instances still need a live test on the target PC.

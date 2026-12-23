# Runtime checks and compatibility

The reference is [Nucleus Co-op v2.4.2, commit 3d22c0e](https://github.com/SplitScreen-Me/splitscreenme-nucleus/tree/3d22c0e8a6dd624f08a5cce286cd594c8abf264d). Earlier package instructions described milliseconds and a fixed launcher filter. Those instructions are obsolete for this version.

## Timing and launcher

- [GenericGameHandler.cs](https://github.com/SplitScreen-Me/splitscreenme-nucleus/blob/v2.4.2/Master/NucleusGaming/Coop/Generic/GenericGameHandler.cs#L2197-L2272) calls `TimeSpan.FromSeconds` for both delays. The previous default of 12000 could pause setup for 3 hours and 20 minutes. A positive Nucleus profile launch delay overrides the handler. Nucleus also [sleeps after the last client](https://github.com/SplitScreen-Me/splitscreenme-nucleus/blob/v2.4.2/Master/NucleusGaming/Coop/Generic/GenericGameHandler.cs#L2694-L2701), so the handler clears that final pause.
- [PlayerOptionsControl.cs](https://github.com/SplitScreen-Me/splitscreenme-nucleus/blob/v2.4.2/Master/NucleusGaming/Controls/PlayerOptionsControl.cs#L81-L130) falls back to the first list item. The menus now put 12 and 30 first. Valid saved choices, including 8 and 15, still work. Missing and malformed values use the menu defaults.
- [Prompt.cs](https://github.com/SplitScreen-Me/splitscreenme-nucleus/blob/v2.4.2/Master/NucleusGaming/Forms/Prompt.cs#L82-L103) filters on the entire filename before the pipe. Bare `NucleusDefined` accepts renamed CM executables. Nucleus writes the selection back to the installed script. Reimport to reset it if CM moves.
- **Wait for OK** uses the built-in prompt and clears the timed delay. Automatic search looks for an unassigned `acs.exe`. Manual selection is independent of the wait setting.

## Profiles, video and input

- [Content Manager](https://github.com/gro-ove/actools/blob/master/AcManager/EntryPoint.cs) accepts `--storage-location`. The argument points at the player's private CM folder. Its [startup code](https://github.com/gro-ove/actools/blob/master/AcManager/EntryPoint.AssembliesResolved.cs) can still forward subsequent launches to one running process. Direct mode skips CM and requires a prepared AC session for each player.
- The [AC video settings](https://github.com/gro-ove/actools/blob/master/AcManager.Tools/Helpers/AcSettings/VideoSettings.cs) use the VIDEO section. The handler sets custom windowed output only in the existing Nucleus profile. It leaves controls, session settings and the main Documents folder alone.
- [Device discovery](https://github.com/SplitScreen-Me/splitscreenme-nucleus/blob/v2.4.2/Master/NucleusGaming/Controls/SetupScreen/DevicesFunctions.cs#L103-L158) happens before Play. The XInput flag suppresses duplicate IG_ entries. The legacy custom DLL stays off. Each Play call recomputes Proto Input settings. Translation applies to DirectInput pads only. The standard keyboard has no raw device handles.
- Both launch variants share the same source. The [Nucleus importer](https://github.com/SplitScreen-Me/splitscreenme-nucleus/blob/v2.4.2/Master/NucleusCoopTool/Forms/DownloadPrompt.cs#L161-L328) expects a root handler.js, quoted game name and executable assignments, and an explicit directory entry for companion assets.

## Rollback

Close Nucleus and restore your backed-up handler and profiles. Keep a single installed copy of GUID `AssettoCorsa4PLAN`. Restore the player's previous video.ini if you want to undo window fitting. See the [test matrix](TEST-MATRIX.md) before reporting game compatibility.

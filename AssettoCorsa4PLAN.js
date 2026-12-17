/*
 * Assetto Corsa — Nucleus Co-op experimental LAN handler
 * Target: Steam Assetto Corsa (AppID 244210), launched through Content Manager.
 * Nucleus starts CM, then tracks acs.exe for window placement and input hooks.
 * CM multi-instance behavior and multiple AC clients joining one local server
 * are NOT verified. No Steam API DLLs are replaced; no DRM/emulation is used.
 */
Game.GameName = "Assetto Corsa (Content Manager - Experimental 4P)";
Game.GUID = "AssettoCorsa4PLAN";
Game.SteamID = "244210";

/* NucleusDefined prompts for the Content Manager executable on first setup. */
Game.ExecutableName = "acs.exe";
Game.LauncherExe = "Content Manager.exe|NucleusDefined";
Game.LauncherTitle = "Content Manager";

Game.MaxPlayers = 4;
Game.MaxPlayersOneMonitor = 2;

Game.UseNucleusEnvironment = true;
Game.DocumentsConfigPath = "Assetto Corsa";
Game.ForceDocumentsConfigCopy = true;
Game.SymlinkGame = false;

Game.HandlerInterval = 100;
Game.PauseBetweenStarts = 7000;

Game.SupportsKeyboard = true;
Game.KeyboardPlayerFirst = false;
Game.SupportsMultipleKeyboardsAndMice = true;

/* Proto Input replaces legacy keyboard/mouse hooks. */
Game.HookSetCursorPos = false;
Game.HookGetCursorPos = false;
Game.HookGetKeyState = false;
Game.HookGetAsyncKeyState = false;
Game.HookGetKeyboardState = false;
Game.HookFilterRawInput = false;
Game.HookFilterMouseMessages = false;
Game.HookUseLegacyInput = false;
Game.HookDontUpdateLegacyInMouseMsg = false;
Game.HookMouseVisibility = false;
Game.SendNormalMouseInput = false;
Game.SendNormalKeyboardInput = false;
Game.SendScrollWheel = false;
Game.ForwardRawKeyboardInput = false;
Game.ForwardRawMouseInput = false;
Game.HookReRegisterRawInput = false;
Game.HookReRegisterRawInputMouse = false;
Game.HookReRegisterRawInputKeyboard = false;
Game.DrawFakeMouseCursor = false;

/* XInput preferred; DInput available for compatible wheels. Isolation/FFB
   remain device- and driver-dependent and must be tested on the target PC. */
Game.Hook.XInputEnabled = true;
Game.Hook.DInputEnabled = true;
Game.Hook.DInputForceDisable = false;
Game.Hook.XInputReroute = false;
Game.UseDevReorder = false;
Game.UseX360ce = false;

Game.ProtoInput.XinputHook = true;
Game.ProtoInput.DinputDeviceHook = true;
Game.ProtoInput.RegisterRawInputHook = true;
Game.ProtoInput.GetRawInputDataHook = true;
Game.ProtoInput.MessageFilterHook = true;
Game.ProtoInput.GetCursorPosHook = true;
Game.ProtoInput.SetCursorPosHook = true;
Game.ProtoInput.GetKeyStateHook = true;
Game.ProtoInput.GetAsyncKeyStateHook = true;
Game.ProtoInput.GetKeyboardStateHook = true;
Game.ProtoInput.CursorVisibilityHook = true;
Game.ProtoInput.ClipCursorHook = true;
Game.ProtoInput.FocusHooks = true;

Game.LockInputAtStart = false;
Game.LockInputToggleKey = 0x23; // END
Game.ProtoInput.FreezeExternalInputWhenInputNotLocked = true;

Game.RequiresAdmin = false;
Game.LaunchAsDifferentUsers = false;

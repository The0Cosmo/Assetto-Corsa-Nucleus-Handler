/*
 * Assetto Corsa — Nucleus Co-op experimental LAN handler
 * Repository: The0Cosmo/Assetto-Corsa-Nucleus-Handler
 * Target: Steam Assetto Corsa (AppID 244210), acs.exe
 *
 * IMPORTANT:
 * This handler only starts and arranges game instances and routes supported input.
 * It does NOT add split-screen or multiplayer code to Assetto Corsa.
 * Every client must independently connect to the same AC dedicated/LAN server.
 *
 * Compatibility is unverified until tested on the user's actual PC.
 * Begin with ONE instance, then TWO. Do not start four before the two-client
 * same-server test and per-device input-isolation test pass.
 *
 * No Steam API DLLs are replaced, no DRM is removed, and no Goldberg/Steam
 * emulation is enabled by this handler.
 */

Game.GameName = "Assetto Corsa LAN (Experimental 4P)";
Game.GUID = "AssettoCorsa4PLAN";
Game.SteamID = "244210";
Game.ExecutableName = "acs.exe";

Game.MaxPlayers = 4;
Game.MaxPlayersOneMonitor = 2;

/* Assetto Corsa stores per-user controls/configuration under Documents.
   Nucleus should give each instance its own Documents environment. */
Game.UseNucleusEnvironment = true;
Game.DocumentsConfigPath = "Assetto Corsa";
Game.ForceDocumentsConfigCopy = true;

/* Keep the existing modded installation shared; never duplicate or rewrite
   the large content/extension folders for each instance. */
Game.SymlinkGame = false;

/* Standard handler launch pacing. */
Game.HandlerInterval = 100;
Game.PauseBetweenStarts = 7000;

/* Input: one normal keyboard player plus separately selectable physical
   keyboards/mice through Proto Input. One physical keyboard cannot be split
   between multiple instances. */
Game.SupportsKeyboard = true;
Game.KeyboardPlayerFirst = false;
Game.SupportsMultipleKeyboardsAndMice = true;

/* Proto Input replaces the legacy multi-keyboard/mouse hooks.
   The legacy hooks below must explicitly remain disabled. */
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

/* Controller visibility in Nucleus.
   XInput is the preferred isolation path for Xbox-compatible controllers.
   DInput is left enabled for device discovery (e.g. wheels), but Nucleus'
   per-device DInput isolation is limited and must be validated per device. */
Game.Hook.XInputEnabled = true;
Game.Hook.DInputEnabled = true;
Game.Hook.DInputForceDisable = false;
Game.Hook.XInputReroute = false;
Game.UseDevReorder = false;
Game.UseX360ce = false;

/* Proto Input device routing hooks. These are configuration hooks, not a
   guarantee that every wheel/FFB driver or game input API is isolated. */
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

/* Lock routed input after instances have started. END toggles lock/unlock. */
Game.LockInputAtStart = false;
Game.LockInputToggleKey = 0x23;
Game.ProtoInput.FreezeExternalInputWhenInputNotLocked = true;

/* No forced admin elevation and no different-Windows-user launch. */
Game.RequiresAdmin = false;
Game.LaunchAsDifferentUsers = false;

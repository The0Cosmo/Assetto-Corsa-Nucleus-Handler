/*
 * Assetto Corsa — Nucleus Co-op experimental LAN handler
 * Steam AppID: 244210 | Process: acs.exe
 *
 * IMPORTANT: This handler does not add multiplayer to Assetto Corsa.
 * Every client must independently join the same AC dedicated/LAN server.
 * Compatibility is unverified. Test 1 client, then 2, then 4.
 * No Steam API DLLs are replaced, no DRM is removed, and Goldberg is not enabled.
 *
 * USER CONFIGURATION — edit only this block first.
 */
var AC4P = {
    maxPlayers: 4,                 // Nucleus display maximum, not proof of 4P support
    playersPerMonitor: 2,          // display hint only
    keyboard: true,                // one shared physical keyboard
    keyboardFirst: false,
    multipleKeyboardsMice: true,   // separate physical devices; Proto Input required
    xinput: true,                  // Xbox/XInput gamepads
    directInput: true,             // compatible DInput wheels/pedals; isolation not guaranteed
    separateDocuments: true,       // per-instance Documents profile
    symlinkGame: true,             // avoids duplicating the large modded AC folder
    startDelayMs: 8000,
    focusHooks: false,             // enable only if background clients lose focus/input
    initHook: false                // enable only if duplicate-instance prevention is confirmed
};

Game.GameName = "Assetto Corsa LAN (Experimental 4P)";
Game.GUID = "AssettoCorsa4PLAN";
Game.SteamID = "244210";
Game.ExecutableName = "acs.exe";

Game.MaxPlayers = AC4P.maxPlayers;
Game.MaxPlayersOneMonitor = AC4P.playersPerMonitor;
Game.HandlerInterval = 100;
Game.PauseBetweenStarts = AC4P.startDelayMs;

/* AC stores controls and settings under Documents\Assetto Corsa.
   Nucleus' environment is intended to keep per-instance configuration separate. */
Game.UseNucleusEnvironment = AC4P.separateDocuments;
Game.DocumentsConfigPath = "Assetto Corsa";

/* The full game and mod installation is large. Symlink mode avoids four full copies.
   Do not manually edit the symlinked game content while sessions are running. */
Game.SymlinkGame = AC4P.symlinkGame;

/* One physical keyboard is shared input for one player. Multiple independent keyboards
   require separate hardware and Nucleus Proto Input; they are not created by this flag. */
Game.SupportsKeyboard = AC4P.keyboard;
Game.KeyboardPlayerFirst = AC4P.keyboardFirst;
Game.SupportsMultipleKeyboardsAndMice = AC4P.multipleKeyboardsMice;

/* Proto Input path: legacy keyboard/mouse hooks are deliberately disabled. */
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

/* Device discovery and routing. XInput is the first-choice controller path.
   DInput is exposed for wheels/pedals, but per-instance DInput routing and FFB
   must be validated on the actual device and driver. */
Game.Hook.XInputEnabled = AC4P.xinput;
Game.Hook.DInputEnabled = AC4P.directInput;
Game.Hook.DInputForceDisable = false;
Game.Hook.XInputReroute = false;
Game.UseDevReorder = false;
Game.UseX360ce = false;

Game.ProtoInput.XinputHook = AC4P.xinput;
Game.ProtoInput.DinputDeviceHook = AC4P.directInput;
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
Game.ProtoInput.FocusHooks = AC4P.focusHooks;

/* Leave input unlocked during setup. END toggles Nucleus input lock when ready. */
Game.LockInputAtStart = false;
Game.LockInputToggleKey = 0x23;
Game.ProtoInput.FreezeExternalInputWhenInputNotLocked = true;

/* Focus/init workarounds are opt-in. Avoid enabling unneeded hooks before a baseline test. */
Game.Hook.ForceFocus = AC4P.focusHooks;
Game.HookFocus = AC4P.focusHooks;
Game.HookInit = AC4P.initHook;

/* Deliberately no Goldberg/Steam emulation. First establish whether native LAN and
   legitimate Steam multi-client launch work. Never patch Steam API/DRM files. */

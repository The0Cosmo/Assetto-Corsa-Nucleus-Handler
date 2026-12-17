/* Assetto Corsa / Nucleus Co-op: experimental multi-client LAN handler.
 * Steam 244210, Content Manager launcher, acs.exe target. ES5 compatible.
 * No DRM circumvention. Multi-client authentication and input isolation
 * require validation on the target machine before claiming 2-4 players.
 */
var ACO = {
    yes: ["Enabled", "Disabled"],
    direct: ["Native (wheels/pedals)", "Translate to XInput (generic pads)", "Disabled"],
    start: ["8", "12", "16", "20", "30"],
    grab: ["15", "30", "45", "60"],
    windows: ["Automatic (detect acs.exe)", "Manual (choose acs.exe)"]
};
Game.AddOption("Multiple keyboards and mice", "Requires separate keyboards/mice and Proto Input.", "AC4P_MultipleKBM", ACO.yes, "Enabled");
Game.AddOption("XInput controller routing", "Route separately assigned XInput controllers.", "AC4P_XInput", ACO.yes, "Enabled");
Game.AddOption("DirectInput device mode", "Wheels/pedals use native mode; isolation and FFB are unverified.", "AC4P_DInputMode", ACO.direct, ACO.direct[0]);
Game.AddOption("OpenXinput", "Use OpenXinput when XInput receiver is enabled.", "AC4P_OpenXinput", ACO.yes, "Enabled");
Game.AddOption("Proto Input focus hooks", "Allow background sessions to receive isolated input.", "AC4P_FocusHooks", ACO.yes, "Enabled");
Game.AddOption("Delay between client launches (seconds)", "Time between launcher starts.", "AC4P_StartDelay", ACO.start, "12");
Game.AddOption("Time to start a session in Content Manager (seconds)", "Delay before searching for acs.exe.", "AC4P_ProcessGrabDelay", ACO.grab, "30");
Game.AddOption("Game window selection", "Select acs.exe manually if automatic discovery fails.", "AC4P_WindowMode", ACO.windows, ACO.windows[0]);
Game.GameName = "Assetto Corsa LAN (Experimental 4P)";
Game.GUID = "AssettoCorsa4PLAN";
Game.SteamID = "244210";
Game.ExecutableName = "acs.exe";
Game.LauncherExe = "Content Manager.exe|NucleusDefined";
Game.LauncherExeIgnoreFileCheck = true;
Game.RunLauncherAndExe = false;
Game.SupportsPositioning = true;
Game.MaxPlayers = 4;
Game.MaxPlayersOneMonitor = 2;
Game.HandlerInterval = 100;
Game.PauseBetweenStarts = 12000;
Game.PauseBetweenProcessGrab = 30;
Game.UseNucleusEnvironment = true;
Game.DocumentsConfigPath = "Assetto Corsa";
Game.DocumentsConfigPathNoCopy = false;
Game.ForceDocumentsConfigCopy = false;
Game.UserProfileConfigPath = "AppData\\Local\\AcTools Content Manager";
Game.UserProfileConfigPathNoCopy = false;
Game.ForceUserProfileConfigCopy = false;
/* Shared symlinks save disk space but do not isolate game-root mod writes. */
Game.SymlinkGame = true;
Game.SymlinkExe = false;
Game.SymlinkFolders = true;
Game.KeepSymLinkOnExit = false;
Game.ResetWindows = true;
Game.RefreshWindowAfterStart = true;
Game.SetTopMostAtEnd = true;
Game.RequiresAdmin = false;
Game.LaunchAsDifferentUsers = false;
Game.UseGoldberg = false;
Game.SupportsKeyboard = true;
Game.KeyboardPlayerFirst = false;
Game.SupportsMultipleKeyboardsAndMice = true;
var legacy = ["HookSetCursorPos", "HookGetCursorPos", "HookGetKeyState", "HookGetAsyncKeyState", "HookGetKeyboardState", "HookFilterRawInput", "HookFilterMouseMessages", "HookUseLegacyInput", "HookDontUpdateLegacyInMouseMsg", "HookMouseVisibility", "SendNormalMouseInput", "SendNormalKeyboardInput", "SendScrollWheel", "ForwardRawKeyboardInput", "ForwardRawMouseInput", "HookReRegisterRawInput", "HookReRegisterRawInputMouse", "HookReRegisterRawInputKeyboard", "DrawFakeMouseCursor"];
var i;
for (i = 0; i < legacy.length; i++) { Game[legacy[i]] = false; }
Game.Hook.XInputEnabled = false;
Game.Hook.XInputReroute = false;
Game.Hook.DInputEnabled = false;
Game.Hook.DInputForceDisable = false;
Game.Hook.CustomDllEnabled = false;
Game.UseDevReorder = false;
Game.UseX360ce = false;
Game.ProtoInput.InjectStartup = false;
Game.ProtoInput.InjectRuntime_RemoteLoadMethod = false;
Game.ProtoInput.InjectRuntime_EasyHookMethod = true;
Game.ProtoInput.InjectRuntime_EasyHookStealthMethod = false;
Game.ProtoInput.DontShowCursorWhenImageUpdated = false;
Game.ProtoInput.ClipCursorHookCreatesFakeClip = true;
Game.ProtoInput.MouseMoveFilter = false;
Game.ProtoInput.MultipleProtoControllers = false;
Game.ProtoInput.DinputHookAlsoHooksGetDeviceState = false;
Game.LockInputAtStart = false;
Game.LockInputSuspendsExplorer = true;
Game.LockInputToggleKey = 0x23;
Game.ProtoInput.FreezeExternalInputWhenInputNotLocked = true;
var keyboardHooks = ["RegisterRawInputHook", "GetRawInputDataHook", "MessageFilterHook", "GetCursorPosHook", "SetCursorPosHook", "GetKeyStateHook", "GetAsyncKeyStateHook", "GetKeyboardStateHook", "CursorVisibilityHook", "ClipCursorHook", "RawInputFilter", "MouseActivateFilter", "WindowActivateFilter", "WindowActvateAppFilter", "MouseWheelFilter", "MouseButtonFilter", "KeyboardButtonFilter", "SendMouseWheelMessages", "SendMouseButtonMessages", "SendMouseMovementMessages", "SendKeyboardButtonMessages"];
/* Set complete defaults even if the runtime has not invoked Play yet. */
for (i = 0; i < keyboardHooks.length; i++) { Game.ProtoInput[keyboardHooks[i]] = true; }
Game.ProtoInput.XinputHook = true;
Game.ProtoInput.UseOpenXinput = true;
Game.ProtoInput.DinputDeviceHook = true;
Game.ProtoInput.UseDinputRedirection = false;
Game.ProtoInput.FocusHooks = true;
Game.ForceProcessPick = false;
Game.Play = function () {
    var opts = (typeof Context !== "undefined" && Context && Context.Options) ? Context.Options : {};
    function choose(key, allowed, fallback) {
        var value = opts[key], j;
        for (j = 0; j < allowed.length; j++) { if (value === allowed[j]) { return value; } }
        return fallback;
    }
    var keyboard = choose("AC4P_MultipleKBM", ACO.yes, "Enabled") === "Enabled";
    var xbox = choose("AC4P_XInput", ACO.yes, "Enabled") === "Enabled";
    var direct = choose("AC4P_DInputMode", ACO.direct, ACO.direct[0]);
    var translated = direct === ACO.direct[1];
    var receiver = xbox || translated;
    Game.PauseBetweenStarts = Number(choose("AC4P_StartDelay", ACO.start, "12")) * 1000;
    Game.PauseBetweenProcessGrab = Number(choose("AC4P_ProcessGrabDelay", ACO.grab, "30"));
    Game.ForceProcessPick = choose("AC4P_WindowMode", ACO.windows, ACO.windows[0]) === ACO.windows[1];
    Game.SupportsMultipleKeyboardsAndMice = keyboard;
    for (var j = 0; j < keyboardHooks.length; j++) { Game.ProtoInput[keyboardHooks[j]] = keyboard; }
    Game.ProtoInput.XinputHook = receiver;
    Game.ProtoInput.UseOpenXinput = receiver && choose("AC4P_OpenXinput", ACO.yes, "Enabled") === "Enabled";
    Game.ProtoInput.DinputDeviceHook = direct === ACO.direct[0];
    Game.ProtoInput.UseDinputRedirection = translated;
    Game.ProtoInput.FocusHooks = choose("AC4P_FocusHooks", ACO.yes, "Enabled") === "Enabled";
};

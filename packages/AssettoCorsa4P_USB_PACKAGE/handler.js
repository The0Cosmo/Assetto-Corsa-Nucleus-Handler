/*
 * Assetto Corsa — Nucleus Co-op handler (experimental LAN multi-instance)
 * Steam AppID: 244210 | Launcher: Content Manager | Game process/window: acs.exe
 *
 * This handler does not add multiplayer to Assetto Corsa. Each client must
 * connect to the same LAN/dedicated server. Four clients are a target, not a
 * verified result. Do not bypass Steam protection or replace Steam API DLLs.
 *
 * Nucleus runs handlers in its JavaScript engine: keep this file ES5.
 */

/* -------------------------------------------------------------------------
   BASE SETTINGS — safe values for a modded install and a 2-monitor layout.
   The player-count fields are UI metadata only; Nucleus chooses the layout.
   ------------------------------------------------------------------------- */
var AC4P = {
    maxPlayers: 4,
    playersPerMonitor: 2,
    startDelaySeconds: 12,
    processGrabDelaySeconds: 30,
    separateDocuments: true,
    symlinkGame: true,
    symlinkFolders: true
};

/* -------------------------------------------------------------------------
   PER-GAME OPTIONS — these appear in the Nucleus game options screen.
   Defaults are chosen for mixed XInput controllers + native DirectInput wheels.
   ------------------------------------------------------------------------- */
var AC4P_YES_NO = ["Enabled", "Disabled"];
var AC4P_DINPUT_MODES = [
    "Native (wheels/pedals)",
    "Translate to XInput (generic pads)",
    "Disabled"
];
var AC4P_START_DELAYS = ["8", "12", "16", "20", "30"];
var AC4P_PROCESS_GRAB_DELAYS = ["15", "30", "45", "60"];
var AC4P_WINDOW_MODES = [
    "Automatic (detect acs.exe)",
    "Manual (choose acs.exe)"
];

Game.AddOption(
    "Multiple keyboards and mice",
    "Route separately assigned physical keyboards/mice through Proto Input. One physical keyboard cannot become four independent keyboards.",
    "AC4P_MultipleKBM",
    AC4P_YES_NO,
    "Enabled"
);
Game.AddOption(
    "XInput controller routing",
    "Enable per-instance Xbox/XInput controller routing. Nucleus assigns each selected controller index automatically.",
    "AC4P_XInput",
    AC4P_YES_NO,
    "Enabled"
);
Game.AddOption(
    "DirectInput device mode",
    "Native mode is for steering wheels, pedals and shifters. Translate to XInput is for generic DirectInput gamepads and replaces native DirectInput routing. Do not choose translation when you need a DirectInput wheel in that same instance.",
    "AC4P_DInputMode",
    AC4P_DINPUT_MODES,
    "Native (wheels/pedals)"
);
Game.AddOption(
    "OpenXinput",
    "Use the OpenXinput layer for standard XInput devices. Keep enabled for the normal Xbox-compatible controller path.",
    "AC4P_OpenXinput",
    AC4P_YES_NO,
    "Enabled"
);
Game.AddOption(
    "Proto Input focus hooks",
    "Keep enabled so background game instances can continue receiving their assigned input. Disable only to diagnose a focus-related problem.",
    "AC4P_FocusHooks",
    AC4P_YES_NO,
    "Enabled"
);
Game.AddOption(
    "Delay between client launches (seconds)",
    "Wait between starting each player's Content Manager instance. These values are seconds, not milliseconds.",
    "AC4P_StartDelay",
    AC4P_START_DELAYS,
    "12"
);
Game.AddOption(
    "Time to start a session in Content Manager (seconds)",
    "After opening Content Manager, Nucleus waits this long before searching for the new acs.exe game window. Use the time to select car, track and session, then press Go/Drive.",
    "AC4P_ProcessGrabDelay",
    AC4P_PROCESS_GRAB_DELAYS,
    "30"
);
Game.AddOption(
    "Game window selection",
    "Automatic detects an unassigned acs.exe process. Manual always opens Nucleus' process picker so you can select the acs.exe game process yourself.",
    "AC4P_WindowMode",
    AC4P_WINDOW_MODES,
    "Automatic (detect acs.exe)"
);

/* -------------------------------------------------------------------------
   NUCLEUS GAME METADATA AND FILE ISOLATION
   ------------------------------------------------------------------------- */
Game.GameName = "Assetto Corsa LAN (Experimental 4P)";
Game.GUID = "AssettoCorsa4PLAN";
Game.SteamID = "244210";
/* Nucleus asks for the Content Manager EXE once. No filename filter is used,
   because installs may call it Content Manager.exe or ContentManager.exe.
   The launcher starts CM; Nucleus tracks only acs.exe as the actual game. */
Game.ExecutableName = "acs.exe";
Game.LauncherExe = "Content Manager.exe|NucleusDefined";
Game.LauncherExeIgnoreFileCheck = true;
Game.RunLauncherAndExe = false;

/* Nucleus must actively position/resize the detected acs.exe main window.
   Do not position the Content Manager launcher window. */
Game.SupportsPositioning = true;

/* Let the user finish choosing car/track/session in Content Manager before
   Nucleus searches for the game process. This delay is in seconds. */
Game.PauseBetweenProcessGrab = AC4P.processGrabDelaySeconds;

Game.MaxPlayers = AC4P.maxPlayers;
Game.MaxPlayersOneMonitor = AC4P.playersPerMonitor;
Game.HandlerInterval = 100;
Game.PauseBetweenStarts = AC4P.startDelaySeconds * 1000; // handler API expects milliseconds.

/* Keep per-player Assetto Corsa settings/controls in separate Documents
   profiles and seed Content Manager's own settings into each Nucleus profile.
   Nucleus copies each path on first use; do not overwrite later player edits. */
Game.UseNucleusEnvironment = AC4P.separateDocuments;
Game.DocumentsConfigPath = "Assetto Corsa";
Game.DocumentsConfigPathNoCopy = false;
Game.ForceDocumentsConfigCopy = false;
Game.UserProfileConfigPath = "AppData\\Local\\AcTools Content Manager";
Game.UserProfileConfigPathNoCopy = false;
Game.ForceUserProfileConfigCopy = false;

/* AC + CSP/Pure/mod folders are large. Symlink folders instead of making
   several full copies. This means game-root files remain shared between
   instances; per-user controls/configs are isolated through Documents. */
Game.SymlinkGame = AC4P.symlinkGame;
Game.SymlinkExe = false;
Game.SymlinkFolders = AC4P.symlinkFolders;
Game.KeepSymLinkOnExit = false;

/* Nucleus arranges each window. Choose two players per monitor in its setup
   screen: P1/P2 on monitor 1 and P3/P4 on monitor 2. */
Game.ResetWindows = true;
Game.RefreshWindowAfterStart = true;
Game.SetTopMostAtEnd = true;

/* Do not request elevation or separate Windows accounts. */
Game.RequiresAdmin = false;
Game.LaunchAsDifferentUsers = false;
Game.UseGoldberg = false;

/* -------------------------------------------------------------------------
   INPUT DECLARATION
   ------------------------------------------------------------------------- */
Game.SupportsKeyboard = true;
Game.KeyboardPlayerFirst = false;
Game.SupportsMultipleKeyboardsAndMice = true;

/* Proto Input must replace the older Nucleus keyboard/mouse hooks.
   These deprecated hooks are explicitly disabled as required by its guide. */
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

/* Disable the legacy custom XInput/DirectInput routes. Proto Input owns
   controller routing below; do not combine both systems. */
Game.Hook.XInputEnabled = false;
Game.Hook.XInputReroute = false;
Game.Hook.DInputEnabled = false;
Game.Hook.DInputForceDisable = false;
Game.Hook.CustomDllEnabled = false;
Game.UseDevReorder = false;
Game.UseX360ce = false;

/* Proto Input injection defaults. Runtime EasyHook is the normal starting
   point; startup injection is a troubleshooting alternative, not enabled
   without evidence that AC needs it. */
Game.ProtoInput.InjectStartup = false;
Game.ProtoInput.InjectRuntime_RemoteLoadMethod = false;
Game.ProtoInput.InjectRuntime_EasyHookMethod = true;
Game.ProtoInput.InjectRuntime_EasyHookStealthMethod = false;

/* Keyboard/mouse hooks. The Nucleus options can disable this group without
   disabling controller support. Raw Input is the source Proto Input routes. */
Game.ProtoInput.RegisterRawInputHook = true;
Game.ProtoInput.GetRawInputDataHook = true;
Game.ProtoInput.MessageFilterHook = true;
Game.ProtoInput.GetCursorPosHook = true;
Game.ProtoInput.SetCursorPosHook = true;
Game.ProtoInput.GetKeyStateHook = true;
Game.ProtoInput.GetAsyncKeyStateHook = true;
Game.ProtoInput.GetKeyboardStateHook = true;
Game.ProtoInput.CursorVisibilityHook = true;
Game.ProtoInput.DontShowCursorWhenImageUpdated = false;
Game.ProtoInput.ClipCursorHook = true;
Game.ProtoInput.ClipCursorHookCreatesFakeClip = true;
Game.ProtoInput.RawInputFilter = true;
Game.ProtoInput.MouseMoveFilter = false;
Game.ProtoInput.MouseActivateFilter = true;
Game.ProtoInput.WindowActivateFilter = true;
Game.ProtoInput.WindowActvateAppFilter = true;
Game.ProtoInput.MouseWheelFilter = true;
Game.ProtoInput.MouseButtonFilter = true;
Game.ProtoInput.KeyboardButtonFilter = true;
Game.ProtoInput.SendMouseWheelMessages = true;
Game.ProtoInput.SendMouseButtonMessages = true;
Game.ProtoInput.SendMouseMovementMessages = true;
Game.ProtoInput.SendKeyboardButtonMessages = true;

/* Controller hooks: one controller per Nucleus player. With the default
   MultipleProtoControllers=false, Nucleus maps Player.GamepadId automatically.
   Native DirectInput mode is preferred for wheels to avoid translating them. */
Game.ProtoInput.XinputHook = true;
Game.ProtoInput.UseOpenXinput = true;
Game.ProtoInput.MultipleProtoControllers = false;
Game.ProtoInput.DinputDeviceHook = true;
Game.ProtoInput.DinputHookAlsoHooksGetDeviceState = false;
Game.ProtoInput.UseDinputRedirection = false;

/* Lock the real keyboard/mouse with END after Nucleus has arranged the
   instances. Proto Input then sends the selected/fake device input. */
Game.LockInputAtStart = false;
Game.LockInputSuspendsExplorer = true;
Game.LockInputToggleKey = 0x23;
Game.ProtoInput.FreezeExternalInputWhenInputNotLocked = true;
Game.ProtoInput.FocusHooks = true;

/* -------------------------------------------------------------------------
   OPTION APPLICATION — Nucleus calls Game.Play for the player setup.
   Keep the values defensive so older saved profiles fall back to defaults.
   ------------------------------------------------------------------------- */
Game.Play = function () {
    /* Missing or empty options (older saved profiles) fall back to defaults. */
    function opt(key, fallback) {
        var v = Context.Options[key];
        return (v === undefined || v === null || v === "") ? fallback : v;
    }

    var kbm = opt("AC4P_MultipleKBM", "Enabled");
    var xinput = opt("AC4P_XInput", "Enabled");
    var dinputMode = opt("AC4P_DInputMode", "Native (wheels/pedals)");
    var openXinput = opt("AC4P_OpenXinput", "Enabled");
    var focus = opt("AC4P_FocusHooks", "Enabled");
    var startDelay = opt("AC4P_StartDelay", "12");
    var processGrabDelay = opt("AC4P_ProcessGrabDelay", "30");
    var windowMode = opt("AC4P_WindowMode", "Automatic (detect acs.exe)");
    var kbmEnabled = (kbm !== "Disabled");
    var xinputEnabled = (xinput !== "Disabled");

    if (startDelay !== undefined && startDelay !== null && startDelay !== "") {
        var parsedDelay = parseInt(startDelay, 10);
        if (!isNaN(parsedDelay) && parsedDelay >= 8 && parsedDelay <= 30) {
            Game.PauseBetweenStarts = parsedDelay * 1000; // option is in seconds; API expects milliseconds.
        }
    }

    if (processGrabDelay !== undefined && processGrabDelay !== null && processGrabDelay !== "") {
        var parsedGrabDelay = parseInt(processGrabDelay, 10);
        if (!isNaN(parsedGrabDelay) && parsedGrabDelay >= 15 && parsedGrabDelay <= 60) {
            Game.PauseBetweenProcessGrab = parsedGrabDelay;
        }
    }

    /* Automatic mode follows the first unassigned acs.exe process. Manual
       mode forces Nucleus' process picker, where the user selects acs.exe. */
    Game.ForceProcessPick = (windowMode === "Manual (choose acs.exe)");

    /* Turning this off disables only keyboard/mouse routing. XInput and
       DirectInput settings remain independent. */
    Game.ProtoInput.RegisterRawInputHook = kbmEnabled;
    Game.ProtoInput.GetRawInputDataHook = kbmEnabled;
    Game.ProtoInput.MessageFilterHook = kbmEnabled;
    Game.ProtoInput.GetCursorPosHook = kbmEnabled;
    Game.ProtoInput.SetCursorPosHook = kbmEnabled;
    Game.ProtoInput.GetKeyStateHook = kbmEnabled;
    Game.ProtoInput.GetAsyncKeyStateHook = kbmEnabled;
    Game.ProtoInput.GetKeyboardStateHook = kbmEnabled;
    Game.ProtoInput.CursorVisibilityHook = kbmEnabled;
    Game.ProtoInput.ClipCursorHook = kbmEnabled;
    Game.ProtoInput.RawInputFilter = kbmEnabled;
    Game.ProtoInput.MouseActivateFilter = kbmEnabled;
    Game.ProtoInput.WindowActivateFilter = kbmEnabled;
    Game.ProtoInput.WindowActvateAppFilter = kbmEnabled;
    Game.ProtoInput.MouseWheelFilter = kbmEnabled;
    Game.ProtoInput.MouseButtonFilter = kbmEnabled;
    Game.ProtoInput.KeyboardButtonFilter = kbmEnabled;
    Game.ProtoInput.SendMouseWheelMessages = kbmEnabled;
    Game.ProtoInput.SendMouseButtonMessages = kbmEnabled;
    Game.ProtoInput.SendMouseMovementMessages = kbmEnabled;
    Game.ProtoInput.SendKeyboardButtonMessages = kbmEnabled;

    /* DInput-to-XInput redirection needs the XInput receiver even when the
       standalone XInput option is Disabled. Keep the two paths coherent. */
    var dinputTranslated = (dinputMode === "Translate to XInput (generic pads)");
    var xinputRouteEnabled = (xinputEnabled || dinputTranslated);
    Game.ProtoInput.XinputHook = xinputRouteEnabled;
    Game.ProtoInput.UseOpenXinput = (xinputRouteEnabled && openXinput !== "Disabled");

    /* The modes are mutually exclusive: native DInput for wheels/pedals,
       DInput-to-XInput for generic pads, or disabled. */
    Game.ProtoInput.DinputDeviceHook = (dinputMode === "Native (wheels/pedals)");
    Game.ProtoInput.UseDinputRedirection = dinputTranslated;
    Game.ProtoInput.DinputHookAlsoHooksGetDeviceState = false;

    Game.ProtoInput.FocusHooks = (focus !== "Disabled");
};

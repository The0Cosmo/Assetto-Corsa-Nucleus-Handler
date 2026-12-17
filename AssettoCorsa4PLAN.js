/*
 * Assetto Corsa — Nucleus Co-op handler (experimental LAN multi-instance)
 * Steam AppID: 244210 | Launcher: Content Manager | Game window process: acs.exe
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
    startDelayMs: 12000,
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
var AC4P_START_DELAYS = ["8000", "12000", "16000", "20000", "30000"];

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
    "Delay between client launches (milliseconds)",
    "Increase this if Content Manager, CSP or the PC need more time between Assetto Corsa instances.",
    "AC4P_StartDelay",
    AC4P_START_DELAYS,
    "12000"
);

/* -------------------------------------------------------------------------
   NUCLEUS GAME METADATA AND FILE ISOLATION
   ------------------------------------------------------------------------- */
Game.GameName = "Assetto Corsa LAN (Experimental 4P)";
Game.GUID = "AssettoCorsa4PLAN";
Game.SteamID = "244210";
/* Content Manager is the launcher; Nucleus follows acs.exe for the real game window. */
Game.ExecutableName = "acs.exe";
Game.LauncherExe = "Content Manager.exe|NucleusDefined";
Game.LauncherExeIgnoreFileCheck = true;
Game.RunLauncherAndExe = false;

Game.MaxPlayers = AC4P.maxPlayers;
Game.MaxPlayersOneMonitor = AC4P.playersPerMonitor;
Game.HandlerInterval = 100;
Game.PauseBetweenStarts = AC4P.startDelayMs;

/* AC stores controls and settings in Documents\Assetto Corsa.
   Nucleus gives each instance its own Documents profile. Do not force-copy
   settings every run: that could overwrite per-player control assignments. */
Game.UseNucleusEnvironment = AC4P.separateDocuments;
Game.DocumentsConfigPath = "Assetto Corsa";
Game.ForceDocumentsConfigCopy = false;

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
    var kbm = Context.Options["AC4P_MultipleKBM"];
    var xinput = Context.Options["AC4P_XInput"];
    var dinputMode = Context.Options["AC4P_DInputMode"];
    var openXinput = Context.Options["AC4P_OpenXinput"];
    var focus = Context.Options["AC4P_FocusHooks"];
    var startDelay = Context.Options["AC4P_StartDelay"];
    var kbmEnabled = (kbm !== "Disabled");
    var xinputEnabled = (xinput !== "Disabled");

    if (startDelay !== undefined && startDelay !== null && startDelay !== "") {
        var parsedDelay = parseInt(startDelay, 10);
        if (!isNaN(parsedDelay) && parsedDelay >= 8000 && parsedDelay <= 30000) {
            Game.PauseBetweenStarts = parsedDelay;
        }
    }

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

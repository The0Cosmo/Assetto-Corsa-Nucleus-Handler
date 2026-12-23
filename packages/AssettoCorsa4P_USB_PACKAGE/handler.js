/* Assetto Corsa LAN, Nucleus Co-op v2.4.2 (Jint ES5).
 * The package builder also generates the standalone acs.exe variant.
 * Install one variant only. Steam and server restrictions still apply.
 */
var useContentManager = true;

Game.GameName = "Assetto Corsa LAN (Experimental 4P)";
Game.GUID = "AssettoCorsa4PLAN";
Game.SteamID = "244210";
Game.ExecutableName = "acs.exe";
Game.MaxPlayers = 4;
Game.MaxPlayersOneMonitor = 2;
Game.Description = useContentManager
    ? "Close Content Manager first. Select its EXE when prompted, then start a session. Pick acs.exe if asked. If CM reuses its window, use the Direct handler with prepared race.ini files."
    : "Direct launch needs a working race.ini in each player's Documents/Assetto Corsa/cfg. Start with one player. Use separate nicknames and devices. Press End after the windows are ready.";

Game.UseNucleusEnvironment = true;
Game.DocumentsConfigPath = "Assetto Corsa";
Game.DocumentsConfigPathNoCopy = false;
Game.ForceDocumentsConfigCopy = false;
if (useContentManager) {
    // Nucleus saves the selected path by rewriting the next assignment.
    // A name before "|" would restrict the dialog to that exact filename.
    Game.LauncherExe = "NucleusDefined";
    Game.RunLauncherAndExe = false;
    Game.UserProfileConfigPath = "AppData\\Local\\AcTools Content Manager";
    Game.UserProfileConfigPathNoCopy = false;
    Game.ForceUserProfileConfigCopy = false;
}
// Nucleus prompts for an external launcher in the linked-instance path.
// Direct mode uses the original game without copying or modifying its files.
Game.SymlinkGame = useContentManager;
Game.SymlinkExe = false;
Game.SymlinkFolders = useContentManager;
Game.KeepSymLinkOnExit = false;
Game.RequiresAdmin = false;
Game.LaunchAsDifferentUsers = false;
Game.UseGoldberg = false;
Game.HandlerInterval = 100;
Game.SupportsPositioning = true;
Game.ResetWindows = true;
Game.RefreshWindowAfterStart = true;
Game.SetTopMostAtEnd = true;

// PlayerOptionsControl falls back to the FIRST list item on a new profile.
var choices = {};
function addChoice(key, title, description, values) {
    choices[key] = values;
    Game.AddOption(title, description, key, values, values[0]);
}
var yesNo = ["Enabled", "Disabled"];
var directModes = ["Native (wheels/pedals)", "Translate to XInput (generic pads)", "Disabled"];
var windowModes = ["Automatic (detect acs.exe)", "Manual (choose acs.exe)"];
var waitForOK = "Wait for OK";
addChoice("AC4P_MultipleKBM", "Multiple keyboards and mice", "Select separate physical devices. Disable for the standard keyboard.", yesNo);
addChoice("AC4P_XInput", "XInput controller routing", "Route assigned Xbox-compatible controllers.", yesNo);
addChoice("AC4P_DInputMode", "DirectInput device mode", "Use native for wheels. Translation is for generic pads only.", directModes);
addChoice("AC4P_OpenXinput", "OpenXinput", "Use OpenXinput when XInput routing is active.", yesNo);
addChoice("AC4P_FocusHooks", "Proto Input focus hooks", "Keep background sessions responsive.", yesNo);
addChoice("AC4P_StartDelay", "Delay between launches (seconds)", "Pause after attaching each client.", ["12", "8", "16", "20", "30"]);
if (useContentManager) {
    addChoice("AC4P_ProcessGrabDelay", "Wait for Content Manager", "Seconds before searching for acs.exe, or confirm when the game is open.", ["30", "15", "45", "60", waitForOK]);
}
addChoice("AC4P_WindowMode", "Game window selection", "If asked, select the new acs.exe process for this player.", windowModes);
addChoice("AC4P_FitWindow", "Fit game to player area", "Set windowed mode and resolution in the player's Nucleus copy of video.ini.", yesNo);

Game.SupportsKeyboard = true;
Game.KeyboardPlayerFirst = false;
// The setup screen discovers devices before Play. XInputEnabled also filters
// duplicate IG_ devices in the DirectInput list. No legacy DLL is installed.
Game.Hook.CustomDllEnabled = false;
Game.Hook.XInputEnabled = true;
Game.Hook.XInputReroute = false;
Game.Hook.DInputEnabled = false;
Game.Hook.DInputForceDisable = false;
Game.UseDevReorder = false;
Game.UseX360ce = false;
var legacy = [
    "HookSetCursorPos", "HookGetCursorPos", "HookGetKeyState", "HookGetAsyncKeyState",
    "HookGetKeyboardState", "HookFilterRawInput", "HookFilterMouseMessages", "HookUseLegacyInput",
    "HookDontUpdateLegacyInMouseMsg", "HookMouseVisibility", "SendNormalMouseInput",
    "SendNormalKeyboardInput", "SendScrollWheel", "ForwardRawKeyboardInput", "ForwardRawMouseInput",
    "HookReRegisterRawInput", "HookReRegisterRawInputMouse", "HookReRegisterRawInputKeyboard", "DrawFakeMouseCursor"
];
for (var i = 0; i < legacy.length; i++) {
    Game[legacy[i]] = false;
}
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
Game.LockInputSuspendsExplorer = false;
Game.LockInputToggleKey = 0x23;

var keyboardHooks = [
    "RegisterRawInputHook", "GetRawInputDataHook", "MessageFilterHook", "GetCursorPosHook",
    "SetCursorPosHook", "GetKeyStateHook", "GetAsyncKeyStateHook", "GetKeyboardStateHook",
    "CursorVisibilityHook", "ClipCursorHook", "RawInputFilter", "MouseActivateFilter",
    "WindowActivateFilter", "WindowActvateAppFilter", // Spelling in ProtoInputOptions.cs
    "MouseWheelFilter", "MouseButtonFilter", "KeyboardButtonFilter", "SendMouseWheelMessages",
    "SendMouseButtonMessages", "SendMouseMovementMessages", "SendKeyboardButtonMessages"
];

function applyOptions(options, player) {
    function choice(key) {
        var values = choices[key];
        var value = options && options[key];
        return values.indexOf(value) === -1 ? values[0] : value;
    }
    function enabled(key) {
        return choice(key) === "Enabled";
    }

    // GenericGameHandler passes BOTH delays to TimeSpan.FromSeconds.
    var grab = useContentManager ? choice("AC4P_ProcessGrabDelay") : "0";
    Game.PauseBetweenStarts = Number(choice("AC4P_StartDelay"));
    Game.PromptBeforeProcessGrab = grab === waitForOK;
    Game.PauseBetweenProcessGrab = Game.PromptBeforeProcessGrab ? 0 : Number(grab);
    Game.ForceProcessPick = choice("AC4P_WindowMode") === windowModes[1];

    var multiple = enabled("AC4P_MultipleKBM");
    Game.SupportsMultipleKeyboardsAndMice = multiple;
    Game.ProtoInput.FreezeExternalInputWhenInputNotLocked = multiple;
    // The standard keyboard has no raw device handles. Filtering its
    // messages like a raw keyboard would leave it without a device.
    var standard = player && player.IsKeyboardPlayer && !player.IsRawKeyboard && !player.IsRawMouse;
    var keyboard = multiple && !standard;
    for (var j = 0; j < keyboardHooks.length; j++) {
        Game.ProtoInput[keyboardHooks[j]] = keyboard;
    }
    var mode = choice("AC4P_DInputMode");
    var translated = mode === directModes[1] && (!player || player.IsDInput === true);
    var receiver = enabled("AC4P_XInput") || translated;
    Game.ProtoInput.XinputHook = receiver;
    Game.ProtoInput.UseOpenXinput = receiver && enabled("AC4P_OpenXinput");
    Game.ProtoInput.DinputDeviceHook = mode === directModes[0];
    Game.ProtoInput.UseDinputRedirection = translated;
    Game.ProtoInput.FocusHooks = enabled("AC4P_FocusHooks");
    return enabled("AC4P_FitWindow");
}

function configureProfile(ctx, fit) {
    // Never fall back to the real Documents folder or a shared game path.
    if (!ctx.DocumentsPlayer || !/\\NucleusCoop\\(?!\.{1,2}\\)[^\\/]+\\Documents\\$/i.test(ctx.DocumentsPlayer)) {
        return;
    }
    var cfg = ctx.DocumentsPlayer + "Assetto Corsa\\cfg\\";
    if (!useContentManager && !System.IO.File.Exists(cfg + "race.ini")) {
        ctx.Log("AC4P: missing race.ini in this Nucleus profile. Prepare a session before launching acs.exe directly.");
    }
    if (!fit || !(ctx.Width > 0 && ctx.Height > 0)) {
        return;
    }
    var video = cfg + "video.ini";
    if (!System.IO.File.Exists(video)) {
        ctx.Log("AC4P: no player video.ini. Save video settings in Assetto Corsa before using Fit game to player area.");
        return;
    }
    ctx.ModifySaveFile(video, video, Nucleus.SaveType.INI, [
        new Nucleus.IniSaveInfo("VIDEO", "FULLSCREEN", "0"),
        new Nucleus.IniSaveInfo("VIDEO", "INDEX", "0"),
        new Nucleus.IniSaveInfo("VIDEO", "WIDTH", String(ctx.Width)),
        new Nucleus.IniSaveInfo("VIDEO", "HEIGHT", String(ctx.Height))
    ]);
}

applyOptions(null);
Game.Play = function () {
    var ctx = typeof Context !== "undefined" ? Context : null;
    var fit = applyOptions(ctx && ctx.Options, typeof Player !== "undefined" ? Player : null);
    if (!ctx) {
        return;
    }
    // Nucleus also sleeps after the last client unless the delay is cleared.
    if (ctx.PlayerID + 1 === ctx.NumberOfPlayers) {
        Game.PauseBetweenStarts = 0;
    }
    if (useContentManager && Game.LauncherExe && ctx.EnvironmentPlayer) {
        ctx.StartArguments = '--storage-location="' + ctx.EnvironmentPlayer + Game.UserProfileConfigPath + '"';
    }
    configureProfile(ctx, fit);
};

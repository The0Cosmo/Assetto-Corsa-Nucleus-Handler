/*
 * Assetto Corsa — Nucleus Co-op experimental handler
 * Project: The0Cosmo/Assetto-Corsa-Nucleus-Handler
 * Steam AppID: 244210
 *
 * READ THIS FIRST:
 * This handler is a development baseline, not a verified 4-player solution.
 * It does not patch Steam/DRM, kill mutexes, or replace game DLLs.
 * A second client and same-PC LAN authentication must be proven before 4P.
 *
 * CONFIGURATION
 * Edit the switches below before importing. Nucleus itself handles player count,
 * screen layout and device assignment in its normal UI.
 */

// ---------- USER CONFIGURATION ----------
var AC4P_MAX_PLAYERS = 4;             // Nucleus display limit; not proof AC supports 4 clients
var AC4P_PLAYERS_PER_MONITOR = 2;     // UI hint only
var AC4P_ENABLE_KEYBOARD = true;      // one shared physical keyboard
var AC4P_KEYBOARD_FIRST = false;
var AC4P_ENABLE_XINPUT = true;        // Xbox/XInput gamepads
var AC4P_ENABLE_DINPUT = true;        // wheels / DirectInput devices; isolation may be limited
var AC4P_USE_NUCLEUS_DOCUMENTS = true;
var AC4P_USE_SYMLINKS = true;         // avoid four full copies of the large modded game
var AC4P_START_DELAY_MS = 8000;       // stagger launches
var AC4P_ENABLE_FOCUS_HOOKS = false;  // enable only if background instances lose input
var AC4P_ENABLE_INIT_HOOK = false;    // enable only if testing shows duplicate-instance guard
// ----------------------------------------

Game.GameName = "Assetto Corsa (Experimental LAN 4P)";
Game.GUID = "AssettoCorsaNucleus4P";
Game.SteamID = "244210";
Game.ExecutableName = "acs.exe";
Game.MaxPlayers = AC4P_MAX_PLAYERS;
Game.MaxPlayersOneMonitor = AC4P_PLAYERS_PER_MONITOR;

Game.HandlerInterval = 100;
Game.PauseBetweenStarts = AC4P_START_DELAY_MS;

// Steam install + Content Manager/CSP/Pure remain the user's existing install.
// Nucleus creates per-player copies of the Documents config to reduce collisions.
Game.UseNucleusEnvironment = AC4P_USE_NUCLEUS_DOCUMENTS;
Game.DocumentsConfigPath = "Assetto Corsa";
Game.DocumentsSavePath = "Assetto Corsa";
Game.SymlinkGame = AC4P_USE_SYMLINKS;

// Keyboard is a single shared physical device. Multiple independent keyboards
// require Proto Input and separate physical devices; that is a later tested profile.
Game.SupportsKeyboard = AC4P_ENABLE_KEYBOARD;
Game.KeyboardPlayerFirst = AC4P_KEYBOARD_FIRST;

// Expose both input APIs. Enabling DInput in Nucleus does not guarantee per-instance
// isolation for every wheel/pedal. Start testing with XInput controllers first.
Game.Hook.XInputEnabled = AC4P_ENABLE_XINPUT;
Game.Hook.DInputEnabled = AC4P_ENABLE_DINPUT;
Game.Hook.DInputForceDisable = false;

// Keep the standard Nucleus custom XInput restriction path available.
Game.Hook.CustomDllEnabled = true;
Game.Hook.XInputNames = ["xinput1_3.dll"];

// Focus and multi-instance hooks are intentionally off in the baseline.
// Toggle the configuration switches above only after a reproducible test failure.
Game.Hook.ForceFocus = AC4P_ENABLE_FOCUS_HOOKS;
Game.Hook.HookFocus = AC4P_ENABLE_FOCUS_HOOKS;
Game.HookInit = AC4P_ENABLE_INIT_HOOK;

// No Goldberg emulation by default: native LAN must be tested first, and Steam
// authentication requirements for multiple AC clients are not yet established.
// Never replace Steam API DLLs or use DRM-removal patches.

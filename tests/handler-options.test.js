const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const files = {
    CM: 'packages/AssettoCorsa4P_USB_PACKAGE/handler.js',
    Direct: 'AssettoCorsa4PLAN.js'
};

function load(variant = 'CM') {
    const menus = {};
    const game = {
        Hook: { CustomDllEnabled: true },
        ProtoInput: {},
        AddOption(title, description, key, values, initial) {
            assert.ok(!menus[key] && values.length && title && description);
            // PlayerOptionsControl selects list[0] for a new/unknown value.
            assert.equal(values[0], initial, key);
            menus[key] = Array.from(values);
        }
    };
    const source = fs.readFileSync(path.join(__dirname, '..', files[variant]), 'utf8');
    // DownloadPrompt.cs reads the two quoted lines before running any JS.
    assert.match(source, /^Game\.GameName = "[^"]+";$/m);
    assert.match(source, /^Game\.ExecutableName = "acs\.exe";$/m);
    const sandbox = { Game: game };
    vm.runInNewContext(source, sandbox, { filename: files[variant] });
    function play(options, context = {}, player) {
        sandbox.Context = { Options: options, ...context };
        sandbox.Player = player;
        game.Play();
        return sandbox.Context;
    }
    return { game, menus, play, sandbox };
}

for (const variant of Object.keys(files)) {
    const cm = variant === 'CM';
    test(variant + ' loads before Context and uses safe defaults in a fresh profile', () => {
        const { game, menus, play } = load(variant);
        assert.equal(game.GUID, 'AssettoCorsa4PLAN');
        assert.equal(game.SteamID, '244210');
        assert.equal(game.ExecutableName, 'acs.exe');
        assert.equal(game.MaxPlayers, 4);
        assert.equal(game.MaxPlayersOneMonitor, 2);
        assert.equal(game.SupportsPositioning, true);
        assert.equal(game.SymlinkGame, cm);
        assert.equal(game.LauncherExe, cm ? 'NucleusDefined' : undefined);
        assert.equal(game.UseNucleusEnvironment, true);
        assert.equal(game.ForceDocumentsConfigCopy, false);
        assert.equal(game.UseGoldberg, false);
        assert.equal(game.Hook.CustomDllEnabled, false);
        assert.equal(game.HookGetKeyState, false);
        assert.equal(game.ProtoInput.InjectRuntime_EasyHookMethod, true);
        assert.equal(game.ProtoInput.XinputHook, true);
        assert.equal(game.ProtoInput.DinputDeviceHook, true);
        assert.equal(game.SupportsMultipleKeyboardsAndMice, true);
        assert.equal(game.PauseBetweenStarts, 12);
        assert.equal(game.PauseBetweenProcessGrab, cm ? 30 : 0);
        assert.equal('AC4P_ProcessGrabDelay' in menus, cm);
        game.Play(); // Older mock hosts and incomplete profiles can lack Context.
        play(Object.fromEntries(Object.entries(menus).map(([k, v]) => [k, v[0]])));
        assert.equal(game.PauseBetweenStarts, 12);
        assert.equal(game.PauseBetweenProcessGrab, cm ? 30 : 0);
        assert.equal(game.ForceProcessPick, false);
    });

    test(variant + ' uses seconds, rejects malformed options and skips the final pause', () => {
        const { game, play } = load(variant);
        for (const delay of ['8', '12', '16', '20', '30']) {
            play({ AC4P_StartDelay: delay }, { PlayerID: 0, NumberOfPlayers: 2 });
            assert.equal(game.PauseBetweenStarts, Number(delay));
        }
        for (const bad of [null, undefined, {}, '', ' 8', '20ms', '9', 30, true, 'Infinity']) {
            play({ AC4P_StartDelay: bad, AC4P_ProcessGrabDelay: bad, AC4P_XInput: bad });
            assert.equal(game.PauseBetweenStarts, 12);
            assert.equal(game.PauseBetweenProcessGrab, cm ? 30 : 0);
            assert.equal(game.ProtoInput.XinputHook, true);
        }
        play(null, { PlayerID: 0, NumberOfPlayers: 1 });
        assert.equal(game.PauseBetweenStarts, 0);
        for (let i = 0; i < 4; i++) {
            play({ AC4P_StartDelay: '20' }, { PlayerID: i, NumberOfPlayers: 4 });
            assert.equal(game.PauseBetweenStarts, i === 3 ? 0 : 20);
        }
    });

    test(variant + ' resets the process picker and never combines a prompt with a timer', () => {
        const { game, play } = load(variant);
        play({ AC4P_WindowMode: 'Manual (choose acs.exe)', AC4P_ProcessGrabDelay: 'Wait for OK' });
        assert.equal(game.ForceProcessPick, true);
        assert.equal(game.PromptBeforeProcessGrab, cm);
        assert.equal(game.PauseBetweenProcessGrab, 0);
        for (const delay of ['15', '30', '45', '60']) {
            play({ AC4P_ProcessGrabDelay: delay });
            assert.equal(game.PauseBetweenProcessGrab, cm ? Number(delay) : 0);
            assert.equal(game.PromptBeforeProcessGrab, false);
            assert.equal(game.ForceProcessPick, false);
        }
    });

    test(variant + ' scopes video edits and launcher arguments to the assigned player', () => {
        const { game, play, sandbox } = load(variant);
        const writes = [];
        const logs = [];
        let exists = true;
        sandbox.System = { IO: { File: { Exists: file => exists || file.endsWith('race.ini') } } };
        sandbox.Nucleus = {
            SaveType: { INI: 'ini' },
            IniSaveInfo: function (section, key, value) { return { section, key, value }; }
        };
        for (const name of ['Player A', 'Player B']) {
            const root = 'C:\\User Space\\NucleusCoop\\' + name + '\\';
            const docs = root + 'Documents\\';
            const video = docs + 'Assetto Corsa\\cfg\\video.ini';
            const ctx = {
                EnvironmentPlayer: root, DocumentsPlayer: docs,
                Width: 960, Height: 1080, Log: msg => logs.push(msg),
                ModifySaveFile: (...args) => writes.push(args)
            };
            const result = play({}, ctx);
            assert.equal(result.StartArguments, cm
                ? '--storage-location="' + root + 'AppData\\Local\\AcTools Content Manager"' : undefined);
            const [input, output, type, edits] = writes.pop();
            assert.deepEqual([input, output, type], [video, video, 'ini']);
            assert.deepEqual(Array.from(edits, e => [e.section, e.key, e.value]), [
                ['VIDEO', 'FULLSCREEN', '0'], ['VIDEO', 'INDEX', '0'],
                ['VIDEO', 'WIDTH', '960'], ['VIDEO', 'HEIGHT', '1080']
            ]);
            play({ AC4P_FitWindow: 'Disabled' }, ctx);
            play({}, { ...ctx, Width: 0 });
            play({}, { ...ctx, DocumentsPlayer: 'C:\\Users\\Me\\Documents\\' });
            play({}, { ...ctx, DocumentsPlayer: 'C:\\Users\\Me\\NucleusCoop\\..\\Documents\\' });
            exists = false;
            play({}, ctx);
            exists = true;
            assert.equal(writes.length, 0);
        }
        assert.equal(logs.length, 2);
        game.LauncherExe = null;
        assert.equal(play({}, { EnvironmentPlayer: 'C:\\Player\\' }).StartArguments, undefined);
    });
}

test('Direct logs a missing race.ini even when video changes are disabled', () => {
    const { play, sandbox } = load('Direct');
    const logs = [];
    sandbox.System = { IO: { File: { Exists: () => false } } };
    play({ AC4P_FitWindow: 'Disabled' }, {
        DocumentsPlayer: 'C:\\User\\NucleusCoop\\P1\\Documents\\',
        Log: line => logs.push(line)
    });
    assert.equal(logs.length, 1);
    assert.match(logs[0], /missing race\.ini/);
});

test('standard keyboard, raw devices and controller-only profiles do not inherit stale filters', () => {
    const { game, play } = load();
    const proto = game.ProtoInput;
    play({}, {}, { IsKeyboardPlayer: true, IsRawKeyboard: false });
    assert.equal(proto.GetRawInputDataHook, false);
    play({}, {}, { IsKeyboardPlayer: true, IsRawKeyboard: true });
    assert.equal(proto.GetRawInputDataHook, true);
    play({ AC4P_MultipleKBM: 'Disabled', AC4P_FocusHooks: 'Disabled' });
    assert.equal(game.SupportsMultipleKeyboardsAndMice, false);
    for (const key of ['RegisterRawInputHook', 'GetRawInputDataHook', 'MessageFilterHook',
        'SendKeyboardButtonMessages', 'WindowActvateAppFilter', 'FocusHooks',
        'FreezeExternalInputWhenInputNotLocked']) {
        assert.equal(proto[key], false, key);
    }
    assert.equal(proto.XinputHook, true);
    play(undefined);
    assert.equal(proto.SendKeyboardButtonMessages, true);
    assert.equal(proto.FocusHooks, true);
});

test('translation enables its receiver only for a DirectInput pad in a mixed session', () => {
    const { game, play } = load();
    const proto = game.ProtoInput;
    const mixed = { AC4P_XInput: 'Disabled', AC4P_DInputMode: 'Translate to XInput (generic pads)' };
    play(mixed, {}, { IsDInput: true });
    assert.equal(proto.UseDinputRedirection, true);
    assert.equal(proto.XinputHook, true);
    assert.equal(proto.DinputDeviceHook, false);
    play(mixed, {}, { IsDInput: false });
    assert.equal(proto.UseDinputRedirection, false);
    assert.equal(proto.XinputHook, false);
    assert.equal(proto.UseOpenXinput, false);
    play({ AC4P_OpenXinput: 'Disabled', AC4P_DInputMode: 'Disabled' });
    assert.equal(proto.DinputDeviceHook, false);
    assert.equal(proto.XinputHook, true);
    assert.equal(proto.UseOpenXinput, false);
    play({});
    assert.equal(proto.DinputDeviceHook, true);
    assert.equal(proto.UseOpenXinput, true);
    assert.equal(proto.UseDinputRedirection, false);
});

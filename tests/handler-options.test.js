/* Node.js mock tests; no game or Nucleus installation required. */
var assert = require('assert');
var fs = require('fs');
var vm = require('vm');
var path = require('path');
var handler = fs.readFileSync(path.join(__dirname, '../packages/AssettoCorsa4P_USB_PACKAGE/handler.js'), 'utf8');
function run(options) {
    var game = { Hook: {}, ProtoInput: {}, AddOption: function () {} };
    var context = { Game: game };
    if (options !== null) { context.Context = { Options: options }; }
    vm.runInNewContext(handler, context, { filename: 'handler.js' });
    game.Play();
    return game;
}
var normal = run(null);
assert.strictEqual(normal.PauseBetweenStarts, 12000);
assert.strictEqual(normal.PauseBetweenProcessGrab, 30);
assert.strictEqual(normal.ProtoInput.XinputHook, true);
assert.strictEqual(normal.ProtoInput.DinputDeviceHook, true);
assert.strictEqual(normal.UseGoldberg, false);
var off = run({ AC4P_MultipleKBM: 'Disabled', AC4P_XInput: 'Disabled', AC4P_DInputMode: 'Disabled', AC4P_StartDelay: '12bad', AC4P_ProcessGrabDelay: '90' });
assert.strictEqual(off.SupportsMultipleKeyboardsAndMice, false);
assert.strictEqual(off.ProtoInput.GetRawInputDataHook, false);
assert.strictEqual(off.ProtoInput.XinputHook, false);
assert.strictEqual(off.ProtoInput.DinputDeviceHook, false);
assert.strictEqual(off.PauseBetweenStarts, 12000);
assert.strictEqual(off.PauseBetweenProcessGrab, 30);
var translated = run({ AC4P_XInput: 'Disabled', AC4P_DInputMode: 'Translate to XInput (generic pads)', AC4P_StartDelay: '30', AC4P_WindowMode: 'Manual (choose acs.exe)' });
assert.strictEqual(translated.ProtoInput.XinputHook, true);
assert.strictEqual(translated.ProtoInput.UseDinputRedirection, true);
assert.strictEqual(translated.ProtoInput.DinputDeviceHook, false);
assert.strictEqual(translated.PauseBetweenStarts, 30000);
assert.strictEqual(translated.ForceProcessPick, true);
console.log('PASS: 16 assertions');

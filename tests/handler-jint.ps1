# Exercise Jint's ES5 parser and .NET dictionary interop without launching Nucleus.
param([Parameter(Mandatory)][string]$JintAssembly)

$ErrorActionPreference = 'Stop'
Add-Type -Path $JintAssembly
$root = Split-Path $PSScriptRoot
$files = @('packages/AssettoCorsa4P_USB_PACKAGE/handler.js', 'AssettoCorsa4PLAN.js')
foreach ($file in $files) {
    $source = Get-Content -LiteralPath (Join-Path $root $file) -Raw -Encoding UTF8
    $engine = [Jint.Engine]::new()
    $options = [System.Collections.Generic.Dictionary[string, object]]::new()
    $engine.SetValue('options', $options) | Out-Null
    $engine.Execute(@'
var Game = { Hook: {}, ProtoInput: {}, AddOption: function () {} };
var Player = { IsDInput: true };
'@) | Out-Null
    $engine.Execute($source) | Out-Null
    $engine.Execute(@'
var Context = { Options: options, PlayerID: 0, NumberOfPlayers: 2 };
Game.Play();
if (Game.PauseBetweenStarts !== 12 || !Game.ProtoInput.DinputDeviceHook) {
    throw new Error("Missing-option defaults failed");
}
'@) | Out-Null

    $options['AC4P_StartDelay'] = '20'
    $options['AC4P_DInputMode'] = 'Translate to XInput (generic pads)'
    $options['AC4P_ProcessGrabDelay'] = 'Wait for OK'
    $engine.Execute(@'
Game.Play();
if (Game.PauseBetweenStarts !== 20 || !Game.ProtoInput.UseDinputRedirection ||
    Game.PromptBeforeProcessGrab !== Boolean(Game.LauncherExe) || Game.PauseBetweenProcessGrab !== 0) {
    throw new Error("Saved options failed");
}
Context.PlayerID = 1;
Player.IsDInput = false;
Game.Play();
if (Game.PauseBetweenStarts !== 0 || Game.ProtoInput.UseDinputRedirection) {
    throw new Error("Second player inherited settings");
}
'@) | Out-Null
    Write-Host "Jint passed for $file"
}

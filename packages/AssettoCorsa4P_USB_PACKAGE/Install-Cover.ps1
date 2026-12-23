param(
    [Parameter(Mandatory = $false)]
    [string]$NucleusRoot
)

$ErrorActionPreference = "Stop"
$cover = Join-Path $PSScriptRoot "AssettoCorsa4PLAN.jpeg"

if (-not (Test-Path -LiteralPath $cover -PathType Leaf)) {
    throw "Cover not found: $cover. Extract the complete package/artifact first."
}

if (-not $NucleusRoot) {
    $candidates = @(
        (Join-Path $env:LOCALAPPDATA "NucleusCoop"),
        (Join-Path $env:USERPROFILE "Documents\NucleusCoop"),
        (Join-Path $env:USERPROFILE "Desktop\NucleusCoop"),
        "C:\NucleusCoop"
    )
    foreach ($candidate in $candidates) {
        if (Test-Path -LiteralPath (Join-Path $candidate "gui")) {
            $NucleusRoot = $candidate
            break
        }
    }
}

if (-not $NucleusRoot) {
    Add-Type -AssemblyName System.Windows.Forms
    $dialog = New-Object System.Windows.Forms.FolderBrowserDialog
    $dialog.Description = "Select the main Nucleus Co-op folder (the folder containing gui)"
    $dialog.ShowNewFolderButton = $false
    if ($dialog.ShowDialog() -ne [System.Windows.Forms.DialogResult]::OK) {
        throw "Nucleus folder was not selected."
    }
    $NucleusRoot = $dialog.SelectedPath
}

$gui = Join-Path $NucleusRoot "gui"
if (-not (Test-Path -LiteralPath $gui -PathType Container)) {
    throw "Select a Nucleus installation containing the gui directory."
}
$covers = Join-Path $gui "covers"
New-Item -ItemType Directory -Force -Path $covers | Out-Null
$destination = Join-Path $covers "AssettoCorsa4PLAN.jpeg"
Copy-Item -LiteralPath $cover -Destination $destination -Force
Write-Host "Nucleus cover installed:" -ForegroundColor Green
Write-Host $destination

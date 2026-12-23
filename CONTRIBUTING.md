# Development workflow

Edit [the handler source](packages/AssettoCorsa4P_USB_PACKAGE/handler.js) and companion files in the USB package folder. Keep the handler compatible with Jint 2.11.58 (ES5). Verify Nucleus fields against the [target runtime](https://github.com/SplitScreen-Me/splitscreenme-nucleus/tree/v2.4.2/Master/NucleusGaming/Coop/Generic). Keep both the user's game files and Steam authentication intact.

## Build and test

Run from the repository root with Python 3.9+ and Node.js 22+.

```sh
python scripts/package.py
python scripts/package.py --check
node tests/handler-options.test.js
```

The build generates the standalone Direct script at the repository root and the USB ZIP. Commit both outputs with the source. The read-only check compares each nested handler and asset to its source, including explicit directory entries required for Nucleus to import companion files. Never edit the generated Direct script or archives by hand.

To check ES5 parsing and saved .NET options with PowerShell 7 and Jint 2.11.58, run this from PowerShell with the appropriate assembly path.

```powershell
./tests/handler-jint.ps1 -JintAssembly "C:\path\to\Jint.dll"
```

The Windows workflow uses the SHA-256 checked NuGet package and also tests cover installation in a temporary directory. Record actual game results in [the test matrix](docs/TEST-MATRIX.md). Test one player, then two, then four only after two-client LAN and device isolation pass.

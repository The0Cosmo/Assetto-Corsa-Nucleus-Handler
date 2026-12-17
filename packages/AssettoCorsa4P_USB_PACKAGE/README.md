# AssettoCorsa4P_USB_PACKAGE

The uploaded archive has been inspected and rebuilt with two corrections. The corrected archive is kept in this folder.

## Files
- `AssettoCorsa4P_USB_PACKAGE.zip`: rebuilt outer package.
- `handler.js`: corrected source used inside the nested `.nc`.
- `REVIEW.md`: verification findings and remaining real-world test requirements.

## Corrections included in the ZIP and nested .nc
1. Content Manager launcher selection now uses `Content Manager.exe|NucleusDefined`, matching the documented Nucleus launcher-selection format.
2. Launch-delay options remain expressed in seconds in the Nucleus UI, but are converted to milliseconds when assigned to `Game.PauseBetweenStarts`. The Nucleus handler guide specifies this property in milliseconds.
3. Missing/empty saved options continue to fall back to their defaults through the `opt()` helper.

## Install
Use the latest `AssettoCorsa4P_USB_PACKAGE.zip` in this folder. Extract it and import `AssettoCorsa4PLAN.nc` into Nucleus Co-op. The first setup should identify `acs.exe` as the game process and select the installed Content Manager executable when Nucleus asks for the launcher.

## Test status
The outer ZIP and inner .nc structure, entry sizes and CRC checks passed. JavaScript syntax parsing and default/custom option simulations passed. Real Assetto Corsa launches, Steam multi-client behavior, same-server LAN connectivity, window positioning, controller isolation and four-player operation have **not** been tested on the target Windows PC.

Start with one client, then two. Do not treat the four-player target as confirmed until those real tests pass.

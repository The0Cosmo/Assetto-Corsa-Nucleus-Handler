# USB package verification

The [package check](../../scripts/package.py) verifies the outer ZIP and both nested Nucleus archives against the checked-in sources. It reads every entry, checks CRCs and rejects missing, stale, unexpected or duplicate files. Each .nc has a root handler.js and a companion directory containing the cover, README and optional cover installer.

See [runtime findings](../../docs/PATCH-HARDENING.md) for launch timing, process selection, profiles and controller routing. The [test matrix](../../docs/TEST-MATRIX.md) separates automated checks from Windows game tests. No multiplayer configuration is certified.

# Development workflow

- Keep the handler source in this repository; do not treat a generated .nc archive as the source of truth.
- Validate handler syntax and package layout on each change.
- Test one instance, then two, then four. Record actual results in docs/TEST-MATRIX.md.
- Do not add undocumented Game.* properties just because they look plausible.
- Do not enable Steam emulation or patch Steam files to force multiple launches.
- Keep the user's existing Assetto Corsa installation and mod folders untouched.

## Release packaging

A later release should package the handler using Nucleus DevTools / the official handler package layout. Do not hand-rename a ZIP to .nc unless the archive structure has been checked against the current Nucleus package format.

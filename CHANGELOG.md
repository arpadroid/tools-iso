# Changelog

All notable changes to `@arpadroid/tools-iso` will be documented in this file.

## 1.1.3 - 2026-12-30

### Changed

- Synchronized every package version at `1.1.3`.
- Replaced local development file references with registry-resolvable ranges: `@arpadroid/module` at `^1.1.2` and other internal packages at `^1.1.0`.

## 1.1.2 - 2026-12-30

### Changed

- Switched development tooling to published `@arpadroid/module` `^1.1.2` and added a project npm install policy for the upstream Babel/Jest peer metadata mismatch.
- Restored direct TypeScript `^7.1.2` ownership for declaration builds instead of relying on transitive hoisting.
- Mirrored the shared Jest and jsdom dependency overrides in the consumer project and disabled the module's development-only postinstall script during consumer installs.

### Fixed

- Disabled recursive dependency builds so the package can generate its own declarations before dependent Arpadroid packages consume them.

## 1.1.1 - 2026-12-30

### Changed

- Synchronized the package version and release metadata with the coordinated Arpadroid `1.1.1` suite release.

### Fixed

- Prevented the declaration build from recursively rebuilding tool dependencies and entering the Arpadroid package cycle.

## 1.1.0 - 2026-12-25

### Changed

- Aligned this package and its `@arpadroid` dependency requirements with the coordinated `1.1.0` release.

## 0.0.2 - 2026-12-23

- Republished the complete generated `dist/@types` tree required by the root and utility subpath exports.

## 0.0.1 - 2026-12-23

- Added isomorphic array, CSV, date/time, function, file, HTML, object, regex, string, URL, and validation utilities.
- Added ESM exports and TypeScript declarations for the package root and utility subpaths.
- Added build, type-check, and test scripts for release validation.
- Removed tests and generated test declarations from the published package.
- Added package documentation, license, and publish-time validation.
- Added shared `arpadroid-lint` publish validation through `@arpadroid/module`.

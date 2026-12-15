# Changelog

All notable changes to this project are documented in this file. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [4.0.0] - 2026-12-15

### Changed

- **Breaking.** The command is `entrolytics`. `entro-ng`, the name used while Entrolytics was being
  rewritten, is gone: replace it in scripts and CI (`entro-ng init` becomes `entrolytics init`).
  `npx @entrolytics/cli` is unaffected.
- Saved settings (default website, output format, API host) are kept under `entrolytics-cli`
  instead of `entro-ng-cli`, so they start from the defaults once. The sign-in is kept.

### Fixed

- `--version` printed 0.1.0 whatever the installed version was. It prints the published version.

## [3.0.9] - 2026-12-15

### Changed

- `@entrolytics/trpc-client` now requires `^5.0.0`, which types the API with
  `@entrolytics/api-types` 8.0.0. None of the procedures whose types changed are used by the CLI,
  so its commands and programmatic API are unchanged.

## [3.0.8] - 2026-12-15

### Changed

- `@trpc/client` now requires `^11.36.15` and `@entrolytics/trpc-client` `^4.0.4`, the latest releases.
- `engines.node` now declares Node.js 24.24.0 or newer (was 24.22.3).

## [3.0.7] - 2026-12-10

### Changed

- Dependencies updated to their latest releases; built and released with pnpm 12.29.0.

### Removed

- Automated test suite and test tooling.

## [3.0.6] - 2026-11-28

### Bug Fixes

- **deps:** @entrolytics/trpc-client 4.0.2 ([03870cb](https://github.com/entrolytics/cli/commit/03870cb))

## [3.0.5] - 2026-11-28

### Changed

- Requires `@entrolytics/shared` 3.2.2.
- `@trpc/client` 11.32.2 and `ws` 8.23.1.

## [3.0.4] - 2026-11-28

### Changed

- Depends on `@entrolytics/trpc-client` 4.0.0, whose router types describe the API after sign-in
  moved from Clerk to the dashboard itself. Nothing changes at run time.

## [3.0.3] - 2026-11-26

### Changed

- Depends on `@trpc/client` 11.31.4.
- Built and released with pnpm 12.24.0.

## [3.0.2] - 2026-11-26

### Fixed

- An expired setup token now points to where a new one is created instead of failing without
  guidance.
- A failed create is reported as such instead of dereferencing an empty result.

### Changed

- Consumes `@entrolytics/trpc-client` 3.1.1 and `@entrolytics/shared` 3.2.1.
- Dependencies updated to their latest releases; the toolchain moved to tsdown, the oxc tools and
  pnpm 12.23.

[Unreleased]: https://github.com/entrolytics/cli/compare/v3.0.7...HEAD
[3.0.7]: https://github.com/entrolytics/cli/compare/v3.0.6...v3.0.7
[3.0.6]: https://github.com/entrolytics/cli/compare/v3.0.5...v3.0.6
[3.0.5]: https://github.com/entrolytics/cli/compare/v3.0.4...v3.0.5
[3.0.4]: https://github.com/entrolytics/cli/compare/v3.0.3...v3.0.4
[3.0.3]: https://github.com/entrolytics/cli/compare/v3.0.2...v3.0.3
[3.0.2]: https://github.com/entrolytics/cli/releases/tag/v3.0.2

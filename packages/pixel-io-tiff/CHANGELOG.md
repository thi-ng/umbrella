# Change Log

- **Last updated**: 2026-12-16T11:01:09Z
- **Generator**: [thi.ng/monopub](https://thi.ng/monopub)

All notable changes to this project will be documented in this file.
Only versions published since **2023-01-01** are listed here.
Please consult the Git history for older version information.
See [Conventional Commits](https://conventionalcommits.org/) for commit guidelines.

**Note:** Unlisted _patch_ versions only involve non-code or otherwise excluded changes
and/or version bumps of transitive dependencies.

### [0.1.21](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/pixel-io-tiff@0.1.21/packages/pixel-io-tiff) (2026-12-16)

#### 🩹 Bug fixes

- add image tag validations prior to allocation ([7f04276](https://codeberg.org/thi.ng/umbrella/commit/7f04276))
  - fix potential abuse scenarios via maliciously constructed source image
    data to cause DOS in `readTIFF()` allocating (too) large areas of memory
    or causing infinite loops
  - add internal validation helpers for parsed image/tile dimensions, SPP, BPP values
  - security issue kindly reported by @salemalem

### [0.1.3](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/pixel-io-tiff@0.1.3/packages/pixel-io-tiff) (2026-02-07)

#### ♻️ Refactoring

- replace deprecated `unsupported()` call sites in all pkgs ([3abbddf](https://codeberg.org/thi.ng/umbrella/commit/3abbddf))

### [0.1.1](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/pixel-io-tiff@0.1.1/packages/pixel-io-tiff) (2026-01-16)

#### ♻️ Refactoring

- minor internal updates ([0158238](https://codeberg.org/thi.ng/umbrella/commit/0158238))

## [0.1.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/pixel-io-tiff@0.1.0/packages/pixel-io-tiff) (2025-12-25)

#### 🚀 Features

- import as new pkg ([fd2ca03](https://codeberg.org/thi.ng/umbrella/commit/fd2ca03))

#### ♻️ Refactoring

- internal update __readEntry() ([becb91d](https://codeberg.org/thi.ng/umbrella/commit/becb91d))
  - extract __readValues() to dedupe logic

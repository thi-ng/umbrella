# Change Log

- **Last updated**: 2026-12-16T11:01:09Z
- **Generator**: [thi.ng/monopub](https://thi.ng/monopub)

All notable changes to this project will be documented in this file.
Only versions published since **2023-01-01** are listed here.
Please consult the Git history for older version information.
See [Conventional Commits](https://conventionalcommits.org/) for commit guidelines.

**Note:** Unlisted _patch_ versions only involve non-code or otherwise excluded changes
and/or version bumps of transitive dependencies.

### [2.1.208](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/pixel-io-netpbm@2.1.208/packages/pixel-io-netpbm) (2026-12-16)

#### 🩹 Bug fixes

- update read() fns, validate image dims prior to allocation ([d2bfb04](https://codeberg.org/thi.ng/umbrella/commit/d2bfb04))
  - fix potential abuse scenarios via maliciously constructed source image
    data to cause DOS in `read()` functions allocating (too) large areas of memory
  - add internal `__validateSize()` helper to ensure parsed image dimensions
    are compatible with given source image data
  - add internal `__validateMaxValue()` to check channel max values
  - add tests
  - security issue kindly reported by @salemalem

### [2.1.190](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/pixel-io-netpbm@2.1.190/packages/pixel-io-netpbm) (2026-02-07)

#### ♻️ Refactoring

- replace deprecated `unsupported()` call sites in all pkgs ([3abbddf](https://codeberg.org/thi.ng/umbrella/commit/3abbddf))

### [2.1.131](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/pixel-io-netpbm@2.1.131/packages/pixel-io-netpbm) (2024-06-21)

#### ♻️ Refactoring

- enforce uniform naming convention of internal functions ([56992b2](https://codeberg.org/thi.ng/umbrella/commit/56992b2))

### [2.1.127](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/pixel-io-netpbm@2.1.127/packages/pixel-io-netpbm) (2024-04-20)

#### ♻️ Refactoring

- update type usage ([327bf20](https://codeberg.org/thi.ng/umbrella/commit/327bf20))

### [2.1.84](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/pixel-io-netpbm@2.1.84/packages/pixel-io-netpbm) (2023-11-09)

#### ♻️ Refactoring

- update all tests (packages A-S) ([e3085e4](https://codeberg.org/thi.ng/umbrella/commit/e3085e4))

#### 🧪 Tests

- update/refactor tests to use bun test runner ([8f6edb1](https://codeberg.org/thi.ng/umbrella/commit/8f6edb1))
- update/rename test files/imports (still many broken) ([1cb3c49](https://codeberg.org/thi.ng/umbrella/commit/1cb3c49))

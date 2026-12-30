# Change Log

- **Last updated**: 2026-12-30T12:25:42Z
- **Generator**: [thi.ng/monopub](https://thi.ng/monopub)

All notable changes to this project will be documented in this file.
Only versions published since **2023-01-01** are listed here.
Please consult the Git history for older version information.
See [Conventional Commits](https://conventionalcommits.org/) for commit guidelines.

**Note:** Unlisted _patch_ versions only involve non-code or otherwise excluded changes
and/or version bumps of transitive dependencies.

### [1.0.84](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-optimize@1.0.84/packages/shader-ast-optimize) (2026-12-30)

#### ♻️ Refactoring

- internal update swizzle handling ([de7ddf0](https://codeberg.org/thi.ng/umbrella/commit/de7ddf0))

### [1.0.51](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-optimize@1.0.51/packages/shader-ast-optimize) (2025-12-03)

#### ♻️ Refactoring

- update for-loops (use const where possible) ([5ceaf1a](https://codeberg.org/thi.ng/umbrella/commit/5ceaf1a))

### [0.4.16](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-optimize@0.4.16/packages/shader-ast-optimize) (2024-06-21)

#### ♻️ Refactoring

- enforce uniform naming convention of internal functions ([56992b2](https://codeberg.org/thi.ng/umbrella/commit/56992b2))

### [0.4.12](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-optimize@0.4.12/packages/shader-ast-optimize) (2024-04-20)

#### ♻️ Refactoring

- update type usage ([8504f58](https://codeberg.org/thi.ng/umbrella/commit/8504f58))

## [0.4.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-optimize@0.4.0/packages/shader-ast-optimize) (2024-03-07)

#### 🚀 Features

- add defOptimized(), rename source file ([b1dc3c0](https://codeberg.org/thi.ng/umbrella/commit/b1dc3c0))
  - add defOptimized() wrapper fn
  - fix spelling in file name
  - update example in docs
- expand constantFolding() features, bug fixes ([1350bf7](https://codeberg.org/thi.ng/umbrella/commit/1350bf7))
  - add support scalar comparisons
  - div-by-zero checks
  - fix non-scalar mul & sub handling
  - add support for exp2(), pow()
  - add tests

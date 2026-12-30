# Change Log

- **Last updated**: 2026-12-30T12:25:42Z
- **Generator**: [thi.ng/monopub](https://thi.ng/monopub)

All notable changes to this project will be documented in this file.
Only versions published since **2023-01-01** are listed here.
Please consult the Git history for older version information.
See [Conventional Commits](https://conventionalcommits.org/) for commit guidelines.

**Note:** Unlisted _patch_ versions only involve non-code or otherwise excluded changes
and/or version bumps of transitive dependencies.

## [5.16.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/math@5.16.0/packages/math) (2026-12-30)

#### 🚀 Features

- add `roundToDigits()` , add docstrings ([d0d25e4](https://codeberg.org/thi.ng/umbrella/commit/d0d25e4))

### [5.15.18](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/math@5.15.18/packages/math) (2026-12-16)

#### 🩹 Bug fixes

- fix [#570](https://codeberg.org/thi.ng/umbrella/issues/570), update easing fns to clamp to [0,1] range ([9a1f0e1](https://codeberg.org/thi.ng/umbrella/commit/9a1f0e1))
  - refactor all easing fns to pre-clamp `t` to [0,1] and only calc formula if needed
  - enforces behavior endpoints are always 0 or 1 as per [#570](https://codeberg.org/thi.ng/umbrella/issues/570) submitted by @SwastikTripathi,
    but uses more uniform approach and avoids extraneous calcs
  - add endpoint tests
  - add `tools/plots.ts` to produce ASCII plots of all easing fns

#### ♻️ Refactoring

- internal update clamp fns ([dcfcc93](https://codeberg.org/thi.ng/umbrella/commit/dcfcc93))

## [5.15.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/math@5.15.0/packages/math) (2025-12-25)

#### 🚀 Features

- add fraction conversions, GCD, LCM ([ee0e29a](https://codeberg.org/thi.ng/umbrella/commit/ee0e29a))

## [5.14.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/math@5.14.0/packages/math) (2025-12-03)

#### 🚀 Features

- add polynomial() polynomialRegression(), gaussianElimination() ([1cdae91](https://codeberg.org/thi.ng/umbrella/commit/1cdae91))

## [5.13.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/math@5.13.0/packages/math) (2025-10-24)

#### 🚀 Features

- add `expRate()` interpolation helper ([bfe091c](https://codeberg.org/thi.ng/umbrella/commit/bfe091c))

## [5.12.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/math@5.12.0/packages/math) (2025-09-01)

#### 🚀 Features

- add `mixTrilinear()` ([5914ced](https://codeberg.org/thi.ng/umbrella/commit/5914ced))
- add/update interpolation fns ([91e8fbd](https://codeberg.org/thi.ng/umbrella/commit/91e8fbd))
  - add defLanczos(), defMitchell()
  - add mixKernel4()
  - add interactive Desmos graphs
  - update docs

## [5.11.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/math@5.11.0/packages/math) (2024-06-21)

#### 🚀 Features

- add solveTridiagonal() ([1277a0a](https://codeberg.org/thi.ng/umbrella/commit/1277a0a))

#### ♻️ Refactoring

- enforce uniform naming convention of internal functions ([56992b2](https://codeberg.org/thi.ng/umbrella/commit/56992b2))

## [5.10.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/math@5.10.0/packages/math) (2024-02-16)

#### 🚀 Features

- add fromDMS()/toDMS() conversions ([1714067](https://codeberg.org/thi.ng/umbrella/commit/1714067))

## [5.9.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/math@5.9.0/packages/math) (2024-02-06)

#### 🚀 Features

- add easing functions ([e4966fd](https://codeberg.org/thi.ng/umbrella/commit/e4966fd))
  - add easing functions, ported from [@thi.ng/shader-ast-std](https://codeberg.org/thi.ng/umbrella/src/branch/main/packages/shader-ast-std) pkg

## [5.8.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/math@5.8.0/packages/math) (2024-01-26)

#### 🚀 Features

- add signedPow(), add docs ([5207ba3](https://codeberg.org/thi.ng/umbrella/commit/5207ba3))

### [5.4.4](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/math@5.4.4/packages/math) (2023-03-02)

#### ♻️ Refactoring

- update sincos/cossin return types ([ae5cd82](https://codeberg.org/thi.ng/umbrella/commit/ae5cd82))

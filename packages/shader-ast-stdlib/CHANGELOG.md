# Change Log

- **Last updated**: 2026-12-16T11:01:10Z
- **Generator**: [thi.ng/monopub](https://thi.ng/monopub)

All notable changes to this project will be documented in this file.
Only versions published since **2023-01-01** are listed here.
Please consult the Git history for older version information.
See [Conventional Commits](https://conventionalcommits.org/) for commit guidelines.

**Note:** Unlisted _patch_ versions only involve non-code or otherwise excluded changes
and/or version bumps of transitive dependencies.

## [1.1.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@1.1.0/packages/shader-ast-stdlib) (2026-08-25)

#### 🚀 Features

- add `perspectiveDivide()` helper ([b5a791d](https://codeberg.org/thi.ng/umbrella/commit/b5a791d))

### [0.18.16](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.18.16/packages/shader-ast-stdlib) (2024-06-21)

#### ♻️ Refactoring

- dedupe polynomial easing fns ([1c0b095](https://codeberg.org/thi.ng/umbrella/commit/1c0b095))
- redefine hash fns via HOF templates ([d143855](https://codeberg.org/thi.ng/umbrella/commit/d143855))
- enforce uniform naming convention of internal functions ([56992b2](https://codeberg.org/thi.ng/umbrella/commit/56992b2))

## [0.18.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.18.0/packages/shader-ast-stdlib) (2024-03-07)

#### 🚀 Features

- add packFloat()/unpackFloat() ([23a6d7f](https://codeberg.org/thi.ng/umbrella/commit/23a6d7f))
- add packedNormal2(), refactor normal2() ([6f6dc1d](https://codeberg.org/thi.ng/umbrella/commit/6f6dc1d))
- add branches() n-ary helper fn & docs ([74f32ba](https://codeberg.org/thi.ng/umbrella/commit/74f32ba))

## [0.17.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.17.0/packages/shader-ast-stdlib) (2024-03-06)

#### 🚀 Features

- add fbmNoiseVec34() ([40ea58d](https://codeberg.org/thi.ng/umbrella/commit/40ea58d))
- add cosineGradient() ([7a20ae9](https://codeberg.org/thi.ng/umbrella/commit/7a20ae9))
- update cossin(), sincos(), add opt. scale factor arg ([e3e8979](https://codeberg.org/thi.ng/umbrella/commit/e3e8979))
- add normal2() ([f6d6e33](https://codeberg.org/thi.ng/umbrella/commit/f6d6e33))

#### 🩹 Bug fixes

- update generics for clamp01(), clamp11() and various fitXX() fns ([41d2882](https://codeberg.org/thi.ng/umbrella/commit/41d2882))

#### ♻️ Refactoring

- simplify callsites of addSelf/mulSelf etc. ([efa1f8d](https://codeberg.org/thi.ng/umbrella/commit/efa1f8d))

### [0.16.28](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.16.28/packages/shader-ast-stdlib) (2024-02-22)

#### ♻️ Refactoring

- update object destructuring in all pkgs & examples ([f36aeb0](https://codeberg.org/thi.ng/umbrella/commit/f36aeb0))

### [0.16.22](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.16.22/packages/shader-ast-stdlib) (2024-02-06)

#### ♻️ Refactoring

- use shader type consts ([039a0bf](https://codeberg.org/thi.ng/umbrella/commit/039a0bf))

### [0.16.4](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.16.4/packages/shader-ast-stdlib) (2023-11-09)

#### ♻️ Refactoring

- update all tests (packages A-S) ([e3085e4](https://codeberg.org/thi.ng/umbrella/commit/e3085e4))

#### 🧪 Tests

- update/refactor tests to use bun test runner ([8f6edb1](https://codeberg.org/thi.ng/umbrella/commit/8f6edb1))
- update/rename test files/imports (still many broken) ([1cb3c49](https://codeberg.org/thi.ng/umbrella/commit/1cb3c49))

### [0.16.1](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.16.1/packages/shader-ast-stdlib) (2023-10-27)

#### 🩹 Bug fixes

- fix pkg exports ([20d5d2d](https://codeberg.org/thi.ng/umbrella/commit/20d5d2d))

## [0.16.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.16.0/packages/shader-ast-stdlib) (2023-10-27)

#### 🚀 Features

- add trunc(), modulo(), foldback01() ([d3ab3e6](https://codeberg.org/thi.ng/umbrella/commit/d3ab3e6))

## [0.15.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.15.0/packages/shader-ast-stdlib) (2023-10-25)

#### 🚀 Features

- add sdfPolyline2() ([4b6c6b7](https://codeberg.org/thi.ng/umbrella/commit/4b6c6b7))
- add fitNorm() ([d5f21c5](https://codeberg.org/thi.ng/umbrella/commit/d5f21c5))
- add isPointInCircle(), isPointInRect() ([de4b1ab](https://codeberg.org/thi.ng/umbrella/commit/de4b1ab))
- add functionSampler() HOF plotting ([c6140b4](https://codeberg.org/thi.ng/umbrella/commit/c6140b4))

#### ⏱ Performance improvements

- optimize aspectCorrectedUV2() ([733331a](https://codeberg.org/thi.ng/umbrella/commit/733331a))

### [0.14.20](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.14.20/packages/shader-ast-stdlib) (2023-10-24)

#### ♻️ Refactoring

- use hoc function to define easing functions ([2b2c451](https://codeberg.org/thi.ng/umbrella/commit/2b2c451))

## [0.14.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.14.0/packages/shader-ast-stdlib) (2023-07-14)

#### 🚀 Features

- add smootherStep() ([859fa5d](https://codeberg.org/thi.ng/umbrella/commit/859fa5d))

### [0.13.15](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.13.15/packages/shader-ast-stdlib) (2023-05-11)

#### ♻️ Refactoring

- re-use interned type constants ([f6fcbc5](https://codeberg.org/thi.ng/umbrella/commit/f6fcbc5))

### [0.13.14](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.13.14/packages/shader-ast-stdlib) (2023-05-05)

#### 🩹 Bug fixes

- fix [#399](https://codeberg.org/thi.ng/umbrella/issues/399) update HOF function naming ([f4b62d7](https://codeberg.org/thi.ng/umbrella/commit/f4b62d7))
  - ensure generated HOFs are using unique names to allow multiple instances

## [0.13.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.13.0/packages/shader-ast-stdlib) (2023-01-10)

#### 🚀 Features

- add pre/postmultiplyAlpha() fns ([367ebbd](https://codeberg.org/thi.ng/umbrella/commit/367ebbd))

#### 🩹 Bug fixes

- fix porterDuff() ops ([f5bbcc8](https://codeberg.org/thi.ng/umbrella/commit/f5bbcc8))

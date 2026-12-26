# Change Log

- **Last updated**: 2026-12-26T21:42:25Z
- **Generator**: [thi.ng/monopub](https://thi.ng/monopub)

All notable changes to this project will be documented in this file.
Only versions published since **2023-01-01** are listed here.
Please consult the Git history for older version information.
See [Conventional Commits](https://conventionalcommits.org/) for commit guidelines.

**Note:** Unlisted _patch_ versions only involve non-code or otherwise excluded changes
and/or version bumps of transitive dependencies.

## [1.2.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@1.2.0/packages/shader-ast-stdlib) (2026-12-26)

#### 🚀 Features

- add PRNG and `weightedRandom()` functions ([5dfb831](https://codeberg.org/thi.ng/umbrella/commit/5dfb831))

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

### [0.13.14](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast-stdlib@0.13.14/packages/shader-ast-stdlib) (2023-05-05)

#### 🩹 Bug fixes

- fix [#399](https://codeberg.org/thi.ng/umbrella/issues/399) update HOF function naming ([f4b62d7](https://codeberg.org/thi.ng/umbrella/commit/f4b62d7))
  - ensure generated HOFs are using unique names to allow multiple instances

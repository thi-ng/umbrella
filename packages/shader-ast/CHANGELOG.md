# Change Log

- **Last updated**: 2026-12-30T12:25:42Z
- **Generator**: [thi.ng/monopub](https://thi.ng/monopub)

All notable changes to this project will be documented in this file.
Only versions published since **2023-01-01** are listed here.
Please consult the Git history for older version information.
See [Conventional Commits](https://conventionalcommits.org/) for commit guidelines.

**Note:** Unlisted _patch_ versions only involve non-code or otherwise excluded changes
and/or version bumps of transitive dependencies.

## [1.4.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@1.4.0/packages/shader-ast) (2026-12-30)

#### 🚀 Features

- add/update/simplify swizzles, add RGBA/STPQ-based aliases ([b8b20cb](https://codeberg.org/thi.ng/umbrella/commit/b8b20cb))

### [1.3.1](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@1.3.1/packages/shader-ast) (2026-12-27)

#### 🩹 Bug fixes

- fix `mul()` return types for matrix-matrix and matrix-vec forms ([359b51a](https://codeberg.org/thi.ng/umbrella/commit/359b51a))
  - add internal type inference maps for MM/MV forms

## [1.3.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@1.3.0/packages/shader-ast) (2026-12-26)

#### 🚀 Features

- add support for rectangular matrix types ([7d40547](https://codeberg.org/thi.ng/umbrella/commit/7d40547))
- add/update types for array/matrix/vector indexing ([a60dd74](https://codeberg.org/thi.ng/umbrella/commit/a60dd74))

## [1.2.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@1.2.0/packages/shader-ast) (2026-12-23)

#### 🚀 Features

- enable webgl2 matrix types ([f792937](https://codeberg.org/thi.ng/umbrella/commit/f792937))

### [1.1.37](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@1.1.37/packages/shader-ast) (2026-02-07)

#### ♻️ Refactoring

- replace deprecated `unsupported()` call sites in all pkgs ([3abbddf](https://codeberg.org/thi.ng/umbrella/commit/3abbddf))

## [1.1.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@1.1.0/packages/shader-ast) (2025-05-18)

#### 🚀 Features

- add trigonometry builtins ([8c83592](https://codeberg.org/thi.ng/umbrella/commit/8c83592))

### [1.0.13](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@1.0.13/packages/shader-ast) (2025-03-10)

#### 🩹 Bug fixes

- update return types (TS5.8.2) ([541db4c](https://codeberg.org/thi.ng/umbrella/commit/541db4c))

### [1.0.2](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@1.0.2/packages/shader-ast) (2025-01-14)

#### ♻️ Refactoring

- use optional chaining & nullish coalescing ([c5a0a13](https://codeberg.org/thi.ng/umbrella/commit/c5a0a13))

### [0.15.16](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@0.15.16/packages/shader-ast) (2024-06-21)

#### ♻️ Refactoring

- rename various rest args to be more semantically meaningful ([8088a56](https://codeberg.org/thi.ng/umbrella/commit/8088a56))
- enforce uniform naming convention of internal functions ([56992b2](https://codeberg.org/thi.ng/umbrella/commit/56992b2))

### [0.15.12](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@0.15.12/packages/shader-ast) (2024-04-20)

#### ♻️ Refactoring

- update type usage ([e5f1e8b](https://codeberg.org/thi.ng/umbrella/commit/e5f1e8b))

### [0.15.5](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@0.15.5/packages/shader-ast) (2024-03-18)

#### ♻️ Refactoring

- minor updates ([5c329e1](https://codeberg.org/thi.ng/umbrella/commit/5c329e1))

## [0.15.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@0.15.0/packages/shader-ast) (2024-03-07)

#### 🚀 Features

- add isLitNumOrVecConst() node check ([72399b0](https://codeberg.org/thi.ng/umbrella/commit/72399b0))

#### 🩹 Bug fixes

- fix allChildren() handling of void returns ([4aff1ec](https://codeberg.org/thi.ng/umbrella/commit/4aff1ec))

## [0.14.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@0.14.0/packages/shader-ast) (2024-03-06)

#### 🚀 Features

- add self-assign math ops syntax sugar ([4575082](https://codeberg.org/thi.ng/umbrella/commit/4575082))
  - add addSelf(), subSelf(), mulSelf(), divSelf() fns
  - add minSelf(), maxSelf()
    - alias for `assign(x, op(x, y))`
  - add clampSelf()
    - alias for `assign(x, clamp(x, y, z))`
  - add normalizeSelf()
    - alias for `assign(x, normalize(x))`

### [0.13.9](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@0.13.9/packages/shader-ast) (2024-02-16)

#### ♻️ Refactoring

- update LOGGER handling ([a388a75](https://codeberg.org/thi.ng/umbrella/commit/a388a75))

### [0.13.7](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/shader-ast@0.13.7/packages/shader-ast) (2024-02-06)

#### ♻️ Refactoring

- use shader type consts ([ace18a4](https://codeberg.org/thi.ng/umbrella/commit/ace18a4))

# Change Log

- **Last updated**: 2026-12-30T12:25:42Z
- **Generator**: [thi.ng/monopub](https://thi.ng/monopub)

All notable changes to this project will be documented in this file.
Only versions published since **2023-01-01** are listed here.
Please consult the Git history for older version information.
See [Conventional Commits](https://conventionalcommits.org/) for commit guidelines.

**Note:** Unlisted _patch_ versions only involve non-code or otherwise excluded changes
and/or version bumps of transitive dependencies.

### [3.12.14](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/strings@3.12.14/packages/strings) (2026-12-30)

#### ⏱ Performance improvements

- internal update `units()` ([9d5306b](https://codeberg.org/thi.ng/umbrella/commit/9d5306b))
  - update unit promotion handling to avoid extraneous string conversions (1.8x faster)

#### ♻️ Refactoring

- internal update units() ([5c709aa](https://codeberg.org/thi.ng/umbrella/commit/5c709aa))

## [3.12.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/strings@3.12.0/packages/strings) (2026-04-09)

#### 🚀 Features

- update missing key handling in `interpolateKeys()` ([e3b6ccf](https://codeberg.org/thi.ng/umbrella/commit/e3b6ccf))
  - add optional arg to ignore missing keys
  - add tests
  - update docs

## [3.11.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/strings@3.11.0/packages/strings) (2026-03-21)

#### 🚀 Features

- add `balance()`, incl. docs, examples, tests ([20cba08](https://codeberg.org/thi.ng/umbrella/commit/20cba08))

## [3.10.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/strings@3.10.0/packages/strings) (2026-03-11)

#### 🚀 Features

- add Error & RegExp support for `stringify()` ([78690d4](https://codeberg.org/thi.ng/umbrella/commit/78690d4))

### [3.9.31](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/strings@3.9.31/packages/strings) (2025-12-03)

#### ♻️ Refactoring

- update for-loops (use const where possible) ([5ceaf1a](https://codeberg.org/thi.ng/umbrella/commit/5ceaf1a))

## [3.9.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/strings@3.9.0/packages/strings) (2025-01-04)

#### 🚀 Features

- add `pascal()` case conversion ([2c3f4f4](https://codeberg.org/thi.ng/umbrella/commit/2c3f4f4))

### [3.8.7](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/strings@3.8.7/packages/strings) (2024-10-31)

#### ♻️ Refactoring

- update memoizations ([7c3ca44](https://codeberg.org/thi.ng/umbrella/commit/7c3ca44))

## [3.8.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/strings@3.8.0/packages/strings) (2024-07-19)

#### 🚀 Features

- add namedNumber() ([979ad33](https://codeberg.org/thi.ng/umbrella/commit/979ad33))

### [3.7.34](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/strings@3.7.34/packages/strings) (2024-06-21)

#### ♻️ Refactoring

- rename various rest args to be more semantically meaningful ([8088a56](https://codeberg.org/thi.ng/umbrella/commit/8088a56))
- enforce uniform naming convention of internal functions ([56992b2](https://codeberg.org/thi.ng/umbrella/commit/56992b2))

### [3.7.31](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/strings@3.7.31/packages/strings) (2024-04-20)

#### ♻️ Refactoring

- update type usage ([4664361](https://codeberg.org/thi.ng/umbrella/commit/4664361))

### [3.7.28](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/strings@3.7.28/packages/strings) (2024-03-27)

#### ♻️ Refactoring

- update memoizations ([d7b188d](https://codeberg.org/thi.ng/umbrella/commit/d7b188d))

### [3.7.27](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/strings@3.7.27/packages/strings) (2024-03-22)

#### 🩹 Bug fixes

- fix unintentional, IDE-induced Unicode encoding issue ([a54a69b](https://codeberg.org/thi.ng/umbrella/commit/a54a69b))
  - use unicode Kelvin sign as `\u212a` to avoid/fix bug in `encodeEntitiesNum()`
    - potential culprits for this issue: VSCode or Prettier
  - add tests

### [3.7.25](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/strings@3.7.25/packages/strings) (2024-03-18)

#### ♻️ Refactoring

- minor update slugify()/slugifyGH() regexps ([03b77d1](https://codeberg.org/thi.ng/umbrella/commit/03b77d1))

# Change Log

- **Last updated**: 2026-12-23T16:50:29Z
- **Generator**: [thi.ng/monopub](https://thi.ng/monopub)

All notable changes to this project will be documented in this file.
Only versions published since **2023-01-01** are listed here.
Please consult the Git history for older version information.
See [Conventional Commits](https://conventionalcommits.org/) for commit guidelines.

**Note:** Unlisted _patch_ versions only involve non-code or otherwise excluded changes
and/or version bumps of transitive dependencies.

## [6.11.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.11.0/packages/webgl) (2026-12-23)

#### 🚀 Features

- update glCanvas() return type & adaptDPI handling ([736d9f1](https://codeberg.org/thi.ng/umbrella/commit/736d9f1))
  - update `glCanvas()` to return correct WebGL context type (default to v2)
  - update `adaptDPI` option to allow specifying fixed DPR
- add/update types ([e47109c](https://codeberg.org/thi.ng/umbrella/commit/e47109c))
- add support for transform [feedbac](https://codeberg.org/thi.ng/umbrella/commit/feedbac)k ([6bd2c3e](https://codeberg.org/thi.ng/umbrella/commit/6bd2c3e))
  - add types
  - update model, shader, multipass specs
  - update `IShader` & `Shader`
  - update `draw()`
  - update `compileModel()`
  - add `compileTransformFeedback()`
  - update `defMultiPass()`
- enable uniform support for webgl2 matrix types ([8c90a55](https://codeberg.org/thi.ng/umbrella/commit/8c90a55))

#### ♻️ Refactoring

- update `defCubeModel()`, `defQuadModel()` return types ([5cd3dee](https://codeberg.org/thi.ng/umbrella/commit/5cd3dee))

## [6.10.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.10.0/packages/webgl) (2026-08-25)

#### 🚀 Features

- update/rewrite/extend `PHONG` shader preset ([393d9fc](https://codeberg.org/thi.ng/umbrella/commit/393d9fc))
  - simplify uniforms
  - add support for UVs & texture-based diffuse color

#### 🩹 Bug fixes

- allow pre-compiled shaders in `UncompiledModelSpec` ([77dc292](https://codeberg.org/thi.ng/umbrella/commit/77dc292))

### [6.9.95](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.9.95/packages/webgl) (2026-02-07)

#### ♻️ Refactoring

- replace deprecated `unsupported()` call sites in all pkgs ([3abbddf](https://codeberg.org/thi.ng/umbrella/commit/3abbddf))

### [6.9.90](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.9.90/packages/webgl) (2025-12-03)

#### ♻️ Refactoring

- update for-loops (use const where possible) ([5ceaf1a](https://codeberg.org/thi.ng/umbrella/commit/5ceaf1a))

### [6.9.88](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.9.88/packages/webgl) (2025-11-25)

#### ♻️ Refactoring

- update `compileModel()` to also accept array of model specs ([bf43a0c](https://codeberg.org/thi.ng/umbrella/commit/bf43a0c))

### [6.9.30](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.9.30/packages/webgl) (2025-01-14)

#### ♻️ Refactoring

- use optional chaining & nullish coalescing ([c5a0a13](https://codeberg.org/thi.ng/umbrella/commit/c5a0a13))

## [6.9.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.9.0/packages/webgl) (2024-06-21)

#### 🚀 Features

- add UncompiledModelSpec, update compileModel() ([95be119](https://codeberg.org/thi.ng/umbrella/commit/95be119))
- update WebGLCanvasOpts, switch to WebGL v2 by default ([6bb029e](https://codeberg.org/thi.ng/umbrella/commit/6bb029e))
  - add docs
- add `ModelSpec.instancePool` ([c4d695f](https://codeberg.org/thi.ng/umbrella/commit/c4d695f))
  - add new `instancePool` option to specify instance attribs via AttribPool
  - update `compileModel()` to support new option

#### ♻️ Refactoring

- enforce uniform naming convention of internal functions ([56992b2](https://codeberg.org/thi.ng/umbrella/commit/56992b2))

### [6.8.12](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.8.12/packages/webgl) (2024-04-20)

#### ♻️ Refactoring

- update type usage ([f584c7c](https://codeberg.org/thi.ng/umbrella/commit/f584c7c))

## [6.8.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.8.0/packages/webgl) (2024-03-09)

#### 🚀 Features

- add passCopyMain() multipass spec utility ([ba22536](https://codeberg.org/thi.ng/umbrella/commit/ba22536))

#### 🩹 Bug fixes

- update readPixels() args ([458e7ff](https://codeberg.org/thi.ng/umbrella/commit/458e7ff))

## [6.7.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.7.0/packages/webgl) (2024-03-06)

#### 🚀 Features

- update shader prelude, add sampler3D default precision ([73d7818](https://codeberg.org/thi.ng/umbrella/commit/73d7818))
  - add `precision lowp sampler3D` to prelude (WebGL2 only)
- update defMultipass(), add sampler3D support ([3f924cf](https://codeberg.org/thi.ng/umbrella/commit/3f924cf))
  - update texture & shader init
  - update MultipassOpts

### [6.6.32](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.6.32/packages/webgl) (2024-02-22)

#### ♻️ Refactoring

- update object destructuring in all pkgs & examples ([f36aeb0](https://codeberg.org/thi.ng/umbrella/commit/f36aeb0))

### [6.6.28](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.6.28/packages/webgl) (2024-02-16)

#### ♻️ Refactoring

- update LOGGER handling ([744ebed](https://codeberg.org/thi.ng/umbrella/commit/744ebed))

### [6.6.26](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.6.26/packages/webgl) (2024-02-06)

#### ♻️ Refactoring

- use shader type consts ([e9f8c4c](https://codeberg.org/thi.ng/umbrella/commit/e9f8c4c))

### [6.6.6](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.6.6/packages/webgl) (2023-11-09)

#### ♻️ Refactoring

- update all tests (packages A-S) ([e3085e4](https://codeberg.org/thi.ng/umbrella/commit/e3085e4))

#### 🧪 Tests

- update/refactor tests to use bun test runner ([8f6edb1](https://codeberg.org/thi.ng/umbrella/commit/8f6edb1))
- update/rename test files/imports (still many broken) ([1cb3c49](https://codeberg.org/thi.ng/umbrella/commit/1cb3c49))

## [6.6.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.6.0/packages/webgl) (2023-10-25)

#### 🚀 Features

- update DefShaderOpts & defShader() ([800318f](https://codeberg.org/thi.ng/umbrella/commit/800318f))
  - add `logger` option to use temp. logger for compiled GLSL output

## [6.5.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.5.0/packages/webgl) (2023-09-19)

#### 🚀 Features

- update clearCanvas(), add defaultViewport() ([a7b47a2](https://codeberg.org/thi.ng/umbrella/commit/a7b47a2))

### [6.4.20](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.4.20/packages/webgl) (2023-08-31)

#### ♻️ Refactoring

- update PassUniforms ([e79ae16](https://codeberg.org/thi.ng/umbrella/commit/e79ae16))
  - allow `resolution` uniform to also be ivec2/uvec2

### [6.4.6](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.4.6/packages/webgl) (2023-06-09)

#### 🩹 Bug fixes

- fix arg types for defBuffer()/compileAttribPool() ([71a9e16](https://codeberg.org/thi.ng/umbrella/commit/71a9e16))

## [6.4.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.4.0/packages/webgl) (2023-04-19)

#### 🚀 Features

- add retain option to ModelAttributeSpec/IndexBufferSpec ([3db4463](https://codeberg.org/thi.ng/umbrella/commit/3db4463))
  - update defBuffer()/initBuffer()
- add clearCanvas() ([ad362f9](https://codeberg.org/thi.ng/umbrella/commit/ad362f9))
- update glCanvas() return type ([4af5e04](https://codeberg.org/thi.ng/umbrella/commit/4af5e04))
  - add `resize` handler to result which can later be called to
    resize the canvas (with DPR) and update the GL viewport

## [6.3.0](https://codeberg.org/thi.ng/umbrella/src/tag/@thi.ng/webgl@6.3.0/packages/webgl) (2023-02-05)

#### 🚀 Features

- add Shader.withState() ([8a7a427](https://codeberg.org/thi.ng/umbrella/commit/8a7a427))
- update WebGLArrayBuffer/IWebGLBuffer ([c1890ce](https://codeberg.org/thi.ng/umbrella/commit/c1890ce))
  - add optional `retain` ctor arg to retain handle to
  - add .update() method
  - update IWebGLBuffer interface

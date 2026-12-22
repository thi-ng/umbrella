// SPDX-License-Identifier: Apache-2.0
import type { IObjectOf, SomeRequired } from "@thi.ng/api";
import type { AttribPool } from "@thi.ng/vector-pools";
import type { BaseWebGLBufferSpec, IndexBufferSpec } from "./buffers.js";
import type {
	AttribBufferData,
	IShader,
	ShaderSpec,
	UniformValues,
} from "./shader.js";
import type { ITexture } from "./texture.js";

export enum DrawMode {
	POINTS = 0,
	LINES = 1,
	LINE_LOOP = 2,
	LINE_STRIP = 3,
	TRIANGLES = 4,
	TRIANGLE_STRIP = 5,
	TRIANGLE_FAN = 6,
}

export type ModelAttributeSpecs = IObjectOf<
	SomeRequired<ModelAttributeSpec, "buffer">
>;
export type UncompiledModelAttributeSpecs = IObjectOf<ModelAttributeSpec>;

export interface ModelSpec {
	/**
	 * Initialized {@link IShader} instance
	 */
	shader: IShader;
	/**
	 * GLSL attribute declarations. Also see {@link ModelSpec.attribPool} as
	 * alternative input format.
	 */
	attribs: ModelAttributeSpecs;
	/**
	 * Geometry attributes given as
	 * [`AttribPool`](https://docs.thi.ng/umbrella/vector-pools/classes/AttribPool.html).
	 */
	attribPool?: AttribPool;
	/**
	 * GLSL uniform value overrides
	 */
	uniforms?: UniformValues;
	/**
	 * Buffer spec for indexed geometry
	 */
	indices?: Required<IndexBufferSpec>;
	/**
	 * Array of initialized {@link ITexture} instances.
	 * Each non-null item will be auto-bound to its respective texture unit,
	 * each time the model is drawn via {@link draw}
	 */
	textures?: ITexture[];
	/**
	 * Extra configuration for instanced geometry. Also see
	 * {@link ModelSpec.instancePool} as alternative input format.
	 */
	instances?: InstancingSpec;
	/**
	 * Instance attributes given as
	 * [`AttribPool`](https://docs.thi.ng/umbrella/vector-pools/classes/AttribPool.html).
	 */
	instancePool?: AttribPool;
	/**
	 * WebGL2 only. Transform feedback spec
	 */
	feedback?: Required<TransformFeedbackSpec>;
	/**
	 * WebGL draw mode. Defaults to `TRIANGLES`
	 */
	mode?: DrawMode;
	/**
	 * Number of vertices/indices to draw
	 */
	num: number;
}

/**
 * Version of {@link ModelSpec} in which neither any buffers nor the shader have
 * been compiled yet and the latter is only specified as {@link ShaderSpec}.
 */
export interface UncompiledModelSpec extends Omit<
	ModelSpec,
	"attribs" | "feedback" | "indices" | "instances" | "shader"
> {
	attribs: UncompiledModelAttributeSpecs;
	feedback?: TransformFeedbackSpec;
	indices?: IndexBufferSpec;
	instances?: UncompiledInstancingSpec;
	shader: ShaderSpec | IShader;
}

/**
 * Data specification of a single WebGL attribute
 */
export interface ModelAttributeSpec extends BaseWebGLBufferSpec<AttribBufferData> {
	/**
	 * Attribute element size (in component values, not bytes).
	 *
	 * @defaultValue 3
	 */
	size?: number;
	/**
	 * Auto-normalization flag when writing buffer data.
	 *
	 * @defaultValue false
	 */
	normalized?: boolean;
	/**
	 * Byte offset of 1st attrib component.
	 *
	 * @defaultValue 0
	 */
	offset?: number;
	/**
	 * Attribute stride in bytes.
	 *
	 * @defaultValue 0 (densely packed)
	 */
	stride?: number;
	/**
	 * Only used for instanced attributes. See:
	 * https://www.khronos.org/registry/OpenGL/extensions/ANGLE/ANGLE_instanced_arrays.txt
	 */
	divisor?: number;
}

export interface InstancingSpec {
	attribs: ModelAttributeSpecs;
	num: number;
}

export interface UncompiledInstancingSpec {
	attribs: UncompiledModelAttributeSpecs;
	num: number;
}

export interface TransformFeedbackSpec {
	feedback?: WebGLTransformFeedback;
	buffers: TransformFeedbackBufferSpec[];
}

export type TransformFeedbackBufferSpec = BaseWebGLBufferSpec<AttribBufferData>;

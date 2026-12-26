// SPDX-License-Identifier: Apache-2.0
import type { IObjectOf, Maybe } from "@thi.ng/api";
import type { AttribPool } from "@thi.ng/vector-pools";
import type { IFbo, IndexBufferSpec } from "./buffers.js";
import type { ExtensionBehaviors } from "./ext.js";
import type {
	InstancingSpec,
	ModelAttributeSpecs,
	ModelSpec,
	TransformFeedbackSpec,
	UncompiledInstancingSpec,
	UncompiledModelAttributeSpecs,
} from "./model.js";
import type {
	DefShaderOpts,
	ShaderAttribSpecs,
	ShaderFeedbackSpec,
	ShaderFn,
	ShaderState,
	ShaderVaryingSpecs,
	UniformDecl,
	UniformValues,
} from "./shader.js";
import type { ITexture, TextureOpts } from "./texture.js";

export interface Multipass {
	start(): void;
	stop(): void;
	update(time?: number): void;
	/**
	 * Executes a single shader pass only.
	 *
	 * @param id
	 * @param time
	 */
	singlePass(id: number, time: number): void;

	fbos: Maybe<IFbo>[];
	models: ModelSpec[];
	passes: PassOpts[];
	textures: IObjectOf<ITexture>;
}

export interface MultipassOpts {
	gl: WebGLRenderingContext;
	textures: IObjectOf<Partial<TextureOpts>>;
	passes: PassOpts[];
	width: number;
	height: number;
	depth?: number;
	uniforms?: Partial<PassUniforms>;
	uniformVals?: UniformValues;
	shaderOpts?: Partial<DefShaderOpts>;
}

export interface PassOpts {
	vs?: string | ShaderFn;
	fs: string | ShaderFn;
	model?: UncompiledPassModelSpec;
	inputs: string[];
	outputs: string[];
	attribs?: ShaderAttribSpecs;
	varying?: ShaderVaryingSpecs;
	feedback?: ShaderFeedbackSpec;
	uniforms?: Partial<PassUniforms>;
	uniformVals?: UniformValues;
	pre?: string;
	post?: string;
	replacePrelude?: boolean;
	generateDecls?: boolean;
	state?: Partial<ShaderState>;
	ext?: ExtensionBehaviors;
}

export interface PassUniforms {
	inputs: never;
	outputs: never;
	resolution: "vec2" | "ivec2" | "uvec2";
	time: "float";
	[id: string]: UniformDecl;
}

export interface PassModelSpec {
	attribs: ModelAttributeSpecs;
	attribPool?: AttribPool;
	indices?: Required<IndexBufferSpec>;
	instances?: InstancingSpec;
	mode?: GLenum;
	num: number;
}

export interface UncompiledPassModelSpec {
	attribs: UncompiledModelAttributeSpecs;
	attribPool?: AttribPool;
	indices?: IndexBufferSpec;
	instances?: UncompiledInstancingSpec;
	feedback?: TransformFeedbackSpec;
	mode?: GLenum;
	num: number;
}

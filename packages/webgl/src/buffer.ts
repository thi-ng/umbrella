// SPDX-License-Identifier: Apache-2.0
import {
	BIT_SHIFTS,
	asGLType,
	typedArrayType,
	type TypedArray,
} from "@thi.ng/api/typedarray";
import { isArray } from "@thi.ng/checks/is-array";
import { isPlainObject } from "@thi.ng/checks/is-plain-object";
import { unsupportedFeature } from "@thi.ng/errors/unsupported";
import type { AttribPool } from "@thi.ng/vector-pools";
import type {
	BaseWebGLBufferSpec,
	IWebGLBuffer,
	IndexBufferSpec,
} from "./api/buffers.js";
import {
	DrawMode,
	type ModelAttributeSpecs,
	type ModelSpec,
	type TransformFeedbackSpec,
	type UncompiledModelAttributeSpecs,
	type UncompiledModelSpec,
} from "./api/model.js";
import type { ShaderSpec } from "./api/shader.js";
import { isGL2Context } from "./checks.js";
import { error } from "./error.js";
import { defShader } from "./shader.js";

export class WebGLArrayBuffer<T extends TypedArray> implements IWebGLBuffer<T> {
	gl: WebGLRenderingContext;
	buffer: WebGLBuffer;
	target: number;
	mode: number;
	data?: T;

	constructor(
		gl: WebGLRenderingContext,
		data?: T,
		target: GLenum = gl.ARRAY_BUFFER,
		mode: GLenum = gl.STATIC_DRAW,
		retain = false
	) {
		this.gl = gl;
		this.buffer = gl.createBuffer() || error("error creating WebGL buffer");
		this.target = target;
		this.mode = mode;
		if (data) {
			this.set(data);
			if (retain) this.data = data;
		}
	}

	bind() {
		this.gl.bindBuffer(this.target, this.buffer);
		return true;
	}

	unbind() {
		this.gl.bindBuffer(this.target, null);
		return true;
	}

	release() {
		if (this.buffer) {
			this.gl.deleteBuffer(this.buffer);
			delete (<any>this).buffer;
		}
		return true;
	}

	/**
	 * Re-applies retained data (from ctor arg) using
	 * {@link WebGLArrayBuffer.set}. Presumably the underlying data has been
	 * updated elsewhere, but needs to be reflected to WebGL.
	 *
	 * @remarks
	 * If no data is retained, this method is a no-op.
	 */
	update() {
		if (this.data) this.set(this.data);
	}

	set(data: T, mode = this.mode) {
		this.bind();
		this.gl.bufferData(this.target, data, mode);
		if (this.data) this.data = data;
	}

	setChunk(data: T, byteOffset = 0) {
		this.bind();
		this.gl.bufferSubData(this.target, byteOffset, data);
		if (this.data) {
			this.data.set(
				data,
				byteOffset >>> BIT_SHIFTS[typedArrayType(data)]
			);
		}
	}
}

export const defBuffer = (
	gl: WebGLRenderingContext,
	data?: TypedArray,
	target: GLenum = gl.ARRAY_BUFFER,
	mode: GLenum = gl.STATIC_DRAW,
	retain = false
) => new WebGLArrayBuffer(gl, data, target, mode, retain);

/**
 * Takes a model spec (or array of specs) and compiles all buffers (attributes,
 * indices) and shaders (if not already compiled), then returns compiled spec(s),
 * ready for use with {@link draw}.
 *
 * @param gl
 * @param spec
 * @param mode
 */
export function compileModel(
	gl: WebGLRenderingContext,
	spec: ModelSpec | UncompiledModelSpec,
	mode?: GLenum
): ModelSpec;
export function compileModel(
	gl: WebGLRenderingContext,
	spec: (ModelSpec | UncompiledModelSpec)[],
	mode?: GLenum
): ModelSpec[];
export function compileModel(
	gl: WebGLRenderingContext,
	spec: any,
	mode?: GLenum
) {
	return isArray(spec)
		? spec.map((x) => __compileModel(gl, x, mode))
		: __compileModel(gl, spec, mode);
}

/** @internal */
const __compileModel = (
	gl: WebGLRenderingContext,
	spec: ModelSpec | UncompiledModelSpec,
	mode: GLenum = gl.STATIC_DRAW
): ModelSpec => {
	if (spec.attribPool) {
		spec.attribs = compileAttribPool(
			gl,
			spec.attribPool,
			undefined,
			gl.ARRAY_BUFFER,
			mode
		);
	} else {
		__compileAttribs(gl, spec.attribs, mode);
	}
	if (spec.instancePool) {
		spec.instances = {
			attribs: compileAttribPool(
				gl,
				spec.instancePool,
				undefined,
				gl.ARRAY_BUFFER,
				mode
			),
			num: spec.instancePool.capacity,
		};
	} else if (spec.instances) {
		__compileAttribs(gl, spec.instances.attribs, mode);
	}
	spec.mode == null && (spec.mode = DrawMode.TRIANGLES);
	compileIndices(gl, spec.indices, mode);
	if (spec.feedback) {
		if (!isGL2Context(gl)) unsupportedFeature("transform feedback");
		compileTransformFeedback(gl, spec.feedback);
	}
	if (isPlainObject(spec.shader)) {
		spec.shader = defShader(gl, <ShaderSpec>spec.shader);
	}
	// TODO auto-create VAO & inject into model spec?
	return <ModelSpec>spec;
};

/** @internal */
const __initBuffer = (
	gl: WebGLRenderingContext,
	src: BaseWebGLBufferSpec<any>,
	type: GLenum,
	mode: GLenum
) => {
	if (src.buffer) {
		src.data && src.buffer.set(<any>src.data);
	} else {
		src.buffer = new WebGLArrayBuffer(gl, src.data, type, mode, src.retain);
	}
};

/** @internal */
const __compileAttribs = (
	gl: WebGLRenderingContext,
	attribs: UncompiledModelAttributeSpecs,
	mode: GLenum
) => {
	if (attribs) {
		for (const id in attribs) {
			__initBuffer(
				gl,
				attribs[id],
				gl.ARRAY_BUFFER,
				attribs[id].mode ?? mode
			);
		}
	}
	return attribs;
};

export const compileAttribPool = (
	gl: WebGLRenderingContext,
	pool: AttribPool,
	ids?: string[],
	target: GLenum = gl.ARRAY_BUFFER,
	mode: GLenum = gl.STATIC_DRAW
) => {
	const buf = defBuffer(gl, pool.bytes(), target, mode, true);
	const spec = <ModelAttributeSpecs>{};
	for (const id of ids || Object.keys(pool.specs)) {
		const attr = pool.specs[id];
		spec[id] = {
			buffer: buf,
			size: attr.size,
			type: asGLType(attr.type),
			stride: pool.byteStride,
			offset: attr.byteOffset,
		};
	}
	return spec;
};

export const compileIndices = (
	gl: WebGLRenderingContext,
	index?: IndexBufferSpec,
	mode: GLenum = gl.STATIC_DRAW
) => {
	if (index) {
		__initBuffer(gl, index, gl.ELEMENT_ARRAY_BUFFER, mode);
	}
	return index;
};

export const compileTransformFeedback = (
	gl: WebGL2RenderingContext,
	spec: TransformFeedbackSpec
) => {
	if (!spec.feedback) {
		spec.feedback = gl.createTransformFeedback();
	}
	for (let b of spec.buffers) {
		__initBuffer(gl, b, gl.ARRAY_BUFFER, gl.DYNAMIC_COPY);
	}
	return spec;
};

export const compileVAO = (gl: WebGLRenderingContext, spec: ModelSpec) => {
	if (spec.shader) {
		const isGL2 = isGL2Context(gl);
		const ext = !isGL2 ? gl.getExtension("OES_vertex_array_object") : null;
		if (isGL2 || ext) {
			let vao: WebGLVertexArrayObject;
			if (isGL2) {
				vao = (<WebGL2RenderingContext>gl).createVertexArray()!;
				(<WebGL2RenderingContext>gl).bindVertexArray(vao);
			} else {
				vao = ext!.createVertexArrayOES()!;
				ext!.bindVertexArrayOES(vao);
			}
			!!vao && error("error creating VAO");
			spec.shader.bindAttribs(spec.attribs);
			if (spec.indices!) {
				spec.indices!.buffer!.bind();
			}
			spec.shader.unbind(<any>null);
			if (isGL2) {
				(<WebGL2RenderingContext>gl).bindVertexArray(null);
			} else {
				ext!.bindVertexArrayOES(null);
			}
			return vao;
		}
	}
};

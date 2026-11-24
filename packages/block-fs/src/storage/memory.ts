// SPDX-License-Identifier: Apache-2.0
import { isArrayBufferLike } from "@thi.ng/checks/is-arraybufferlike";
import { illegalArgs } from "@thi.ng/errors/illegal-arguments";
import type { BlockStorageOpts, IBlock } from "../api.js";
import { ABlockStorage } from "./astorage.js";

export class MemoryBlock implements IBlock {
	constructor(
		public readonly storage: MemoryBlockStorage,
		public readonly id: number
	) {}

	async load() {
		const { storage } = this;
		storage.logger.debug("load block", this.id);
		const size = storage.blockSize;
		const offset = this.id * size;
		// TODO add middleware support?
		return storage.buffer.subarray(offset, offset + size);
	}

	async save(data: Uint8Array) {
		const { storage } = this;
		storage.ensureBlockSize(data);
		storage.logger.debug("save block", this.id);
		// TODO add middleware support?
		storage.buffer.set(data, this.id * storage.blockSize);
	}

	async delete() {
		const size = this.storage.blockSize;
		this.storage.buffer.fill(0, this.id * size, (this.id + 1) * size);
	}
}

/**
 * Configuration options for {@link MemoryBlockStorage}.
 */
export interface MemoryBlockStorageOpts extends BlockStorageOpts {
	/**
	 * Optional, pre-defined/loaded byte buffer. Must have at least `numBlocks *
	 * blockSize` capacity.
	 */
	buffer?: Uint8Array | ArrayBufferLike;
}

export class MemoryBlockStorage extends ABlockStorage<MemoryBlock> {
	buffer: Uint8Array;

	constructor(opts: MemoryBlockStorageOpts) {
		super(opts);
		const size = this.numBlocks * this.blockSize;
		const buffer = opts.buffer
			? isArrayBufferLike(opts.buffer)
				? new Uint8Array(opts.buffer)
				: opts.buffer
			: undefined;
		if (buffer && buffer.length < size) {
			illegalArgs(
				`given buffer is too small, expected at least ${size} bytes`
			);
		}
		this.buffer = buffer ?? new Uint8Array(size);
	}

	async hasBlock(id: number) {
		this.ensureValidID(id);
		return true;
	}

	ensureBlock(id: number) {
		this.ensureValidID(id);
		return this.blocks[id] ?? (this.blocks[id] = new MemoryBlock(this, id));
	}
}

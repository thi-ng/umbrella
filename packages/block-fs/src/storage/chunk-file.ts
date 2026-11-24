// SPDX-License-Identifier: Apache-2.0
import type { Maybe } from "@thi.ng/api";
import { clz32, type Pow2 } from "@thi.ng/binary";
import { deleteFile, readBinaryAsync, writeFile } from "@thi.ng/file-io";
import { padLeft } from "@thi.ng/strings";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import type { BlockStorageOpts, IBlock } from "../api.js";
import { ABlockStorage } from "./astorage.js";

const Z8 = padLeft(8, "0");

export class ChunkFileBlock implements IBlock {
	constructor(
		public storage: ChunkFileBlockStorage,
		public parent: ChunkFile,
		public id: number
	) {}

	async load() {
		return this.parent.load(this.id);
	}

	async save(data: Uint8Array) {
		return this.parent.save(this.id, data);
	}

	async delete() {
		return this.parent.delete(this.id);
	}
}

export class ChunkFile {
	buffer!: Uint8Array;
	ioBuffer!: Uint8Array;
	blockStates: number;

	constructor(
		public storage: ChunkFileBlockStorage,
		public id: number
	) {
		this.blockStates = storage.idMask;
	}

	async load(blockID: number) {
		const { storage } = this;
		const size = storage.blockSize;
		if (!this.buffer) {
			const middleware = this.storage.middleware;
			const path = storage.getChunkPath(this.id);
			const startID = this.id << storage.idShift;
			if (existsSync(path)) {
				this.buffer = await readBinaryAsync(path, storage.logger);
				if (middleware) {
					this.ioBuffer = this.buffer.slice();
					for (let i = 0; i < storage.blocksPerChunk; i++) {
						const offset = i * size;
						await middleware.read(
							this.ioBuffer.subarray(offset, offset + size),
							this.buffer.subarray(offset, offset + size),
							startID + i
						);
					}
				}
			} else {
				const chunkSize = size * storage.blocksPerChunk;
				this.buffer = new Uint8Array(chunkSize);
				if (middleware) {
					// pre-apply *write* middleware for all blocks in this chunk
					// so that when the chunk is written and subsequently read,
					// unused blocks will correctly decode as zeroed
					this.ioBuffer = new Uint8Array(chunkSize);
					for (let i = 0; i < storage.blocksPerChunk; i++) {
						const offset = i * size;
						await middleware.write(
							this.buffer,
							this.ioBuffer.subarray(offset, offset + size),
							startID + i
						);
					}
				}
			}
		}
		const offset = (blockID & storage.idMask) * size;
		return this.buffer.slice(offset, offset + size);
	}

	async save(blockID: number, data: Uint8Array) {
		const { storage } = this;
		storage.ensureBlockSize(data);
		const size = storage.blockSize;
		const offset = (blockID & storage.idMask) * size;
		this.buffer.set(data, offset);
		let buf = this.buffer;
		const middleware = this.storage.middleware;
		if (middleware) {
			await middleware.write(
				data,
				this.ioBuffer.subarray(offset, offset + size),
				blockID
			);
			buf = this.ioBuffer;
		}
		storage.logger.debug("save block", blockID, offset, data, buf);
		writeFile(storage.getChunkPath(this.id), buf, null, storage.logger);
	}

	async delete(blockID: number) {
		const { storage } = this;
		blockID &= storage.idMask;
		this.blockStates &= ~blockID;
		const size = storage.blockSize;
		const offset = (blockID & storage.idMask) * size;
		const middleware = this.storage.middleware;
		if (middleware) {
			await middleware.write(
				new Uint8Array(size),
				this.ioBuffer.subarray(offset, offset + size),
				blockID
			);
		} else {
			this.buffer.fill(0, offset, offset + size);
			this.ioBuffer.fill(0, offset, offset + size);
		}
		if (!this.blockStates) {
			deleteFile(storage.getChunkPath(this.id), storage.logger);
		} else {
			writeFile(
				storage.getChunkPath(this.id),
				this.ioBuffer,
				null,
				storage.logger
			);
		}
	}
}

/**
 * Configuration options for {@link FileBlockStorage}.
 */
export interface ChunkFileBlockStorageOpts extends BlockStorageOpts {
	/**
	 * Path to host filesystem base directory used for storing blocks.
	 */
	baseDir: string;
	/**
	 * Number of blocks per physical file.
	 *
	 * @defaulValue 8
	 */
	blocksPerChunk?: Pow2;
}

export class ChunkFileBlockStorage extends ABlockStorage<ChunkFileBlock> {
	baseDir: string;
	blocksPerChunk: number;
	idShift: number;
	idMask: number;

	chunks: Maybe<ChunkFile>[] = [];

	constructor(opts: ChunkFileBlockStorageOpts) {
		super(opts);
		this.baseDir = opts.baseDir;
		this.blocksPerChunk = opts.blocksPerChunk ?? 8;
		this.idShift = 31 - clz32(this.blocksPerChunk);
		this.idMask = (1 << this.idShift) - 1;
	}

	async hasBlock(id: number) {
		this.ensureValidID(id);
		id >>>= this.idShift;
		return !!this.chunks[id] || existsSync(this.getChunkPath(id));
	}

	ensureBlock(id: number) {
		this.ensureValidID(id);
		let block = this.blocks[id];
		if (!block) {
			const chunkID = id >>> this.idShift;
			let chunk = this.chunks[chunkID];
			if (!chunk) {
				this.chunks[chunkID] = chunk = new ChunkFile(this, chunkID);
			}
			this.blocks[id] = block = new ChunkFileBlock(this, chunk, id);
		}
		return block;
	}

	getPath(id: number) {
		return this.getChunkPath(id >>> this.idShift);
	}

	getChunkPath(id: number) {
		return resolve(join(this.baseDir, Z8(id)));
	}
}

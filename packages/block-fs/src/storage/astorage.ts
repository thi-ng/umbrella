// SPDX-License-Identifier: Apache-2.0
import type { Maybe } from "@thi.ng/api";
import type { Pow2 } from "@thi.ng/binary";
import type { UintArray } from "@thi.ng/checks";
import { assert } from "@thi.ng/errors/assert";
import { illegalArgs } from "@thi.ng/errors/illegal-arguments";
import type { ILogger } from "@thi.ng/logger";
import { NULL_LOGGER } from "@thi.ng/logger/null";
import type {
	BlockStorageOpts,
	IBlock,
	IBlockStorage,
	IStorageMiddleware,
} from "../api.js";

export abstract class ABlockStorage<T extends IBlock> implements IBlockStorage {
	protected blocks: Maybe<T>[] = [];
	logger: ILogger;
	blockSize: Pow2;
	numBlocks: number;
	middleware?: IStorageMiddleware;

	constructor(opts: BlockStorageOpts) {
		this.logger = opts.logger ?? NULL_LOGGER;
		this.blockSize = opts.blockSize;
		this.numBlocks = opts.numBlocks;
		this.middleware = opts.middleware;
		this.middleware?.init(this);
	}

	abstract hasBlock(id: number): Promise<boolean>;

	abstract ensureBlock(id: number): T;

	ensureBlockSize(data: UintArray) {
		if (data.length !== this.blockSize) {
			illegalArgs(`wrong block size: ${data.length}`);
		}
	}

	loadBlock(id: number) {
		return this.ensureBlock(id).load();
	}

	saveBlock(id: number, data: Uint8Array) {
		return this.ensureBlock(id).save(data);
	}

	deleteBlock(id: number) {
		const block = this.blocks[id];
		assert(!!block, `block not yet initialized`);
		this.blocks[id] = undefined;
		return block!.delete();
	}

	protected ensureValidID(id: number) {
		assert(id >= 0 && id < this.numBlocks, `invalid block ID: ${id}`);
	}
}

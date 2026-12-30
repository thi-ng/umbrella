// SPDX-License-Identifier: Apache-2.0
import type { Fn, Fn0, Maybe } from "@thi.ng/api";
import type { IReadWriteBuffer } from "@thi.ng/buffers";

export type ChannelValue<T> = [T, Fn<boolean, void>];

export type ChannelBuffer<T> = IReadWriteBuffer<ChannelValue<T>>;

export interface IClosable {
	close(): void;
	closed(): boolean;
}

export interface IReadable<T> {
	read(): Promise<Maybe<T>>;
}

export interface IWriteable<T> {
	write(val: T): Promise<boolean>;
	writable(): boolean;
}

export interface IChannel<T>
	extends AsyncIterable<T>, IReadable<T>, IWriteable<T>, IClosable {
	outstandingWrites(): number;
	poll(): Maybe<T>;
	race(): RacePromise<T>;
}

export type TopicFn<T> = Fn<T, string>;

export const RACE_HANDLE = Symbol("raceHandle");

export interface RaceHandle {
	cancel: Fn0<void>;
	onWin?: Fn0<void>;
	settled: boolean;
}

export type RacePromise<T> = Promise<IChannel<T>> & {
	[RACE_HANDLE]?: RaceHandle;
};

// SPDX-License-Identifier: Apache-2.0
import type { Fn0 } from "@thi.ng/api";
import type { Channel } from "./channel.js";

export const RACE_HANDLE = Symbol("raceHandle");

export interface RaceHandle<T> {
	cancel: Fn0<void>;
	settled: boolean;
	onWin?: Fn0<void>;
}

export type RacePromise<T> = Promise<Channel<T>> & {
	[RACE_HANDLE]?: RaceHandle<T>;
};

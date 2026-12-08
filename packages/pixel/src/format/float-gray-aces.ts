// SPDX-License-Identifier: Apache-2.0
import { clamp01 } from "@thi.ng/math/interval";
import { __luminanceABGR } from "../internal/utils.js";
import { defFloatGrayTonemap } from "./float-tonemap.js";

/**
 * Single channel ACES mapping.
 *
 * @internal
 */
const __aces = (x: number) =>
	clamp01((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14));

/**
 * Inverse of {@link __aces}.
 *
 * @internal
 */
const __acesInv = (x: number) =>
	(0.59 * x -
		0.03 +
		Math.sqrt((0.03 - 0.59 * x) ** 2 + 0.56 * x * (2.51 - 2.43 * x))) /
	(5.02 - 4.86 * x);

/**
 * Single channel float pixel format with applied ACES tonemapping when
 * converting to/from ABGR. Channel value range is: [0, 1e6]
 *
 * @remarks
 * References:
 *
 * - https://knarkowicz.wordpress.com/2016/01/06/aces-filmic-tone-mapping-curve/
 * - https://www.desmos.com/calculator/unlsjwj9zn
 */
export const FLOAT_GRAY_ACES = defFloatGrayTonemap({
	range: [0, 1e6],
	normalized: __aces,
	fromNormalized: __acesInv,
	fromABGR: (x, out = []) => {
		out[0] = __acesInv(__luminanceABGR(x));
		return out;
	},
	toABGR: (src) => {
		const x = (__aces(src[0]) * 255) | 0;
		return 0xff000000 | (x << 16) | (x << 8) | x;
	},
});

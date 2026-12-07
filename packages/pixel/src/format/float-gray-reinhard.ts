// SPDX-License-Identifier: Apache-2.0
import { __luminanceABGR } from "../internal/utils.js";
import { defFloatGrayTonemap } from "./float-tonemap.js";

/**
 * Single channel float pixel format with applied Reinhard tonemapping when
 * converting to/from ABGR. Channel value range is: [0, 1e6]
 *
 * @remarks
 * Uses the basic form of Reinhard: `y = x / (1 + x)`
 *
 * References:
 * - https://bruop.github.io/tonemapping/
 * - https://www-old.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
 */
export const FLOAT_GRAY_REINHARD = defFloatGrayTonemap({
	range: [0, 1e6],
	normalized: (x) => x / (1 + x),
	fromNormalized: (x) => x / (1 - x),
	fromABGR: (x, out = []) => {
		x = Math.min(__luminanceABGR(x), 0.999999);
		out[0] = x / (1 - x);
		return out;
	},
	toABGR: (src) => {
		let x = src[0];
		x = ((x / (1 + x)) * 255) | 0;
		return 0xff000000 | (x << 16) | (x << 8) | x;
	},
});

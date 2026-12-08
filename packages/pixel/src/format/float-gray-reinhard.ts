// SPDX-License-Identifier: Apache-2.0
import { clamp01 } from "@thi.ng/math/interval";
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

/**
 * Higher order HDR float format preset. Similar to {@link FLOAT_GRAY_REINHARD},
 * but with configurable white point (i.e. desired value which is considered
 * pure white, mapped to 1.0 in SDR).
 *
 * @remarks
 * Uses this form of Reinhard: `y = (x * (1 + x / (white^2))) / (1 + x)`. In the
 * literature this formula assumes `x` here is a prescaled luminance value (i.e.
 * `L' = L / (9.6 * Lavg)`, where `Lavg` is the image's mean luminance, obtained
 * separately). However, this is not (and cannot) be considered here, but also
 * is not essential for the purposes of this pixel format. If needed, apply this
 * prescaling described manually prior to any SDR conversion.
 *
 * References:
 * - https://bruop.github.io/tonemapping/
 * - https://www-old.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
 *
 * @param white
 */
export const FLOAT_GRAY_REINHARD_CUSTOM = (white: number) => {
	const white2 = white ** 2;
	const white4 = white ** 4;
	const white24 = white2 * 4;
	const __reinhard = (x: number) => clamp01((x * (1 + x / white2)) / (1 + x));
	const __reinhardInv = (x: number) =>
		(white2 * (x - 1) + Math.sqrt(white4 * (1 - x) ** 2 + white24 * x)) / 2;
	return defFloatGrayTonemap({
		range: [0, 1e6],
		normalized: __reinhard,
		fromNormalized: __reinhardInv,
		fromABGR: (x, out = []) => {
			out[0] = __reinhardInv(__luminanceABGR(x));
			return out;
		},
		toABGR: (src) => {
			const x = (__reinhard(src[0]) * 255) | 0;
			return 0xff000000 | (x << 16) | (x << 8) | x;
		},
	});
};

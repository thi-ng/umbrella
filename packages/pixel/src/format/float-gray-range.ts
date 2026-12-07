// SPDX-License-Identifier: Apache-2.0
import { fit, fitClamped } from "@thi.ng/math/fit";
import { mix } from "@thi.ng/math/mix";
import { __luminanceABGR } from "../internal/utils.js";
import { defFloatGrayTonemap } from "./float-tonemap.js";

/**
 * Higher order, single channel float pixel format using provided `[min,max]`
 * value range, instead of usual `[0,1]` interval.
 *
 * @param min
 * @param max
 */
export const FLOAT_GRAY_RANGE = (min: number, max: number) =>
	defFloatGrayTonemap({
		range: [min, max],
		normalized: (val) => fitClamped(val, min, max, 0, 1),
		fromNormalized: (val) => mix(min, max, val),
		fromABGR: (src) => [mix(min, max, __luminanceABGR(src) / 255)],
		toABGR: (src) =>
			((fit(src[0], min, max, 0, 255) | 0) * 0x010101) | 0xff000000,
	});

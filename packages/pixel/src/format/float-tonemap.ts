// SPDX-License-Identifier: Apache-2.0
import { Lane, type FloatFormat } from "../api.js";

export type TonemapSpec = Pick<
	FloatFormat,
	"range" | "normalized" | "fromNormalized" | "fromABGR" | "toABGR"
>;

/**
 * High-order float format definition for tonemapped single-channel formats.
 *
 * @remarks
 * See {@link FLOAT_GRAY_RANGE} and {@link FLOAT_GRAY_REINHARD}.
 *
 * @param spec
 */
export const defFloatGrayTonemap = (spec: TonemapSpec): FloatFormat => ({
	__float: true,
	alpha: false,
	gray: true,
	channels: [Lane.RED],
	shift: { [Lane.RED]: 0 },
	size: 1,
	...spec,
});

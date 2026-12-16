// SPDX-License-Identifier: Apache-2.0
import type { FnN } from "@thi.ng/api";
import { HALF_PI, PI, TAU } from "./api.js";

const { cos, sin, sqrt } = Math;

const __ease01 =
	(fn: FnN): FnN =>
	(t) =>
		t <= 0 ? 0 : t >= 1 ? 1 : fn(t);

export const defEaseInExp = (k: number) => __ease01((t) => t ** k);

export const defEaseOutExp = (k: number) => __ease01((t) => 1 - (1 - t) ** k);

export const defEaseInOutExp = (k: number) => {
	const k2 = 2 ** (k - 1);
	return __ease01((t) => (t < 0.5 ? k2 * t ** k : 1 - (-2 * t + 2) ** k / 2));
};

export const easeLinear = __ease01((t) => t);

export const easeIn2 = defEaseInExp(2);
export const easeOut2 = defEaseOutExp(2);
export const easeInOut2 = defEaseInOutExp(2);

export const easeIn3 = defEaseInExp(3);
export const easeOut3 = defEaseOutExp(3);
export const easeInOut3 = defEaseInOutExp(3);

export const easeIn4 = defEaseInExp(4);
export const easeOut4 = defEaseOutExp(4);
export const easeInOut4 = defEaseInOutExp(4);

export const easeIn5 = defEaseInExp(5);
export const easeOut5 = defEaseOutExp(5);
export const easeInOut5 = defEaseInOutExp(5);

export const easeInBack = __ease01((t) => 2.70158 * t ** 3 - 1.70158 * t ** 2);
export const easeOutBack = __ease01(
	(t) => 2.70158 * (t - 1) ** 3 + 1 + 1.70158 * (t - 1) ** 2
);
export const easeInOutBack = __ease01((t) =>
	t < 0.5
		? ((2 * t) ** 2 * ((2.5949095 + 1) * 2 * t - 2.5949095)) / 2
		: ((2 * t - 2) ** 2 * ((2.5949095 + 1) * (t * 2 - 2) + 2.5949095) + 2) /
			2
);

/**
 * Unclamped version (used by other easings)
 *
 * @internal
 */
const __easeOutBounce: FnN = (t) =>
	t < 1 / 2.75
		? 7.5625 * (t * t)
		: t < 2 / 2.75
			? 7.5625 * (t - 1.5 / 2.75) * (t - 1.5 / 2.75) + 0.75
			: t < 2.5 / 2.75
				? 7.5625 * (t - 2.25 / 2.75) * (t - 2.25 / 2.75) + 0.9375
				: 7.5625 * (t - 2.625 / 2.75) * (t - 2.625 / 2.75) + 0.984375;

export const easeInBounce = __ease01((t) => 1 - __easeOutBounce(1 - t));

export const easeOutBounce = __ease01(__easeOutBounce);
export const easeInOutBounce = __ease01((t) =>
	t < 0.5
		? (1 - __easeOutBounce(1 - 2 * t)) / 2
		: (1 + __easeOutBounce(2 * t - 1)) / 2
);

export const easeInCirc = __ease01((t) => 1 - sqrt(1 - t ** 2));
export const easeOutCirc = __ease01((t) => sqrt(1 - (t - 1) ** 2));
export const easeInOutCirc = __ease01((t) =>
	t < 0.5
		? (1 - sqrt(1 - (2 * t) ** 2)) / 2
		: (sqrt(1 - (-2 * t + 2) ** 2) + 1) / 2
);

export const easeInElastic = __ease01(
	(t) => -(2 ** (10 * t - 10)) * sin((t * 10 - 10.75) * (TAU / 3))
);
export const easeOutElastic = __ease01(
	(t) => 2 ** (-10 * t) * sin((t * 10 - 0.75) * (TAU / 3)) + 1
);
export const easeInOutElastic = __ease01((t) =>
	t < 0.5
		? -(2 ** (20 * t - 10) * sin((20 * t - 11.125) * (TAU / 4.5))) / 2
		: (2 ** (-20 * t + 10) * sin((20 * t - 11.125) * (TAU / 4.5))) / 2 + 1
);

export const easeInExp2 = __ease01((t) => 2 ** (10 * t - 10));
export const easeOutExp2 = __ease01((t) => 1 - 2 ** (-10 * t));
export const easeInOutExp2 = __ease01((t) =>
	t < 0.5 ? 2 ** (20 * t - 10) / 2 : (2 - 2 ** (-20 * t + 10)) / 2
);

export const easeInSine = __ease01((t) => 1 - cos(t * HALF_PI));
export const easeOutSine = __ease01((t) => sin(t * HALF_PI));
export const easeInOutSine = __ease01((t) => (1 - cos(PI * t)) / 2);

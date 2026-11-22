// SPDX-License-Identifier: Apache-2.0
import { reactive, sync } from "@thi.ng/rstream";
import type { Registry } from "./api.js";
import { calculator, concentration, result, volume } from "./common.js";

export const solutionMix = (registry: Registry) => {
	const v1 = reactive(100);
	const v3 = reactive(200);
	const c1 = reactive(15);
	const c3 = reactive(18);
	// combine reactive values and compute results
	const v2 = sync({ src: { v1, v3 } }).map(({ v1, v3 }) => v3 - v1);
	const c2 = sync({ src: { v1, v3, c1, c3 } }).map(({ v1, v3, c1, c3 }) =>
		Math.round((c3 * v3 - c1 * v1) / 100)
	);
	return calculator(
		registry,
		{
			title: "Solution mix",
			desc:
				"Compute volume and concentration needed to mix with solution A " +
				"(with volume `V1` and concentration `C1`) " +
				"to obtain final volume `V3` and concentration `C3`. ",
			formula: `V2 = V3 - V1\nC2 = ((C3 * V3) - (C1 * V1)) / 100`,
		},
		volume("V1", "Initial volume", v1),
		concentration("C1", "Initial concentration", c1),
		volume("V3", "Target volume", v3),
		concentration("C3", "Target concentration", c3),
		result("Result volume", "Volume to add", v2),
		result(
			"Result concentration",
			"Concentration of volume to add (percent)",
			c2
		)
	);
};

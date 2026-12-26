// SPDX-License-Identifier: Apache-2.0
import type { FnN } from "@thi.ng/api";
import { fit } from "@thi.ng/math";
import * as EASE from "@thi.ng/math/easing";
import { canvas, formatCanvas, plotBarChartV } from "@thi.ng/text-canvas";
import { FG_RED, FMT_ANSI16 } from "@thi.ng/text-format";
import { map, normRange } from "@thi.ng/transducers";

for (let [id, fn] of Object.entries(EASE)) {
	if (id.startsWith("def") || typeof fn !== "function") continue;
	const surf = canvas(40, 20);
	const ymin = -0.33;
	const ymax = 1.33;
	const y0 = Math.round(fit(0, ymin, ymax, 19, 0));
	const y1 = Math.round(fit(1, ymin, ymax, 19, 0));
	surf.setAt(0, y0, "0");
	surf.setAt(0, y1, "1");
	plotBarChartV(
		surf,
		{ min: ymin, max: ymax },
		{ data: [...map(<FnN>fn, normRange(40))], color: FG_RED }
	);
	console.log(id + ":\n", formatCanvas(surf, FMT_ANSI16), "\n");
}

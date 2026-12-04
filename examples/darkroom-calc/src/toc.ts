// SPDX-License-Identifier: Apache-2.0
import { anchor, li } from "@thi.ng/hiccup-html";
import { $list } from "@thi.ng/rdom";
import type { Registry } from "./api.js";

export const toc = (registry: Registry) =>
	$list(registry, {
		attribs: { id: "registry" },
		el: "ul",
		item: (x) => li({}, anchor({ href: `#${x.id}` }, x.title)),
	});

// SPDX-License-Identifier: Apache-2.0
import type { ISubscription } from "@thi.ng/rstream";

export interface RegistryItem {
	id: string;
	title: string;
}

export type Registry = ISubscription<RegistryItem[], RegistryItem[]>;

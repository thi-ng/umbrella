// SPDX-License-Identifier: Apache-2.0
export type S2X = "x" | "y";
export type S2R = "r" | "g";
export type S2S = "s" | "t";
export type Swizzle2_1 = S2X | S2R | S2S;

export type Swizzle2_2 = `${S2X}${S2X}` | `${S2R}${S2R}` | `${S2S}${S2S}`;

export type Swizzle2_3 =
	`${S2X}${S2X}${S2X}` | `${S2R}${S2R}${S2R}` | `${S2S}${S2S}${S2S}`;

export type Swizzle2_4 =
	| `${S2X}${S2X}${S2X}${S2X}`
	| `${S2R}${S2R}${S2R}${S2R}`
	| `${S2S}${S2S}${S2S}${S2S}`;

export type S3X = S2X | "z";
export type S3R = S2R | "b";
export type S3S = S2S | "p";

export type Swizzle3_1 = S3X | S3R | S3S;

export type Swizzle3_2 = `${S3X}${S3X}` | `${S3R}${S3R}` | `${S3S}${S3S}`;

export type Swizzle3_3 =
	`${S3X}${S3X}${S3X}` | `${S3R}${S3R}${S3R}` | `${S3S}${S3S}${S3S}`;

export type Swizzle3_4 =
	| `${S3X}${S3X}${S3X}${S3X}`
	| `${S3R}${S3R}${S3R}${S3R}`
	| `${S3S}${S3S}${S3S}${S3S}`;

export type S4X = S3X | "w";
export type S4R = S3R | "a";
export type S4S = S3S | "q";

export type Swizzle4_1 = S4X | S4R | S4S;

export type Swizzle4_2 = `${S4X}${S4X}` | `${S4R}${S4R}` | `${S4S}${S4S}`;

export type Swizzle4_3 =
	`${S4X}${S4X}${S4X}` | `${S4R}${S4R}${S4R}` | `${S4S}${S4S}${S4S}`;

export type Swizzle4_4 =
	| `${S4X}${S4X}${S4X}${S4X}`
	| `${S4R}${S4R}${S4R}${S4R}`
	| `${S4S}${S4S}${S4S}${S4S}`;

export type Swizzle2 = Swizzle2_1 | Swizzle2_2 | Swizzle2_3 | Swizzle2_4;
export type Swizzle3 = Swizzle3_1 | Swizzle3_2 | Swizzle3_3 | Swizzle3_4;
export type Swizzle4 = Swizzle4_1 | Swizzle4_2 | Swizzle4_3 | Swizzle4_4;

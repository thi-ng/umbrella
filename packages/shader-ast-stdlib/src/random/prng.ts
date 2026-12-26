// SPDX-License-Identifier: Apache-2.0
import type { TaggedFn1 } from "@thi.ng/shader-ast/api/nodes";
import type { UintSym } from "@thi.ng/shader-ast/api/syms";
import { F, U } from "@thi.ng/shader-ast/api/types";
import { assign } from "@thi.ng/shader-ast/ast/assign";
import { defn, ret } from "@thi.ng/shader-ast/ast/function";
import { float, uint } from "@thi.ng/shader-ast/ast/lit";
import { bitxor, div, mul, rshift } from "@thi.ng/shader-ast/ast/ops";
import { sym } from "@thi.ng/shader-ast/ast/sym";

/**
 * Uint hash function, based on: https://nullprogram.com/blog/2018/07/31/
 *
 * @param x
 */
export const prngLowBias32 = defn(U, null, [U], (x) => {
	let y: UintSym;
	return [
		(y = sym(U, bitxor(x, rshift(x, uint(16))))),
		assign(y, mul(y, uint(0x7feb352d))),
		assign(y, bitxor(y, rshift(x, uint(15)))),
		assign(y, mul(y, uint(0x846ca68b))),
		ret(bitxor(y, rshift(y, uint(16)))),
	];
});

/**
 * Uint hash function, based on: https://nullprogram.com/blog/2018/07/31/
 *
 * @param x
 */
export const prngTriple32 = defn(U, null, [U], (x) => {
	let y: UintSym;
	return [
		(y = sym(U, bitxor(x, rshift(x, uint(17))))),
		assign(y, mul(y, uint(0xed5ad4bb))),
		assign(y, bitxor(y, rshift(y, uint(11)))),
		assign(y, mul(y, uint(0xac4c1b51))),
		assign(y, bitxor(y, rshift(y, uint(15)))),
		assign(y, mul(y, uint(0x31848bab))),
		ret(bitxor(y, rshift(y, uint(14)))),
	];
});

/**
 * Higher order function. Takes a uint `prng` function and returns result as
 * float in [0,1) interval.
 *
 * @remarks
 * Also see {@link prngLowBias32}, {@link prngTriple32}.
 *
 * @param prng
 */
export const randomFloat = (prng: TaggedFn1<"uint", "uint">) =>
	defn(F, null, [U], (x) => [ret(div(float(prng(x)), 4294967296.0))]);

// SPDX-License-Identifier: Apache-2.0
import type { FloatSym, UintSym } from "@thi.ng/shader-ast/api/syms";
import { F, U } from "@thi.ng/shader-ast/api/types";
import { forLoop, ifThen } from "@thi.ng/shader-ast/ast/controlflow";
import { defn, ret } from "@thi.ng/shader-ast/ast/function";
import { index } from "@thi.ng/shader-ast/ast/indexed";
import { FLOAT0, uint, UINT0 } from "@thi.ng/shader-ast/ast/lit";
import { addSelf, gte, inc, lt, sub } from "@thi.ng/shader-ast/ast/ops";
import { sym } from "@thi.ng/shader-ast/ast/sym";

/**
 * Higher order weighted random function. Takes a number of max. opts supported
 * and returns a function which takes a uniformly distributed random value `r`
 * in [0,1) range, an array of `weights` and array length `n` (assumed to be <=
 * `maxOpts`). The function then returns the index of the selected option
 *
 * @remarks
 * The order of `weights` is irrelevant, but weights must sum to 1.0.
 *
 * @param maxOpts
 */
export const weightedRandom = (maxOpts: number) =>
	defn(
		U,
		null,
		[F, ["float[]", , { num: maxOpts }], U],
		(r, weights, num) => {
			let cumulative: FloatSym;
			let $num: UintSym;
			return [
				(cumulative = sym(F, FLOAT0)),
				($num = sym(sub(num, 1))),
				forLoop(
					sym(U, UINT0),
					(i) => lt(i, uint(maxOpts)),
					inc,
					(i) => [
						ifThen(gte(i, $num), [ret($num)]),
						addSelf(cumulative, index(weights, i)),
						ifThen(lt(r, cumulative), [ret(i)]),
					]
				),
				ret($num),
			];
		}
	);
